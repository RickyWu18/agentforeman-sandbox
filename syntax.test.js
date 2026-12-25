'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const findJsFiles = require('./find-js-files');

test('every .js file passes node --check', async (t) => {
  for (const file of findJsFiles(__dirname)) {
    const name = path.relative(__dirname, file);
    await t.test(name, () => {
      const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
      assert.strictEqual(result.status, 0, `node --check failed for ${name}:\n${result.stderr}`);
    });
  }
});
