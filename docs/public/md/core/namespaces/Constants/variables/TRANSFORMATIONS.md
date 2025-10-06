[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Constants](../README.md) / TRANSFORMATIONS

# Variable: TRANSFORMATIONS

```ts
const TRANSFORMATIONS: Readonly<{
  Core: {
     injectionTransformations: ["prepend", "append", "wrapContents"];
     insertionTransformations: ["insertBefore", "insertAfter", "wrapSelection"];
     replacementTransformations: ["replace"];
     transformTransformations: ["transform"];
     transformations: ["prepend", "append", "wrapContents", "insertBefore", "insertAfter", "wrapSelection", "replace", "transform"];
  };
}>;
```

Defined in: common/public-standalone.ts:359

An object containing the names of all of the transformation functions
exposed by the various [Transformation APIs](../../Types/enumerations/TransformationApi.md).

For union types corresponding to the various TransformationNameCollection properties
in the object for each [TransformationApi](../../Types/enumerations/TransformationApi.md), see [TransformationName](../../Types/type-aliases/TransformationName.md).

## See

[TransformationName](../../Types/type-aliases/TransformationName.md)
