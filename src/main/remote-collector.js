'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const sources = require('./sources');
const defaults = require('../../config/default-sources.json');
const { backend, readState, writeState, request, repeat } = require('../shared/remote');

function isAllowedSession(file, scope, sessionIds) {
  const chunk = Buffer.alloc(16384);
  let fd;
  try {
    fd = fs.openSync(file, 'r');
    const parts = [];
    let offset = 0;
    let first;
    while (offset < 1024 * 1024) {
      const length = fs.readSync(fd, chunk, 0, chunk.length, offset);
      if (!length) break;
      const bytes = chunk.subarray(0, length);
      const newline = bytes.indexOf(10);
      parts.push(Buffer.from(newline === -1 ? bytes : bytes.subarray(0, newline)));
      if (newline !== -1) {
        first = JSON.parse(Buffer.concat(parts));
        break;
      }
      offset += length;
    }
    if (!first) return false;
    if (first.type !== 'session_meta') return false;
    if (sessionIds.has(first.payload?.id)) return true;
    if (!first.payload?.cwd) return false;
    const relative = path.relative(scope, path.resolve(first.payload.cwd));
    return relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative);
  } catch {
    return false;
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
}

function createCollector({
  project = process.env.TOKENGOTCHI_PROTO_PROJECT || path.join(__dirname, '../..'),
  url = backend,
  key = process.env.TOKENGOTCHI_PROTO_KEY,
  includeSessions = [],
  getConfig,
  onConfirmed = () => {}
} = {}) {
  const scope = path.resolve(project);
  const origin = new URL(url).origin;
  const sessionIds = new Set(includeSessions);
  const standalone = { ...defaults.sources.find(item => item.id === 'codex'), enabled: true, consented: true };
  if (process.env.TOKENGOTCHI_PROTO_SESSIONS) standalone.roots = [process.env.TOKENGOTCHI_PROTO_SESSIONS];
  let running = false;

  async function sendPending(state) {
    if (!state.pending) return;
    const headers = { 'Content-Type': 'application/json' };
    if (key) headers.Authorization = 'Bearer ' + key;
    await request(origin + '/usage', { method: 'POST', headers, body: JSON.stringify(state.pending) });
    const tokens = state.pending.entries[0].tokens;
    state.pending = null;
    writeState('collector.json', state);
    onConfirmed(tokens);
  }

  async function collect() {
    if (running) return;
    const config = getConfig?.() || { sources: [standalone] };
    const configured = config.sources?.find(item => item?.id === 'codex');
    if (!sources.isSourceActive(configured)) return;
    const source = { ...configured, filterFile: file => isAllowedSession(file, scope, sessionIds) };
    running = true;
    try {
      const saved = readState('collector.json', null);
      if (saved && (saved.scope !== scope || (saved.origin && saved.origin !== origin))) {
        throw new Error('Use outra pasta de estado ao mudar o projeto ou o servidor');
      }
      const state = saved || { scope, cursors: {}, pending: null };
      state.origin = origin;
      if (state.pending) writeState('collector.json', state);
      await sendPending(state);
      const harvest = sources.collect({ ...config, sources: [source] }, state.cursors, { firstRun: !saved });
      if (harvest.tokens > 0) {
        state.pending = { id: randomUUID(), entries: [
          { source: source.id, tokens: harvest.tokens, calories: harvest.calories }
        ] };
      }
      writeState('collector.json', state);
      await sendPending(state);
    } finally {
      running = false;
    }
  }

  return { collect, scope };
}

if (require.main === module) {
  const { collect, scope } = createCollector({
    onConfirmed: tokens => console.log('Lote confirmado:', tokens, 'tokens')
  });
  console.log('Coletor Codex restrito a', scope);
  repeat(collect, 15000).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { createCollector };
