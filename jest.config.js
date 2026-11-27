module.exports = {
  maxWorkers: 2,
  testEnvironment: 'node',
  // Every worker is over this after a test file, so each one restarts after
  // its last file, as the run ends.
  workerIdleMemoryLimit: '1MB',
};
