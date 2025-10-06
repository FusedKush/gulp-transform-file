[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / Contents

# Type Alias: Contents\<ContentTypeT\>

```ts
type Contents<ContentTypeT> = ContentTypeT extends "auto" ? string | ContentsBuffer : ContentTypeT extends "buffer" ? ContentsBuffer : ContentTypeT extends "string" | undefined ? string : never;
```

Defined in: common/public-standalone.ts:183

A type representing the contents of a file.

By default, this type will be a union of the different
types that can be used to represent the contents
of files passing through a Gulp stream.

However, if `ContentTypeT` is specified, then the
type corresponding to `ContentTypeT` will be returned.

## Type Parameters

### ContentTypeT

`ContentTypeT` *extends* 
  \| [`OptionValue`](../namespaces/ContentType/type-aliases/OptionValue.md)
  \| `undefined` = [`OptionValue`](../namespaces/ContentType/type-aliases/OptionValue.md)

The specific [ContentType.OptionValue](../namespaces/ContentType/type-aliases/OptionValue.md) being used, if applicable.

## See

[ContentType.OptionValue](../namespaces/ContentType/type-aliases/OptionValue.md)
