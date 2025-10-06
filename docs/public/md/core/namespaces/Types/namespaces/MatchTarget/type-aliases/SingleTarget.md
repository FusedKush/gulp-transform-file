[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [MatchTarget](../README.md) / SingleTarget

# Type Alias: SingleTarget\<ContentsT, TargetT\>

```ts
type SingleTarget<ContentsT, TargetT> = Extract<TargetT, 
  | DirectTarget<ContentsT>
| PatternTarget>;
```

Defined in: common/public-dependent.ts:1432

A subset of [MatchTarget](../../../type-aliases/MatchTarget.md) that only includes the members
that can correspond to a single, specific target
within the contents of one or more files. In order words,
this is a union type consisting of
[DirectTarget](DirectTarget.md) and [PatternTarget](PatternTarget.md).

The counterpart of this type whose union with this
type can be used to form [MatchTarget](../../../type-aliases/MatchTarget.md) is [MultiTarget](MultiTarget.md).

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../type-aliases/Contents.md) = [`Contents`](../../../type-aliases/Contents.md)

The [Contents](../../../type-aliases/Contents.md) type of the match target.

### TargetT

`TargetT` *extends* [`MatchTarget`](../../../type-aliases/MatchTarget.md)\<`ContentsT`\> = [`MatchTarget`](../../../type-aliases/MatchTarget.md)\<`ContentsT`\>

The type of the [MatchTarget](../../../type-aliases/MatchTarget.md) being filtered.

   Defaults to the base `MatchTarget` for `ContentsT`.

## See

 - [MultiTarget](MultiTarget.md)
 - [DirectTarget](DirectTarget.md)
 - [PatternTarget](PatternTarget.md)
