'use strict';

// Runs the tests against the staged content, not the working tree.
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const snapshot = fs.mkdtempSync(path.join(os.tmpdir(), 'pre-commit-'));
try {
  execFileSync('git', ['checkout-index', '--all', `--prefix=${snapshot}/`]);

  // Git exports variables such as GIT_INDEX_FILE to hooks. Without removing them,
  // git commands run by the tests would act on this repository.
  const env = { ...process.env };
  const localVars = execFileSync('git', ['rev-parse', '--local-env-vars'], { encoding: 'utf8' });
  for (const name of localVars.split('\n')) delete env[name];

  const result = spawnSync(process.execPath, ['--test'], { cwd: snapshot, env, stdio: 'inherit' });
  process.exitCode = result.status === 0 ? 0 : 1;
} finally {
  fs.rmSync(snapshot, { recursive: true, force: true });
}
