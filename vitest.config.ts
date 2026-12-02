import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Cold-starting the embedded PostgreSQL WASM engine can exceed the default
    // hook timeout on shared CI runners. Keep assertions on their normal limit.
    hookTimeout: 60_000,
  },
});
