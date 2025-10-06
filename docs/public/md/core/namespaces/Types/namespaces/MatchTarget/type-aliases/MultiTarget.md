[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [MatchTarget](../README.md) / MultiTarget

# Type Alias: MultiTarget\<ContentsT, TargetT\>

```ts
type MultiTarget<ContentsT, TargetT> = Extract<TargetT, TargetList<ContentsT>>;
```

Defined in: common/public-dependent.ts:1601

A subset of [MatchTarget](../../../type-aliases/MatchTarget.md) that only includes the members
that can correspond to a list of multiple, distinct targets
within the contents of one or more files. In order words,
this is a union type consisting of [TargetList](TargetList.md) and [PatternTargetList](PatternTargetList.md).

The counterpart of this type whose union with this
type can be used to form [MatchTarget](../../../type-aliases/MatchTarget.md) is [SingleTarget](SingleTarget.md).

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../type-aliases/Contents.md) = [`Contents`](../../../type-aliases/Contents.md)

The [Contents](../../../type-aliases/Contents.md) type of the match targets.

### TargetT

`TargetT` *extends* [`MatchTarget`](../../../type-aliases/MatchTarget.md)\<`ContentsT`\> = [`MatchTarget`](../../../type-aliases/MatchTarget.md)\<`ContentsT`\>

The type of the [MatchTarget](../../../type-aliases/MatchTarget.md) being filtered.

   Defaults to the base `MatchTarget` for `ContentsT`.

## See

 - [SingleTarget](SingleTarget.md)
 - [TargetList](TargetList.md)
 - [DirectTargetList](DirectTargetList.md)
 - [PatternTargetList](PatternTargetList.md)
