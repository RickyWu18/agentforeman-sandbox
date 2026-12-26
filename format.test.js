'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const findJsFiles = require('./find-js-files');

function findFormatProblems(source) {
  const problems = [];
  source.split('\n').forEach((line, index) => {
    const at = `line ${index + 1}`;
    if (line.endsWith('\r')) problems.push(`${at}: CRLF line ending`);
    if (/[ \t]+\r?$/.test(line)) problems.push(`${at}: trailing whitespace`);
    if (/^ *\t/.test(line)) problems.push(`${at}: tab indentation`);
  });
  if (!source.endsWith('\n')) problems.push('missing newline at end of file');
  if (/\n\r?\n$/.test(source)) problems.push('blank line at end of file');
  return problems;
}

test('findFormatProblems accepts well formatted source', () => {
  assert.deepStrictEqual(findFormatProblems("'use strict';\n\nmodule.exports = 1;\n"), []);
});

test('findFormatProblems reports each kind of problem', () => {
  assert.deepStrictEqual(findFormatProblems('a; \n'), ['line 1: trailing whitespace']);
  assert.deepStrictEqual(findFormatProblems('a;\r\n'), ['line 1: CRLF line ending']);
  assert.deepStrictEqual(findFormatProblems('\ta;\n'), ['line 1: tab indentation']);
  assert.deepStrictEqual(findFormatProblems('a;'), ['missing newline at end of file']);
  assert.deepStrictEqual(findFormatProblems('a;\n\n'), ['blank line at end of file']);
});

test('every .js file is well formatted', async (t) => {
  for (const file of findJsFiles(__dirname)) {
    const name = path.relative(__dirname, file);
    await t.test(name, () => {
      const problems = findFormatProblems(fs.readFileSync(file, 'utf8'));
      assert.deepStrictEqual(problems, [], `format check failed for ${name}:\n${problems.join('\n')}`);
    });
  }
});
