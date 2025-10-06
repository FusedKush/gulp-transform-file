[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Configuration](../README.md) / TransformerOptions

# Type Alias: TransformerOptions\<ContentTypeT, ContentsT, ChunkBehaviorT\>

```ts
type TransformerOptions<ContentTypeT, ContentsT, ChunkBehaviorT> = BaseOptions<BaseOptions & StreamingOptions<ContentsT, ChunkBehaviorT> & object> & StreamingOptions<ContentsT, ChunkBehaviorT>;
```

Defined in: common/public-dependent.ts:5512

Options that can be applied to transformations
that *transform* data in the contents of one or more
files passing through the Gulp stream.

These options can currently only be applied to the
[`transform()`](../../../interfaces/transform.md) transformation.

See [InjectionOptions](InjectionOptions.md), [InsertionOptions](InsertionOptions.md),
and [ReplacementOptions](ReplacementOptions.md) for the options that can
be passed to the other transformation functions.

## Type Parameters

### ContentTypeT

`ContentTypeT` *extends* 
  \| [`OptionValue`](../../Types/namespaces/ContentType/type-aliases/OptionValue.md)
  \| `undefined` = `undefined`

The type of the InsertionOptions.contentType \`contentType\`
                         property.

                         The available options are determined by the value of this type parameter.

### ContentsT

`ContentsT` *extends* [`BaseContents`](../../Types/namespaces/Contents/type-aliases/BaseContents.md)\<[`Contents`](../../Types/type-aliases/Contents.md)\<`ContentTypeT`\>\> = [`BaseContents`](../../Types/namespaces/Contents/type-aliases/BaseContents.md)\<[`Contents`](../../Types/type-aliases/Contents.md)\<`ContentTypeT`\>\>

The [Contents](../../Types/type-aliases/Contents.md) type being used to represent the contents
                         of the current `file` from the Gulp stream being transformed.

### ChunkBehaviorT

`ChunkBehaviorT` *extends* 
  \| [`ChunkBehavior`](../namespaces/StreamingOptions/enumerations/ChunkBehavior.md)
  \| `undefined` = [`ChunkBehavior`](../namespaces/StreamingOptions/enumerations/ChunkBehavior.md)

## See

 - [InjectionOptions](InjectionOptions.md)
 - [InsertionOptions](InsertionOptions.md)
 - [ReplacementOptions](ReplacementOptions.md)
