# taap

[![npm monthly downloads](https://img.shields.io/npm/dm/taap?label=downloads%2Fmonth)](https://www.npmjs.com/package/taap)

taap provides 11 TypeScript type guards and a JavaScript tag reader. It has no runtime
dependencies. The guards narrow values in TypeScript and leave the values unchanged.

```sh
npm install taap
```

## Check a value

```ts
import { isArray, isString } from 'taap';

function labels(input: unknown): string[] {
  if (!isArray<unknown>(input)) return [];
  return input.filter(isString).map(label => label.trim());
}

labels([' hello ', 42]); // ['hello']
```

Use a generic type when you already know the element type, object shape or function signature.
A type argument only tells TypeScript what to assume. For example, `isArray<number>(['x'])`
returns `true`. To check the contents, check each element.

```ts
import { isObject, isNumber } from 'taap';

function readCount(input: unknown): number | undefined {
  if (isObject<Record<string, unknown>>(input) && isNumber(input.count)) {
    return input.count;
  }
}
```

CommonJS also works.

```js
const { getType, isDate } = require('taap');
getType([]); // 'Array'
isDate(new Date()); // true
```

## API

| Guard | Type after a successful check |
| --- | --- |
| `isArray<T>(value)` | `T[]`, defaults to `any[]` |
| `isObject<T>(value)` | `T`, constrained to `Record<string, any>` |
| `isFunction<T>(value)` | `T`, defaults to `() => {}` |
| `isString(value)` | `string` |
| `isNumber(value)` | `number` |
| `isBoolean(value)` | `boolean` |
| `isBigInt(value)` | `BigInt`, including boxed values |
| `isDate(value)` | `Date` |
| `isRegExp(value)` | `RegExp` |
| `isNull(value)` | `null` |
| `isUndefined(value)` | `undefined` |

`getType(value)` reads the tag from `Object.prototype.toString`. The exported
`TaapType` type lists the 11 tags that have guards. For compatibility with 1.2,
`getType` still declares this return type. Other values can return other strings,
such as `'Map'`, `'Symbol'` or `'AsyncFunction'`. Include a fallback in a switch.

### Limits

- `isNumber` accepts `NaN` and infinities. `isDate` accepts invalid dates.
- Boxed primitives pass the matching guard. For example, `isBoolean(Object(false))`
  returns `true`, but the object itself is truthy. Use `typeof` if you require a primitive.
- Class instances usually pass `isObject`. Classes pass `isFunction`, but async functions
  and generators have different tags. A matching tag does not guarantee a safe call.
- Objects can set `Symbol.toStringTag` to imitate another type. A getter can throw.
  Validate untrusted input separately before you use it.

## Compatibility and support

CI tests Node.js 22 (22.22 or later), 24 and 26 with TypeScript 5.9, 6.0 and 7.1.
Use ES2020 or include the BigInt library in your TypeScript configuration.
The package keeps the Node.js 12 installation floor for older consumers.
Use a tested Node.js line for support and development.

Use named imports from `taap` for ES modules or `require('taap')` for CommonJS.
Both include declarations. The browser script `dist/taap.umd.js` sets `globalThis.taap`.
The previous `dist/taap.es5.js` module remains available for bundlers.

See the [changelog](CHANGELOG.md), [contributing guide](CONTRIBUTING.md)
and [security policy](SECURITY.md). For help, [open an issue](https://github.com/schuchard/taap/issues)
with a small example and your Node.js and TypeScript versions.
