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

test('farewell defaults to World for null or a whitespace-only string', () => {
  assert.strictEqual(farewell(null), 'Goodbye, World!');
  assert.strictEqual(farewell('   '), 'Goodbye, World!');
  assert.strictEqual(farewell('\t\n'), 'Goodbye, World!');
  assert.strictEqual(farewell('\u3000'), 'Goodbye, World!');
});

test('farewell keeps other input as given', () => {
  assert.strictEqual(farewell(' Amy '), 'Goodbye,  Amy !');
  assert.strictEqual(farewell(0), 'Goodbye, 0!');
});
