[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [WrapMatchTransformationMap](../README.md) / WrapContentsArray

# Type Alias: WrapContentsArray\<ContentsT, TargetT\>

```ts
type WrapContentsArray<ContentsT, TargetT> = [TransformationData<ContentsT, TargetT>, TransformationData<ContentsT, TargetT>];
```

Defined in: common/public-dependent.ts:2387

A tuple type that can be set as the value of an entry
in a [WrapMatchTransformationMap](../../../classes/WrapMatchTransformationMap.md) to specify
the [data](../../MatchTransformationMap/type-aliases/TransformationData.md)
to be inserted before and after matching segments
within one or more files passing through the Gulp stream.

Only the first element, `beforeData`, is required. If the
second element, `afterData`, is omitted, it will inherit
the value of the first element, `beforeData`.

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../type-aliases/Contents.md) = [`Contents`](../../../type-aliases/Contents.md)

The type of the [Contents](../../../type-aliases/Contents.md) being used in the [transformation map](../../../classes/WrapMatchTransformationMap.md).

### TargetT

`TargetT` *extends* [`MatchTarget`](../../../type-aliases/MatchTarget.md)\<[`BaseContents`](../../Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\> = [`MatchTarget`](../../../type-aliases/MatchTarget.md)\<[`BaseContents`](../../Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

The type of the [MatchTarget](../../../type-aliases/MatchTarget.md)s in the [transformation map](../../../classes/WrapMatchTransformationMap.md).

## Template

The type of the [transformation data](../../MatchTransformationMap/type-aliases/TransformationData.md).
