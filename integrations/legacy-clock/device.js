'use strict';

const { readState } = require('../../src/shared/remote');

function deviceUrl() {
  const configured = process.env.TOKENGOTCHI_PROTO_CLOCK || readState('legacy-clock.json', {})?.url;
  if (!configured) throw new Error('Defina TOKENGOTCHI_PROTO_CLOCK para usar o adaptador legado');
  const url = new URL(configured);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Informe uma URL HTTP ou HTTPS');
  return url.origin;
}

module.exports = { deviceUrl };
