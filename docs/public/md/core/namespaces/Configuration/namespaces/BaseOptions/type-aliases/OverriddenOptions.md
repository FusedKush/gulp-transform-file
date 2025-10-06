[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [BaseOptions](../README.md) / OverriddenOptions

# Type Alias: OverriddenOptions\<OptionsT\>

```ts
type OverriddenOptions<OptionsT> = OptionsT extends any ? Omit<OptionsT, 
  | "contentType"
  | "contentTypeHandler"
  | "fileExtensionContentTypes"
  | "fileFilter"
  | "optionOverrides"> : never;
```

Defined in: common/public-dependent.ts:3118

A subset of [AllTransformationOptions](../../../interfaces/AllTransformationOptions.md) containing only the members that can be
*overridden* using the [`optionOverrides`](../interfaces/BasicOptions.md#optionoverrides) option.

## Type Parameters

### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md) = [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)

The [options object](../../../interfaces/AllTransformationOptions.md) whose members
   this type will be a subset of.

   Defaults to the base `AllTransformationOptions` object.
