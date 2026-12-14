'use strict';

const assert = require('node:assert/strict');
const { spawn, execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { once } = require('node:events');
const jpeg = require('jpeg-js');

async function test() {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'tokengotchi-prototype-'));
  const codexRoot = path.join(os.homedir(), '.codex');
  fs.mkdirSync(codexRoot, { recursive: true });
  const fixture = fs.mkdtempSync(path.join(codexRoot, 'tokengotchi-test-'));
  const env = { ...process.env, TOKENGOTCHI_PROTO_DATA: temp, TOKENGOTCHI_PROTO_SESSIONS: fixture,
    TOKENGOTCHI_PROTO_HOST: '127.0.0.1', TOKENGOTCHI_PROTO_PORT: '4741',
    TOKENGOTCHI_PROTO_URL: 'http://127.0.0.1:4741', TOKENGOTCHI_PROTO_KEY: 'test-only-key' };
  const app = spawn(process.execPath, [path.join(__dirname, 'index.js')], { env });
  try {
    await Promise.race([
      once(app.stdout, 'data'),
      once(app, 'exit').then(([code]) => { throw new Error('Backend exited: ' + code); })
    ]);
    const url = env.TOKENGOTCHI_PROTO_URL;
    const headers = { Authorization: 'Bearer ' + env.TOKENGOTCHI_PROTO_KEY };
    assert.equal((await fetch(url + '/status')).status, 401);
    const stream = await fetch(url + '/events', { headers, signal: AbortSignal.timeout(5000) });
    const reader = stream.body.getReader();
    const decoder = new TextDecoder();
    const initial = decoder.decode((await reader.read()).value);
    assert.match(initial, /"lifetimeTokens":0/);

    const session = path.join(fixture, 'test.jsonl');
    const header = { type: 'session_meta', payload: { cwd: path.resolve(__dirname, '..'), instructions: 'x'.repeat(22000) } };
    const usage = { type: 'event_msg', payload: { type: 'token_count', info: {
      total_token_usage: { input_tokens: 2100, output_tokens: 1800 }
    } } };
    const line = value => JSON.stringify(value) + '\n';
    const collect = () => execFileSync(process.execPath, [path.join(__dirname, '../src/main/remote-collector.js'), '--once'], { env });
    fs.writeFileSync(session, line(header) + line(usage));
    collect();
    usage.payload.info.total_token_usage = { input_tokens: 4200, output_tokens: 3600 };
    fs.appendFileSync(session, line(usage));
    collect();
    collect();

    const event = decoder.decode((await reader.read()).value);
    assert.match(event, /"lifetimeTokens":3900/);
    const display = await fetch(url + '/pet/display', {
      method: 'PUT',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage: 'broto', mood: 'feliz', health: 100, satiety: 90, dead: false })
    });
    assert.equal(display.status, 200);
    assert.match(decoder.decode((await reader.read()).value), /"stage":"broto"/);
    await reader.cancel();
    const status = await (await fetch(url + '/status', { headers })).json();
    assert.equal(status.lifetimeTokens, 3900);
    assert.equal(status.stage, 'broto');
    const image = await fetch(url + '/pet/display.jpg', { headers });
    const decoded = jpeg.decode(Buffer.from(await image.arrayBuffer()));
    assert.equal(decoded.width, 240);
    assert.equal(decoded.height, 240);
    const cached = await fetch(url + '/pet/display.jpg', { headers: { ...headers, 'If-None-Match': image.headers.get('etag') } });
    assert.equal(cached.status, 304);
    console.log('ok — coletor → backend: 3900 tokens, SSE autenticado, JPEG 240 × 240 e cache HTTP');
  } finally {
    if (app.exitCode === null) {
      app.kill();
      await once(app, 'exit');
    }
    fs.rmSync(temp, { recursive: true, force: true });
    fs.rmSync(fixture, { recursive: true, force: true });
  }
}

test().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
