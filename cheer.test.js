'use strict';

const test = require('node:test');
const assert = require('node:assert');
const cheer = require('./cheer');

test('cheer returns a cheer for the name', () => {
  assert.strictEqual(cheer('Amy'), 'Go, Amy!');
});

test('cheer defaults to World when there is no input', () => {
  assert.strictEqual(cheer(), 'Go, World!');
  assert.strictEqual(cheer(undefined), 'Go, World!');
  assert.strictEqual(cheer(''), 'Go, World!');
});
