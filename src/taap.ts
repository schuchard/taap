/** Tags with a matching taap guard. Other JavaScript tags can occur at runtime. */
export type TaapType =
  | 'Array'
  | 'Object'
  | 'String'
  | 'Date'
  | 'RegExp'
  | 'Function'
  | 'Boolean'
  | 'Number'
  | 'BigInt'
  | 'Null'
  | 'Undefined';

/** Read the Object.prototype.toString tag, including custom Symbol.toStringTag values. */
export function getType(v: any) {
  return Object.prototype.toString.call(v).slice(8, -1) as TaapType;
}

/** Check the Array tag. T specifies the expected element type without checking elements. */
export function isArray<T = any>(val: any): val is Array<T> {
  return getType(val) === 'Array';
}

/** Check the Object tag. T specifies the expected shape without checking properties. */
export function isObject<T extends Record<string, any>>(val: any): val is T {
  return getType(val) === 'Object';
}

/** Check the Function tag. Async functions and generators have different tags. */
export function isFunction<T = () => {}>(val: any): val is T {
  return getType(val) === 'Function';
}

/** Check the String tag, including boxed strings. */
export function isString(val: any): val is string {
  return getType(val) === 'String';
}

/** Check the Date tag, including invalid dates. */
export function isDate(val: any): val is Date {
  return getType(val) === 'Date';
}

/** Check the RegExp tag. */
export function isRegExp(val: any): val is RegExp {
  return getType(val) === 'RegExp';
}

/** Check the Boolean tag, including boxed booleans. */
export function isBoolean(val: any): val is boolean {
  return getType(val) === 'Boolean';
}

/** Check the Number tag, including NaN, infinities and boxed numbers. */
export function isNumber(val: any): val is number {
  return getType(val) === 'Number';
}

/** Check the BigInt tag, including boxed values. */
// Keep the 1.x predicate for boxed values as well as primitives.
// oxlint-disable-next-line typescript/no-wrapper-object-types
export function isBigInt(val: any): val is BigInt {
  return getType(val) === 'BigInt';
}

/** Check the Null tag. */
export function isNull(val: any): val is null {
  return getType(val) === 'Null';
}

/** Check the Undefined tag. */
export function isUndefined(val: any): val is undefined {
  return getType(val) === 'Undefined';
}
