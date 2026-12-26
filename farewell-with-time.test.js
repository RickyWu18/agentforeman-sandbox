'use strict';

const test = require('node:test');
const assert = require('node:assert');
const farewellWithTime = require('./farewell-with-time');

// Built from local time, so the results do not depend on the time zone.
const localTime = (hour, minute) => new Date(2026, 0, 15, hour, minute).getTime();

test('farewellWithTime picks the greeting for the local time', (t) => {
  const cases = [
    [0, 0, 'Good night.'],
    [4, 59, 'Good night.'],
    [5, 0, 'Have a good morning.'],
    [11, 59, 'Have a good morning.'],
    [12, 0, 'Have a good afternoon.'],
    [17, 59, 'Have a good afternoon.'],
    [18, 0, 'Have a good evening.'],
    [21, 59, 'Have a good evening.'],
    [22, 0, 'Good night.'],
  ];
  t.mock.timers.enable({ apis: ['Date'], now: localTime(0, 0) });
  for (const [hour, minute, greeting] of cases) {
    t.mock.timers.setTime(localTime(hour, minute));
    assert.strictEqual(farewellWithTime('Amy'), `Goodbye, Amy! ${greeting}`, `${hour}:${minute}`);
  }
});

test('farewellWithTime defaults to World for a missing name', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: localTime(19, 0) });
  const expected = 'Goodbye, World! Have a good evening.';
  assert.strictEqual(farewellWithTime(), expected);
  for (const name of [undefined, null, '', '   ', '\t\n', '\u3000']) {
    assert.strictEqual(farewellWithTime(name), expected, JSON.stringify(name));
  }
});

test('farewellWithTime keeps other input as given', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: localTime(19, 0) });
  assert.strictEqual(farewellWithTime(' Amy '), 'Goodbye,  Amy ! Have a good evening.');
  assert.strictEqual(farewellWithTime(0), 'Goodbye, 0! Have a good evening.');
});
