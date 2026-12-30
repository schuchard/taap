import assert from 'node:assert/strict';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import taap from '../dist/lib/taap.js';

const cases = {
  Array: [[], [1, 2], [false], [{ a: 1 }], runInNewContext('[]')],
  Object: [{}, { a: 1 }, Object.create(null), new (class Example {})()],
  String: ['', 'taap', Object('abc')],
  Date: [new Date(), new Date(NaN), runInNewContext('new Date(0)')],
  RegExp: [/test/i, new RegExp('a')],
  Function: [() => ({}), function example() {}, class Example {}],
  Boolean: [true, false, Object(false)],
  Number: [0, -0, 2_000, 0.4, -100, NaN, Infinity, -Infinity, Object(1)],
  BigInt: [42n, Object(42n)],
  Null: [null],
  Undefined: [undefined],
};

const guards = Object.keys(cases).map(tag => 'is' + tag);
test('exports exactly the public functions', () => {
  assert.deepEqual(Object.keys(taap).sort(), ['getType', ...guards].sort());
});

for (const [tag, values] of Object.entries({
  ...cases,
  Symbol: [Symbol('x')],
  Map: [new Map()],
  Set: [new Set()],
  Uint8Array: [new Uint8Array()],
  AsyncFunction: [async () => {}],
  GeneratorFunction: [function* generate() { yield 1; }],
  Custom: [{ [Symbol.toStringTag]: 'Custom' }],
})) {
  test(`getType and every guard for ${tag}`, () => {
    for (const value of values) {
      assert.equal(taap.getType(value), tag);
      for (const guard of guards) {
        assert.equal(taap[guard](value), guard === 'is' + tag, guard);
      }
    }
  });
}

test('respects Symbol.toStringTag, including spoofed tags and throwing getters', () => {
  assert.equal(taap.isArray({ [Symbol.toStringTag]: 'Array' }), true);
  const error = new Error('tag unavailable');
  const value = { get [Symbol.toStringTag]() { throw error; } };
  assert.throws(() => taap.getType(value), error);
});
