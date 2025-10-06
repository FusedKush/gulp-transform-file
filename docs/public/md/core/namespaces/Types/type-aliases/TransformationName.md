[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / TransformationName

# Type Alias: TransformationName\<ApiT\>

```ts
type TransformationName<ApiT> = typeof TRANSFORMATIONS[ApiT]["transformations"][number];
```

Defined in: common/public-standalone.ts:404

A union type comprised of the names of the transformation functions
exposed by the various [Transformation APIs](../enumerations/TransformationApi.md).

For an object containing the names of all of the transformation functions
exposed by each API, see [TRANSFORMATIONS](../../Constants/variables/TRANSFORMATIONS.md).

## Type Parameters

### ApiT

`ApiT` *extends* [`TransformationApi`](../enumerations/TransformationApi.md) = [`TransformationApi`](../enumerations/TransformationApi.md)

The [TransformationApi](../enumerations/TransformationApi.md) whose transformation function names
   are to be returned.

   If omitted, the names of the transformation functions exposed
   by *all* of the different [Transformation APIs](../enumerations/TransformationApi.md)
   will be returned instead.

## See

 - [TRANSFORMATIONS](../../Constants/variables/TRANSFORMATIONS.md)
 - [TransformationName.InjectionName](../namespaces/TransformationName/type-aliases/InjectionName.md)
 - [TransformationName.InsertionName](../namespaces/TransformationName/type-aliases/InsertionName.md)
 - [TransformationName.ReplacementName](../namespaces/TransformationName/type-aliases/ReplacementName.md)
 - [TransformationName.TransformName](../namespaces/TransformationName/type-aliases/TransformName.md)
