[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [TransformationName](../README.md) / ReplacementName

# Type Alias: ReplacementName\<ApiT\>

```ts
type ReplacementName<ApiT> = typeof TRANSFORMATIONS[ApiT]["replacementTransformations"][number];
```

Defined in: common/public-standalone.ts:474

A subset of the [TransformationName](../../../type-aliases/TransformationName.md) union containing
only the members whose corresponding Transformation Functions
are used to completely *replace* one or more
matching segments within the contents of one or more
files passing through the Gulp stream.

## Type Parameters

### ApiT

`ApiT` *extends* [`TransformationApi`](../../../enumerations/TransformationApi.md) = [`TransformationApi`](../../../enumerations/TransformationApi.md)

The [TransformationApi](../../../enumerations/TransformationApi.md) whose transformation function names
   are to be returned.

   If omitted, the names of the transformation functions exposed
   by *all* of the different [Transformation APIs](../../../enumerations/TransformationApi.md)
   will be returned instead.

## See

 - [TransformationName](../../../type-aliases/TransformationName.md)
 - [InjectionName](InjectionName.md)
 - [InsertionName](InsertionName.md)
 - [TransformName](TransformName.md)
