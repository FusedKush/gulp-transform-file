[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Types](../../../../../README.md) / [ContentType](../../../README.md) / [OptionValue](../README.md) / ExtractFromOptions

# Type Alias: ExtractFromOptions\<T\>

```ts
type ExtractFromOptions<T> = T extends object ? ContentTypeT extends OptionValue ? ContentTypeT : "string" : "string";
```

Defined in: common/private-dependent.ts:766

Extract the [ContentType](../../../../../type-aliases/ContentType.md) from the
BaseOptions.contentType \`contentType\` 
property of `T`.

If `T` is `undefined` or the [Content Type](../../../../../type-aliases/ContentType.md)
could not be inferred from `T`, returns `string`.

## Type Parameters

### T

`T` *extends* 
  \| [`BaseOptions`](../../../../../../Configuration/type-aliases/BaseOptions.md)
  \| `undefined`

The transformation options object or `undefined`.
