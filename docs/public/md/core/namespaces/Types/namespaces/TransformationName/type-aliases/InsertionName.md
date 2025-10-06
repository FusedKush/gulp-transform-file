[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [TransformationName](../README.md) / InsertionName

# Type Alias: InsertionName\<ApiT\>

```ts
type InsertionName<ApiT> = typeof TRANSFORMATIONS[ApiT]["insertionTransformations"][number];
```

Defined in: common/public-standalone.ts:452

A subset of the [TransformationName](../../../type-aliases/TransformationName.md) union containing
only the members whose corresponding Transformation Functions
are used to *insert* data before or after one or more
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
 - [ReplacementName](ReplacementName.md)
 - [TransformName](TransformName.md)
