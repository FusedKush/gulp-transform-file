[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Configuration](../README.md) / InsertionOptions

# Type Alias: InsertionOptions\<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT\>

```ts
type InsertionOptions<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT> = SearchOptions<ContentsT, TargetT, SearchOptions<ContentsT, TargetT> & StreamingOptions<ContentsT, ChunkBehaviorT> & object> & StreamingOptions<ContentsT, ChunkBehaviorT>;
```

Defined in: common/public-dependent.ts:5426

Options that can be applied to transformations
that *insert* data into the contents of one or more
files passing through the Gulp stream.

These options can be applied to the following transformations:
- [`insertBefore()`](../../../interfaces/insertBefore.md)
- [`insertAfter()`](../../../interfaces/insertAfter.md)
- [`wrapSelection()`](../../../interfaces/wrapSelection.md)

See [InjectionOptions](InjectionOptions.md), [ReplacementOptions](ReplacementOptions.md),
and [TransformerOptions](TransformerOptions.md) for the options that can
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

### TargetT

`TargetT` *extends* [`MatchTarget`](../../Types/type-aliases/MatchTarget.md)\<`ContentsT`\> = [`MatchTarget`](../../Types/type-aliases/MatchTarget.md)\<`ContentsT`\>

The type of the [MatchTarget](../../Types/type-aliases/MatchTarget.md) being used
                         to match segments within the contents of files.

### ChunkBehaviorT

`ChunkBehaviorT` *extends* 
  \| [`ChunkBehavior`](../namespaces/StreamingOptions/enumerations/ChunkBehavior.md)
  \| `undefined` = 
  \| [`ChunkBehavior`](../namespaces/StreamingOptions/enumerations/ChunkBehavior.md)
  \| `undefined`

## See

 - [InjectionOptions](InjectionOptions.md)
 - [ReplacementOptions](ReplacementOptions.md)
 - [TransformerOptions](TransformerOptions.md)
