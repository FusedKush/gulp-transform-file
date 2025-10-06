[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [Contents](../README.md) / BaseContents

# Type Alias: BaseContents\<T\>

```ts
type BaseContents<T> = T extends string ? string : ContentsBuffer;
```

Defined in: common/public-standalone.ts:220

A helper type used to get the *base* [Contents](../../../type-aliases/Contents.md) type of `T`.

This is useful when `T` is too specific (particularly
when working with `string` data) and needs to be
widened for things to work properly.

## Type Parameters

### T

`T` *extends* [`Contents`](../../../type-aliases/Contents.md)

The [Contents](../../../type-aliases/Contents.md) type being widened.

## Example

```ts
type MyStringType = "foobar";                        // "foobar"
type MyBaseStringType = BaseContents<MyStringType>;  // string

type MyBufferType = Buffer;                          // Buffer
type MyBaseBufferType = BaseContents<MyBufferType>;  // Buffer
```

## See

[Contents](../../../type-aliases/Contents.md)
