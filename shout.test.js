'use strict';

const test = require('node:test');
const assert = require('node:assert');
const shout = require('./shout');

test('shout returns an uppercase greeting for the name', () => {
  assert.strictEqual(shout('Amy'), 'HELLO, AMY!');
});

test('shout defaults to World when there is no input', () => {
  assert.strictEqual(shout(), 'HELLO, WORLD!');
  assert.strictEqual(shout(undefined), 'HELLO, WORLD!');
  assert.strictEqual(shout(''), 'HELLO, WORLD!');
});
