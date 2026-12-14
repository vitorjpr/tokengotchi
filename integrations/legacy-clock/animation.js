'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const run = promisify(execFile);
const render = require('../../server/display');
const { backend, request, repeat } = require('../../src/shared/remote');

const { deviceUrl } = require('./device');
const frameSize = 80;
const indexSize = 200 * 12;

function encodeAnimation(pet) {
  // O firmware usa o primeiro JPEG como capa, seguido do índice fixo.
  const idle = Array.from({ length: 15 }, (_, i) => i === 6 ? 480 : i < 5 || i > 10 ? 54 : 44);
  const timeline = pet.mood === 'comendo' ? idle.map((_, i) => i * 3) : idle;
  const frames = timeline.map(frame => render(pet, { size: frameSize, frame }));
  const index = Buffer.alloc(indexSize);
  let offset = 0;
  for (const [number, frame] of frames.entries()) {
    const entry = number * 12;
    index.writeUInt16LE(0x01ff, entry);
    index.writeUInt16LE(number || frames.length, entry + 2);
    index.writeUInt32LE(offset, entry + 4);
    index.writeUInt32LE(frame.length, entry + 8);
    offset += frame.length + (number === 0 ? indexSize : 0);
  }
  return Buffer.concat([frames[0], index, ...frames.slice(1)]);
}

async function selectOption(device, path, expected, setting) {
  const read = () => request(device + '/home?num=' + setting).then(response => response.text());
  if ((await read()).trim() !== expected) {
    const response = await request(device + path, { redirect: 'manual' }).catch(error => {
      // Alguns firmwares encerram a resposta após persistir a seleção.
      if (!/returned HTTP 30[23]$/.test(error.message)) throw error;
    });
    if (response) await response.arrayBuffer();
  }
  if ((await read()).trim() !== expected) throw new Error('Configuração não confirmada: ' + path);
}

let previous;
const headers = process.env.TOKENGOTCHI_PROTO_KEY
  ? { Authorization: 'Bearer ' + process.env.TOKENGOTCHI_PROTO_KEY }
  : {};

async function update(pet) {
  pet = { ...pet, mood: pet.displayMood || pet.mood };
  const key = JSON.stringify([pet.stage, pet.mood, pet.health, pet.dead]);
  if (key === previous) return;
  const bytes = encodeAnimation(pet);
  const outputArg = process.argv.indexOf('--output');
  if (outputArg !== -1) {
    fs.writeFileSync(process.argv[outputArg + 1], bytes);
    return;
  }
  const device = deviceUrl();
  if (bytes.length > 1024 * 1024) throw new Error('Animação maior que 1 MB');
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'tokengotchi-animation-'));
  const file = path.join(folder, 'gif.jpg');
  try {
    fs.writeFileSync(file, bytes);
    const curl = process.platform === 'win32' ? 'curl.exe' : 'curl';
    await run(curl, ['--fail', '--silent', '--show-error', '--max-time', '15',
      '--form', 'imageFile=@' + file + ';filename=gif.jpg;type=image/jpeg', device + '/upload']);
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
  await selectOption(device, '/save?option=5', '5', 6);
  await selectOption(device, '/themeselect?getstate=0', '0', 1);
  previous = key;
  console.log('Animação enviada, GIF personalizado selecionado:', bytes.length, 'bytes');
}

async function readStatus() {
  await update(await (await request(backend + '/status', { headers })).json());
}

async function stream() {
  const response = await request(backend + '/events', { headers, signal: AbortSignal.timeout(120000) });
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let pending = '';
  try {
    console.log('Conectado ao fluxo de eventos do servidor');
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      pending += decoder.decode(value, { stream: true });
      let end;
      while ((end = pending.indexOf('\n\n')) !== -1) {
        const event = pending.slice(0, end);
        pending = pending.slice(end + 2);
        if (event.startsWith('data: ')) await update(JSON.parse(event.slice(6)));
      }
    }
  } catch (error) {
    if (error.name !== 'TimeoutError') throw error;
  } finally {
    await reader.cancel().catch(() => {});
  }
}

if (require.main === module) {
  const once = process.argv.includes('--once') || process.argv.includes('--output');
  (once ? readStatus() : repeat(stream, 2000)).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = encodeAnimation;
