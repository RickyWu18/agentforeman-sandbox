'use strict';

const test = require('node:test');
const assert = require('node:assert');
const farewell = require('./farewell');

test('farewell returns a goodbye for the name', () => {
  assert.strictEqual(farewell('Amy'), 'Goodbye, Amy!');
});

test('farewell defaults to World when there is no input', () => {
  assert.strictEqual(farewell(), 'Goodbye, World!');
  assert.strictEqual(farewell(undefined), 'Goodbye, World!');
  assert.strictEqual(farewell(''), 'Goodbye, World!');
});
