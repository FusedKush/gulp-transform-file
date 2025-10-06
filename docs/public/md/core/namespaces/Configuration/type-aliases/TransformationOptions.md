[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Configuration](../README.md) / TransformationOptions

# Type Alias: TransformationOptions\<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT\>

```ts
type TransformationOptions<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT> = 
  | InjectionOptions<ContentTypeT, ContentsT>
  | InsertionOptions<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT>
  | ReplacementOptions<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT>
| TransformerOptions<ContentTypeT, ContentsT, ChunkBehaviorT>;
```

Defined in: common/public-dependent.ts:5552

A union type representing the options that can be applied
to the various types of transformations.

See [AllTransformationOptions](../interfaces/AllTransformationOptions.md) for an *intersection* type
containing all of the possible transformation options.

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
  \| `undefined` = [`ChunkBehavior`](../namespaces/StreamingOptions/enumerations/ChunkBehavior.md)

## See

 - [InjectionOptions](InjectionOptions.md)
 - [InsertionOptions](InsertionOptions.md)
 - [ReplacementOptions](ReplacementOptions.md)
 - [TransformerOptions](TransformerOptions.md)
 - [AllTransformationOptions](../interfaces/AllTransformationOptions.md)
