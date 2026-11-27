// Runs Jest with slowWorkerStart.js in every process and exits with 1 when Jest
// prints the warning about a worker that failed to exit.
const {spawnSync} = require('child_process');
const {rmSync} = require('fs');

rmSync('.jest-cache-control', {force: true, recursive: true});

// Jest's workers inherit the --require from this process's execArgv.
const result = spawnSync(
  process.execPath,
  ['--require', './slowWorkerStart.js', require.resolve('jest/bin/jest'), ...process.argv.slice(2)],
  {encoding: 'utf8'},
);

process.stdout.write(result.stdout);
process.stderr.write(result.stderr);

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

if (result.stderr.includes('A worker process has failed to exit')) {
  console.error('\nReproduced: every test passed and Jest still force exited a worker.');
  process.exit(1);
}

console.log('\nNo force exit warning.');
