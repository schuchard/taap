import taap, {
  type TaapType, getType, isArray, isBigInt, isBoolean, isDate, isFunction,
  isNull, isNumber, isObject, isRegExp, isString, isUndefined,
} from 'taap';

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false;
declare function expectType<_T extends true>(): void;
declare const value: unknown;
declare const maybeText: string | null | undefined;

type Tags = 'Array' | 'Object' | 'String' | 'Date' | 'RegExp' | 'Function'
  | 'Boolean' | 'Number' | 'BigInt' | 'Null' | 'Undefined';
expectType<Equal<TaapType, Tags>>();
expectType<Equal<typeof taap.getType, typeof getType>>();
const tag = getType(value);
expectType<Equal<typeof tag, TaapType>>();

if (isArray(value)) expectType<Equal<typeof value, any[]>>();
if (isArray<number>(value)) {
  expectType<Equal<typeof value, number[]>>();
  // @ts-expect-error The generic element type must survive the guard.
  value.push('wrong');
}
if (isObject(value)) expectType<Equal<typeof value, Record<string, any>>>();
if (isObject<{ a: boolean }>(value)) {
  expectType<Equal<typeof value, { a: boolean }>>();
  // @ts-expect-error Only the requested shape is known.
  value.b = 1;
}
if (isFunction(value)) expectType<Equal<typeof value, () => {}>>();
if (isFunction<(x: number) => string>(value)) {
  const result = value(42);
  expectType<Equal<typeof result, string>>();
  // @ts-expect-error A number is required.
  value('42');
}
if (isString(value)) expectType<Equal<typeof value, string>>();
if (isDate(value)) expectType<Equal<typeof value, Date>>();
if (isRegExp(value)) expectType<Equal<typeof value, RegExp>>();
if (isBoolean(value)) expectType<Equal<typeof value, boolean>>();
if (isNumber(value)) expectType<Equal<typeof value, number>>();
// oxlint-disable-next-line typescript/no-wrapper-object-types
if (isBigInt(value)) expectType<Equal<typeof value, BigInt>>();
if (isNull(value)) expectType<Equal<typeof value, null>>();
if (isUndefined(value)) expectType<Equal<typeof value, undefined>>();
if (!isNull(maybeText) && !isUndefined(maybeText)) {
  expectType<Equal<typeof maybeText, string>>();
}
