[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Types](../../../../../README.md) / [ContentType](../../../README.md) / [OptionValue](../README.md) / BufferOption

# Type Alias: BufferOption\<ContentTypeT\>

```ts
type BufferOption<ContentTypeT> = Exclude<ContentTypeT, "string">;
```

Defined in: common/private-dependent.ts:864

A subset of [ContentType.OptionValue](../../../type-aliases/OptionValue.md) that only includes options that
support files whose contents can be represented using [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)s (`'buffer'` or `'auto'`).

## Type Parameters

### ContentTypeT

`ContentTypeT` *extends* [`OptionValue`](../../../type-aliases/OptionValue.md) = [`OptionValue`](../../../type-aliases/OptionValue.md)

An optional [ContentType.OptionValue](../../../type-aliases/OptionValue.md) type in which
   all of the options that support files whose contents
   can be represented using [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)s will be extracted.

   If omitted or set to the base `ContentType.OptionValue`,
   all of the base options that support files whose contents
   can be represented using [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)s will be returned.

## See

[StringOption](StringOption.md)
