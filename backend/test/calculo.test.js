const test = require('node:test');
const assert = require('node:assert');
const { calcularAhorro, calcularRetorno, redondear } = require('../src/utils');

test('calcula el ahorro anual', () => {
  assert.strictEqual(calcularAhorro(4000, 1000, 0.2), 1000);
});

test('calcula los años de retorno', () => {
  assert.strictEqual(calcularRetorno(5000, 1000), 5);
});

test('redondea a dos decimales', () => {
  assert.strictEqual(redondear(3.14159), 3.14);
});
