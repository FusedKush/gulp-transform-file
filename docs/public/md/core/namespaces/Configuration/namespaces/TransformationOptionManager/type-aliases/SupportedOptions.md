[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [TransformationOptionManager](../README.md) / SupportedOptions

# Type Alias: SupportedOptions\<UnsupportedOptionsT\>

```ts
type SupportedOptions<UnsupportedOptionsT> = Extract<keyof TransformationOptionManager<UnsupportedOptionsT>, keyof AllTransformationOptions>;
```

Defined in: common/common-dependent.ts:1150

## Type Parameters

### UnsupportedOptionsT

`UnsupportedOptionsT` *extends* keyof [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md) = `never`
