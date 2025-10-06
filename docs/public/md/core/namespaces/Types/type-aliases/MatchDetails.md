[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / MatchDetails

# Type Alias: MatchDetails\<ContentsT, TargetT\>

```ts
type MatchDetails<ContentsT, TargetT> = TargetT extends 
  | PatternTarget
| PatternTargetList ? RegexDetails<ContentsT> : BasicDetails<ContentsT>;
```

Defined in: common/public-dependent.ts:2468

An interface type containing details about a
matching sequence of characters or bytes within
the contents of a file passing through the Gulp stream.

The type of details included in the interface is
dependent on the `TargetT` type parameter.

For an interface containing only the details
for basic matches or regular expression matches,
see [MatchDetails.BasicDetails](../namespaces/MatchDetails/interfaces/BasicDetails.md) and
[MatchDetails.RegexDetails](../namespaces/MatchDetails/interfaces/RegexDetails.md), respectively.

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](Contents.md) = [`Contents`](Contents.md)

The [Contents](Contents.md) type of the
                     [matching segment](../namespaces/MatchDetails/interfaces/BasicDetails.md#match).

### TargetT

`TargetT` *extends* [`MatchTarget`](MatchTarget.md) = [`MatchTarget`](MatchTarget.md)\<`ContentsT`\>

The type of the [MatchTarget](MatchTarget.md) that was used
                     to match the [matching segment](../namespaces/MatchDetails/interfaces/BasicDetails.md#match).

## See

 - [MatchDetails.BasicDetails](../namespaces/MatchDetails/interfaces/BasicDetails.md)
 - [MatchDetails.RegexDetails](../namespaces/MatchDetails/interfaces/RegexDetails.md)
