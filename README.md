# Jest force exits a worker restarted for its idle memory

Reproduction for [jestjs/jest#16581](https://github.com/jestjs/jest/pull/16581). The symptom was reported in [jestjs/jest#16487](https://github.com/jestjs/jest/issues/16487).

With `workerIdleMemoryLimit` set, Jest restarts a worker that is over the limit after a test file. When that happens after the worker's last file, the run ends while the new worker is still starting. If starting takes longer than the 500 ms Jest waits, Jest force exits the worker and prints "A worker process has failed to exit". This happens although every test passed and nothing leaked.

This repo makes the restart certain with a 1MB limit in `jest.config.js`. `slowWorkerStart.js` makes each worker take 1 s to start, the way workers start on a loaded CI machine. `check.js` runs Jest and exits with 1 when the warning is printed.

## Steps

1. `npm ci`
2. `npm test` fails. All 3 tests pass and Jest prints the warning.
3. `npm run test:control` runs the same tests without the limit and passes.

## CI

[The workflow](.github/workflows/reproduce.yml) runs on Ubuntu, macOS and Windows with Node 24:

- Jest 30.5.2 with the limit fails with the warning.
- Jest 30.5.2 without the limit passes.
- The build of jestjs/jest#16581 from pkg.pr.new with the limit passes.
