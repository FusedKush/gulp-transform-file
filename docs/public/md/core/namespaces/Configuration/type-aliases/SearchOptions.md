[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Configuration](../README.md) / SearchOptions

# Type Alias: SearchOptions\<ContentsT, TargetT, OptionsT\>

```ts
type SearchOptions<ContentsT, TargetT, OptionsT> = 
  | BufferContentOptions<ContentsT, TargetT, OptionsT>
  | StringContentOptions<ContentsT, TargetT, OptionsT>
| AutomaticContentTypeOptions<ContentsT, TargetT, OptionsT>;
```

Defined in: common/public-dependent.ts:4158

Options that can be applied to transformation functions involved
with tranforming one or more matching sequences of characters or
bytes within the contents of files passing through the Gulp stream.

These options can *only* be applied to the following transformations:
- [`insertBefore()`](../../../interfaces/insertBefore.md)
- [`insertAfter()`](../../../interfaces/insertAfter.md)
- [`wrapSelection()`](../../../interfaces/wrapSelection.md)
- [`replace()`](../../../interfaces/replace.md)

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../Types/type-aliases/Contents.md) = [`Contents`](../../Types/type-aliases/Contents.md)

The [Contents](../../Types/type-aliases/Contents.md) type being used to represent the contents
                         of the current `file` from the Gulp stream being transformed.

### TargetT

`TargetT` *extends* [`MatchTarget`](../../Types/type-aliases/MatchTarget.md)\<`ContentsT`\> = [`MatchTarget`](../../Types/type-aliases/MatchTarget.md)\<`ContentsT`\>

The type of the [MatchTarget](../../Types/type-aliases/MatchTarget.md) being used
                         to match segments within the contents of files.

### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../interfaces/AllTransformationOptions.md) = `any`

## See

 - [BaseOptions](BaseOptions.md)
 - [StreamingOptions](StreamingOptions.md)
 - [SearchOptions.BufferContentOptions](../namespaces/SearchOptions/interfaces/BufferContentOptions.md)
 - [SearchOptions.StringContentOptions](../namespaces/SearchOptions/interfaces/StringContentOptions.md)
 - [SearchOptions.AutomaticContentTypeOptions](../namespaces/SearchOptions/interfaces/AutomaticContentTypeOptions.md)
 - [SearchOptions.AllOptions](../namespaces/SearchOptions/interfaces/AllOptions.md)
