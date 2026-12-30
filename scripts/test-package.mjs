import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

const npm = process.env.npm_execpath;
const [pack] = JSON.parse(execFileSync(process.execPath, [npm, 'pack', '--json', '--ignore-scripts']));
const bundles = ['dist/lib/taap.js', 'dist/taap.umd.js', 'dist/taap.es5.js', 'dist/taap.mjs'];
const files = [
  'package.json', 'LICENSE', 'README.md', 'CHANGELOG.md',
  'dist/types/taap.d.ts', 'dist/types/index.d.mts',
  ...bundles, ...bundles.map(file => file + '.map'),
];
assert.deepEqual(pack.files.map(file => file.path).sort(), files.sort());
assert.deepEqual(pack.bundled, []);
assert.equal(pack.name, 'taap');
console.log(pack.filename, pack.size, 'bytes', pack.integrity);

const cwd = mkdtempSync('.build/consumer-');
function run(...args) {
  execFileSync(process.execPath, args, { cwd, stdio: 'inherit' });
}

try {
  writeFileSync(join(cwd, 'package.json'), JSON.stringify({ private: true }));
  run(npm, 'install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', resolve(pack.filename));
  for (const file of bundles) {
    const size = gzipSync(readFileSync(join(cwd, 'node_modules/taap', file))).length;
    console.log(file, size, 'bytes gzipped');
    assert.ok(size <= 1250, file + ' exceeds the gzip budget');
  }
  copyFileSync('test/consumer/smoke.mjs', join(cwd, 'smoke.mjs'));
  run('smoke.mjs', pack.version);

  // Check both branches of the export map using the same strict consumer.
  for (const ext of ['mts', 'cts']) {
    copyFileSync('test/consumer/contracts.ts', join(cwd, 'contracts.' + ext));
  }
  const readme = readFileSync(join(cwd, 'node_modules/taap/README.md'), 'utf8');
  for (const [index, match] of [...readme.matchAll(/```ts\n([\s\S]*?)```/g)].entries()) {
    writeFileSync(join(cwd, `example-${index}.mts`), match[1]);
  }
  writeFileSync(join(cwd, 'tsconfig.json'), JSON.stringify({
    compilerOptions: { module: 'NodeNext', target: 'ES2020', strict: true, types: [], noEmit: true },
  }));
  run(resolve('node_modules/typescript/bin/tsc'), '-p', '.');
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
