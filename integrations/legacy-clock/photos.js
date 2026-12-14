'use strict';

const device = require('./device').deviceUrl();
const { backend, readState, writeState, request, repeat } = require('../../src/shared/remote');
const slot = 5;
const flags = ['photo-switch', ...Array.from({ length: 5 }, (_, index) => 'file' + (index + 1) + '-switch')];
let etag;
let configured = false;

async function getText(route) {
  return (await request(device + route)).text();
}

async function upload(bytes) {
  const form = new FormData();
  form.append('imageFile', new Blob([bytes], { type: 'image/jpeg' }), 'file' + slot + '.jpg');
  let uploadError;
  try {
    const response = await request(device + '/upload', { method: 'POST', body: form });
    await response.arrayBuffer();
  } catch (error) {
    uploadError = error;
  }
  const actual = Buffer.from(await (await request(device + '/file' + slot)).arrayBuffer());
  if (!actual.equals(bytes)) throw uploadError || new Error('Foto recebida difere da enviada');
}

async function saveOriginal() {
  const saved = readState('clock-backup.json', null);
  if (saved) {
    if (saved.device !== device) throw new Error('Use outra pasta de estado para outro relógio');
    return;
  }
  if (!(await getText('/')).includes('Smart Weather Clock')) throw new Error('Painel inesperado');
  const mode = (await getText('/home?num=1')).trim();
  if (!/^[0-3]$/.test(mode)) throw new Error('Modo atual desconhecido');
  const enabled = [];
  for (let i = 0; i < flags.length; i++) {
    const current = (await getText('/Checkbox?num=' + (i + 1))).trim();
    if (!['true', 'false'].includes(current)) throw new Error('Configuração de foto desconhecida');
    enabled.push(current === 'true');
  }
  const photo = await (await request(device + '/file' + slot)).arrayBuffer();
  writeState('clock-backup.json', { device, mode, enabled, photo: Buffer.from(photo).toString('base64') });
}

async function setDisplay(mode, enabled) {
  for (const [index, flag] of flags.entries()) {
    const value = enabled[index] ? 1 : 0;
    if ((await getText('/Checkbox?num=' + (index + 1))).trim() !== String(Boolean(value))) {
      await getText('/' + flag + '?getstate=' + value);
    }
    if ((await getText('/Checkbox?num=' + (index + 1))).trim() !== String(Boolean(value))) {
      throw new Error('O relógio não confirmou ' + flag);
    }
  }
  if ((await getText('/home?num=1')).trim() !== mode) {
    await getText('/themeselect?getstate=' + mode);
  }
  if ((await getText('/home?num=1')).trim() !== mode) throw new Error('Modo não confirmado');
}

async function restore() {
  const saved = readState('clock-backup.json', null);
  if (!saved || saved.device !== device) throw new Error('Backup do relógio não encontrado');
  await upload(Buffer.from(saved.photo, 'base64'));
  await setDisplay(saved.mode, saved.enabled);
  console.log('Foto e configuração anteriores restauradas');
}

async function showPet() {
  const headers = etag ? { 'If-None-Match': etag } : {};
  if (process.env.TOKENGOTCHI_PROTO_KEY) headers.Authorization = 'Bearer ' + process.env.TOKENGOTCHI_PROTO_KEY;
  const response = await request(backend + '/pet/display.jpg', { headers });
  if (response.status === 304) return;
  const bytes = Buffer.from(await response.arrayBuffer());
  await saveOriginal();
  await upload(bytes);
  if (!configured) {
    await setDisplay('2', [true, false, false, false, false, true]);
    configured = true;
  }
  etag = response.headers.get('etag');
  console.log('Imagem confirmada no relógio:', bytes.length, 'bytes');
}

(process.argv.includes('--restore') ? restore() : repeat(showPet, 15000)).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
