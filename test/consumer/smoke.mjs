import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import taap, * as esm from 'taap';

const require = createRequire(import.meta.url);
const cjs = require('taap');
assert.match(import.meta.resolve('taap'), /\/dist\/taap\.mjs$/);
assert.equal(require.resolve('taap'), require.resolve('taap/dist/taap.umd.js'));
const pkg = require('taap/package.json');
assert.equal(pkg.version, process.argv[2]);
for (const key of ['dependencies', 'optionalDependencies', 'peerDependencies']) {
  assert.deepEqual(Object.keys(pkg[key] ?? {}), []);
}

const browser = {};
runInNewContext(readFileSync(require.resolve('taap'), 'utf8'), browser);
const { default: defaultExport, ...named } = esm;
assert.equal(defaultExport, taap);
const samples = {
  Array: [1], Object: {}, String: '', Date: new Date(), RegExp: /x/, Function: () => 0,
  Boolean: false, Number: NaN, BigInt: 42n, Null: null, Undefined: undefined,
};
const names = ['getType', ...Object.keys(samples).map(tag => 'is' + tag)].sort();
for (const api of [cjs, taap, named, browser.taap, require('taap/dist/lib/taap')]) {
  assert.deepEqual(Object.keys(api).sort(), names);
  for (const [tag, sample] of Object.entries(samples)) {
    assert.equal(api.getType(sample), tag);
    assert.equal(api['is' + tag](sample), true);
  }
}
