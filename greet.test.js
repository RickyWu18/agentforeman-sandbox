'use strict';

const test = require('node:test');
const assert = require('node:assert');
const greet = require('./greet');

test('greet returns a greeting for the name', () => {
  assert.strictEqual(greet('World'), 'Hello, World!');
});
