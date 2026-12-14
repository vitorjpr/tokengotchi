'use strict';

const http = require('node:http');
const { createHash } = require('node:crypto');
const pet = require('../src/main/pet');
const render = require('./display');
const { backend, readState, writeState } = require('../src/shared/remote');

let state = readState('backend.json', { pet: pet.freshPet(), seen: {} });
let image;
let imageKey;
let etag;
const listeners = new Set();
let lastPublished;
const key = process.env.TOKENGOTCHI_PROTO_KEY;

function displaySnapshot() {
  return { ...pet.snapshot(state.pet), ...state.localDisplay };
}

function eventBody(snapshot) {
  const { stage, mood, health, satiety, dead, level, lifetimeTokens } = snapshot;
  const displayMood = !dead && snapshot.lastMealCalories > 0 && snapshot.secondsSinceMeal < 20
    ? 'comendo'
    : mood;
  return JSON.stringify({ stage, mood, displayMood, health, satiety, dead, level, lifetimeTokens });
}

function broadcast(payload) {
  for (const response of listeners) {
    if (!response.write(payload)) response.destroy();
  }
}

function commit(next) {
  writeState('backend.json', next);
  state = next;
  const current = eventBody(displaySnapshot());
  if (lastPublished !== current) broadcast('data: ' + current + '\n\n');
  lastPublished = current;
}

function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(body));
}

async function readJson(req) {
  const chunks = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > 16384) throw new RangeError('Lote grande demais');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks));
}

async function collectBatch(req) {
  const batch = await readJson(req);
  if (!batch || !/^[\da-f-]{36}$/i.test(batch.id) ||
      !Array.isArray(batch.entries) || batch.entries.length < 1 || batch.entries.length > 16) {
    throw new RangeError('Lote inválido');
  }
  const bySource = Object.create(null);
  let tokens = 0;
  let calories = 0;
  for (const entry of batch.entries) {
    if (!entry || !/^[a-z0-9][a-z0-9-]{0,39}$/.test(entry.source) ||
        Object.hasOwn(bySource, entry.source) ||
        !Number.isSafeInteger(entry.tokens) || entry.tokens <= 0 || entry.tokens > 1e12 ||
        !Number.isFinite(entry.calories) || entry.calories <= 0 || entry.calories > entry.tokens * 4) {
      throw new RangeError('Contagem inválida');
    }
    bySource[entry.source] = { label: entry.source, tokens: entry.tokens, calories: entry.calories };
    tokens += entry.tokens;
    calories += entry.calories;
  }
  return { id: batch.id, tokens, calories, bySource };
}

const server = http.createServer(async (req, res) => {
  try {
    if (key && req.headers.authorization !== 'Bearer ' + key) {
      return json(res, 401, { error: 'Chave inválida' });
    }
    if (req.method === 'GET' && req.url === '/events') {
      if (listeners.size >= 32) return json(res, 503, { error: 'Limite de conexões' });
      res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        'X-Accel-Buffering': 'no'
      });
      res.write('data: ' + eventBody(displaySnapshot()) + '\n\n');
      listeners.add(res);
      res.on('close', () => listeners.delete(res));
      return;
    }
    if (req.method === 'POST' && req.url === '/usage') {
      const batch = await collectBatch(req);
      if (Object.hasOwn(state.seen, batch.id)) return json(res, 200, { duplicate: true });
      const next = structuredClone(state);
      pet.tick(next.pet);
      pet.tick(next.pet, batch);
      next.seen[batch.id] = true;
      commit(next);
      console.log('Lote aceito:', batch.tokens, 'tokens');
      return json(res, 200, { accepted: batch.tokens });
    }
    if (req.method === 'PUT' && req.url === '/pet/display') {
      const input = await readJson(req);
      const stageIndex = pet.STAGES.findIndex(stage => stage.id === input?.stage);
      const moods = ['bem', 'feliz', 'dormindo', 'com fome', 'faminto', 'fraco', 'morto'];
      const percent = value => Number.isInteger(value) && value >= 0 && value <= 100;
      if (stageIndex === -1 || !moods.includes(input.mood) || typeof input.dead !== 'boolean' ||
          !percent(input.satiety) || !percent(input.health)) {
        return json(res, 400, { error: 'Estado visual inválido' });
      }
      const { stage, mood, health, satiety, dead } = input;
      const { label, phase } = pet.STAGES[stageIndex];
      const localDisplay = { stage, stageLabel: label, stagePhase: phase, mood, health, satiety, dead,
        level: stageIndex + 1, lastMealCalories: 0 };
      if (JSON.stringify(localDisplay) !== JSON.stringify(state.localDisplay)) {
        commit({ ...state, localDisplay });
      }
      return json(res, 200, { ok: true, stage });
    }
    const snapshot = displaySnapshot();
    if (req.method === 'GET' && req.url === '/status') return json(res, 200, snapshot);
    if (req.method === 'GET' && req.url === '/pet/display.jpg') {
      const key = JSON.stringify([snapshot.stage, snapshot.mood, snapshot.health, snapshot.dead]);
      if (key !== imageKey) {
        image = render(snapshot);
        etag = '"' + createHash('sha256').update(image).digest('hex') + '"';
        imageKey = key;
      }
      if (req.headers['if-none-match'] === etag) return res.writeHead(304).end();
      return res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Content-Length': image.length,
        'Cache-Control': 'no-cache', ETag: etag }).end(image);
    }
    json(res, 404, { error: 'Rota inexistente' });
  } catch (error) {
    const badInput = error instanceof SyntaxError || error instanceof RangeError;
    if (!badInput) console.error(error);
    json(res, badInput ? 400 : 500, { error: badInput ? error.message : 'Falha no backend' });
  }
});

const host = process.env.TOKENGOTCHI_PROTO_HOST || '127.0.0.1';
if (host !== '127.0.0.1' && !key) {
  throw new Error('Defina TOKENGOTCHI_PROTO_KEY ao escutar fora de 127.0.0.1');
}
commit(state);
server.listen(Number(process.env.TOKENGOTCHI_PROTO_PORT || 4740), host,
  () => console.log('Backend pronto em', backend));
setInterval(() => broadcast(': ping\n\n'), 10000);
setInterval(() => {
  try {
    const next = structuredClone(state);
    pet.tick(next.pet);
    commit(next);
  } catch (error) {
    console.error('Falha ao gravar o estado:', error.message);
  }
}, 15000);
