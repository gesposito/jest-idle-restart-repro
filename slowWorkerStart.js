// Workers take longer to start than the 500 ms Jest waits for them to exit,
// like workers on a loaded CI machine. Only Jest's workers have JEST_WORKER_ID
// at startup.
if (process.env.JEST_WORKER_ID) {
  const end = Date.now() + 1000;
  while (Date.now() < end) {}
}
