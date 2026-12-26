'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

test('the pre-commit hook checks the staged content', (t) => {
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'hook-test-'));
  t.after(() => fs.rmSync(repo, { recursive: true, force: true }));

  // NODE_TEST_CONTEXT would stop the hook's nested `node --test` from running tests.
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  const git = (...args) => spawnSync('git', args, { cwd: repo, env, encoding: 'utf8' });
  const write = (file, content) => fs.writeFileSync(path.join(repo, file), content);
  const commit = () => git(
    '-c', 'user.name=test', '-c', 'user.email=test@example.invalid', '-c', 'commit.gpgsign=false',
    'commit', '-m', 'test',
  );

  execFileSync('git', ['init', '-q'], { cwd: repo, env });
  git('config', 'core.hooksPath', '.githooks');
  fs.mkdirSync(path.join(repo, '.githooks'));
  for (const file of ['.githooks/pre-commit', 'pre-commit.js']) {
    fs.copyFileSync(path.join(__dirname, file), path.join(repo, file));
  }
  fs.chmodSync(path.join(repo, '.githooks/pre-commit'), 0o755);

  write('a.test.js', "require('node:test')('fails', () => { throw new Error('staged'); });\n");
  git('add', '.');
  write('a.test.js', "require('node:test')('passes', () => {});\n");
  assert.notStrictEqual(commit().status, 0, 'a failing staged test must block the commit');

  git('add', '.');
  write('a.test.js', 'function (\n');
  const result = commit();
  assert.strictEqual(result.status, 0, result.stdout + result.stderr);
});
