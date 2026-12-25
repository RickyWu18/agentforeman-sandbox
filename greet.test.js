'use strict';

const test = require('node:test');
const assert = require('node:assert');
const greet = require('./greet');

test('greet returns a greeting for the name', () => {
  assert.strictEqual(greet('World'), 'Hello, World!');
});

test('greet defaults to World when there is no input', () => {
  assert.strictEqual(greet(), 'Hello, World!');
  assert.strictEqual(greet(undefined), 'Hello, World!');
  assert.strictEqual(greet(''), 'Hello, World!');
});
