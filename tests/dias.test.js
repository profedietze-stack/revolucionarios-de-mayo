const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('cada evento tiene una fecha reconocible para la tarjeta de cambio de día', () => {
  const src = read('engine/game.js').match(/function _eventDay\(ev\) \{[\s\S]*?\n\}/)[0];
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(read('data/events.js') + src + ';this.E = EVENTS; this.day = _eventDay;', ctx);
  for (const ev of Object.values(ctx.E)) {
    assert.match(ctx.day(ev), /^(\d{1,2} de [a-z]+ de 1810|18\d\d(-18\d\d)?)$/, `evento ${ev.id}`);
  }
  assert.strictEqual(ctx.day({ subtitle: 'Acto I · 24 de mayo de 1810, medianoche' }), '24 de mayo de 1810');
});
