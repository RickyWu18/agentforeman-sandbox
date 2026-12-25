'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const SKIPPED = new Set(['node_modules', '.git']);

function findJsFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (SKIPPED.has(entry.name)) return [];
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return findJsFiles(full);
    return entry.isFile() && entry.name.endsWith('.js') ? [full] : [];
  });
}

test('every .js file passes node --check', async (t) => {
  for (const file of findJsFiles(__dirname)) {
    const name = path.relative(__dirname, file);
    await t.test(name, () => {
      const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
      assert.strictEqual(result.status, 0, `node --check failed for ${name}:\n${result.stderr}`);
    });
  }
});
