[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Types](../../../../../README.md) / [ContentType](../../../README.md) / [OptionValue](../README.md) / StringOption

# Type Alias: StringOption\<ContentTypeT\>

```ts
type StringOption<ContentTypeT> = Exclude<ContentTypeT, "buffer">;
```

Defined in: common/private-dependent.ts:848

A subset of [ContentType.OptionValue](../../../type-aliases/OptionValue.md) that only includes options that
support files whose contents can be represented using `string`s (`'string'` or `'auto'`).

## Type Parameters

### ContentTypeT

`ContentTypeT` *extends* [`OptionValue`](../../../type-aliases/OptionValue.md) = [`OptionValue`](../../../type-aliases/OptionValue.md)

An optional [ContentType.OptionValue](../../../type-aliases/OptionValue.md) type in which
   all of the options that support files whose contents
   can be represented using `string`s will be extracted.

   If omitted or set to the base `ContentType.OptionValue`,
   all of the base options that support files whose contents
   can be represented using `string`s will be returned.

## See

[BufferOption](BufferOption.md)
