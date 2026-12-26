'use strict';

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

module.exports = findJsFiles;
