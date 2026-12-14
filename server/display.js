'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const jpeg = require('jpeg-js');

const browser = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/renderer/sprite.js'), 'utf8'), browser);
const { draw } = browser.window.TokengotchiSprite;

function render(pet, { size = 240, frame = 14 } = {}) {
  const pixels = Buffer.alloc(size * size * 4);
  const view = new Uint32Array(pixels.buffer, pixels.byteOffset, size * size);
  const pack = (r, g, b) => (255 << 24) | (b << 16) | (g << 8) | r;
  const ctx = {
    clearRect() { view.fill(pack(23, 29, 43)); },
    fillRect(x, y, width, height) {
      const rgb = this.fillStyle.startsWith('#')
        ? this.fillStyle.slice(1).match(/../g).map(value => parseInt(value, 16))
        : this.fillStyle.match(/\d+/g).map(Number);
      const color = pack(...rgb);
      for (let row = Math.max(0, y); row < Math.min(size, y + height); row++) {
        view.fill(color, row * size + Math.max(0, x), row * size + Math.min(size, x + width));
      }
    }
  };

  const canvas = { clientWidth: size, width: size, height: size, getContext: () => ctx };
  draw(canvas, { ...pet, eating: pet.mood === 'comendo' }, frame);
  return jpeg.encode({ data: pixels, width: size, height: size }, 85).data;
}

module.exports = render;
