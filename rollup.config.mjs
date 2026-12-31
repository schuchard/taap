export default [
  {
    input: '.build/taap.js',
    output: [
      { file: 'dist/taap.umd.js', format: 'umd', name: 'taap', sourcemap: true },
      { file: 'dist/lib/taap.js', format: 'cjs', sourcemap: true },
      { file: 'dist/taap.es5.js', format: 'es', sourcemap: true },
    ],
  },
  {
    input: '.build/index.mjs',
    output: { file: 'dist/taap.mjs', format: 'es', sourcemap: true },
  },
];
