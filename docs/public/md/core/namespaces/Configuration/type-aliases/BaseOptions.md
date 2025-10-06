[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Configuration](../README.md) / BaseOptions

# Type Alias: BaseOptions\<OptionsT\>

```ts
type BaseOptions<OptionsT> = 
  | BufferContentOptions<OptionsT>
  | StringContentOptions<OptionsT>
| AutomaticContentTypeOptions<OptionsT>;
```

Defined in: common/public-dependent.ts:3040

The base transformation options that can be applied to
all types of file transformations.

## Type Parameters

### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../interfaces/AllTransformationOptions.md) = `any`

## See

 - [SearchOptions](SearchOptions.md)
 - [StreamingOptions](StreamingOptions.md)
 - [BaseOptions.BufferContentOptions](../namespaces/BaseOptions/interfaces/BufferContentOptions.md)
 - [BaseOptions.StringContentOptions](../namespaces/BaseOptions/interfaces/StringContentOptions.md)
 - [BaseOptions.AutomaticContentTypeOptions](../namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md)
 - [BaseOptions.AllOptions](../namespaces/BaseOptions/interfaces/AllOptions.md)
