import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  // Output both CommonJS and ES module formats for maximum compatibility
  format: ['cjs', 'esm'],
  // Generate TypeScript declaration files alongside the compiled output
  dts: true,
  sourcemap: true,
  // Wipe dist/ before each build so stale files don't accumulate
  clean: true,
  // Don't bundle React, consumers provide their own via peerDependencies
  external: ['react'],
  // Use the build-specific tsconfig so test files are excluded from declarations
  tsconfig: 'tsconfig.build.json',
});
