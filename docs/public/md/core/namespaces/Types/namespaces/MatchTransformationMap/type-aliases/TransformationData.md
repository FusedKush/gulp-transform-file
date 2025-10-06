[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [MatchTransformationMap](../README.md) / TransformationData

# Type Alias: TransformationData\<ContentsT, TargetT\>

```ts
type TransformationData<ContentsT, TargetT> = InsertedContents<BaseContents<ContentsT>, TargetT>;
```

Defined in: common/public-dependent.ts:2193

A type representing the data to be used when performing
a transformation on the contents of a file.

This is the type used as the *value* for the [MatchTransformationMap](../../../classes/MatchTransformationMap.md).

For example, `TransformationData` refers to the data inserted
before the contents when using [`prepend()`](../../../../../interfaces/prepend.md),
as well as the replacement when using [`replace()`](../../../../../interfaces/replace.md).

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../type-aliases/Contents.md) = [`Contents`](../../../type-aliases/Contents.md)

The [Contents](../../../type-aliases/Contents.md) type to use.

### TargetT

`TargetT` *extends* [`MatchTarget`](../../../type-aliases/MatchTarget.md)\<[`BaseContents`](../../Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\> = [`MatchTarget`](../../../type-aliases/MatchTarget.md)\<[`BaseContents`](../../Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

The [MatchTarget](../../../type-aliases/MatchTarget.md) type inferred from `ContentsT`.

## Template

The type of the transformation data.

## See

[MatchTransformationMap](../../../classes/MatchTransformationMap.md)
