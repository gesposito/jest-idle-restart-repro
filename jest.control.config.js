// The same run without workerIdleMemoryLimit. Its own cache directory, which
// check.js clears, keeps Jest from switching to a single process once it has
// timings for these fast tests.
module.exports = {
  cacheDirectory: '<rootDir>/.jest-cache-control',
  maxWorkers: 2,
  testEnvironment: 'node',
};
