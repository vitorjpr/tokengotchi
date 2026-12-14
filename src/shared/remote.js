'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');

const dataDir = process.env.TOKENGOTCHI_PROTO_DATA ||
  path.join(process.env.LOCALAPPDATA || os.homedir(), 'TokengotchiPrototype');
fs.mkdirSync(dataDir, { recursive: true });

function readState(name, fallback) {
  try {
    return JSON.parse(fs.readFileSync(path.join(dataDir, name), 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return fallback;
    throw error;
  }
}

function writeState(name, value) {
  const file = path.join(dataDir, name);
  fs.writeFileSync(file + '.tmp', JSON.stringify(value));
  fs.renameSync(file + '.tmp', file);
}

async function request(url, options = {}) {
  const response = await fetch(url, { signal: AbortSignal.timeout(8000), ...options });
  if (!response.ok && response.status !== 304) {
    throw new Error(url + ' returned HTTP ' + response.status);
  }
  return response;
}

async function repeat(action, interval) {
  do {
    try {
      await action();
    } catch (error) {
      if (process.argv.includes('--once')) throw error;
      console.error(new Date().toISOString(), error.message);
    }
    if (!process.argv.includes('--once')) await delay(interval);
  } while (!process.argv.includes('--once'));
}

module.exports = {
  dataDir, readState, writeState, request, repeat,
  backend: process.env.TOKENGOTCHI_PROTO_URL || 'http://127.0.0.1:4740'
};
