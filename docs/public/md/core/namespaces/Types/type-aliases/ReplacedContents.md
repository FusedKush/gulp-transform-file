[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / ReplacedContents

# Type Alias: ReplacedContents\<ContentsT, TargetT\>

```ts
type ReplacedContents<ContentsT, TargetT> = 
  | ContentsT
| ReplacedContentsHandler<ContentsT, TargetT>;
```

Defined in: common/public-dependent.ts:2987

The data matching segments within one or more files passing through
a Gulp stream should be replaced with or a [handler function](ReplacedContentsHandler.md)
responsible for returning the replacement data for each of the matches

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](Contents.md) = [`Contents`](Contents.md)

The [Contents](Contents.md) type being used to represent the contents
                     of the current `file` from the Gulp stream being transformed.

### TargetT

`TargetT` *extends* [`MatchTarget`](MatchTarget.md) = [`MatchTarget`](MatchTarget.md)\<`ContentsT`\>

The type of the [MatchTarget](MatchTarget.md) being used
                     to match sequences of characters or bytes within the contents of files.

## See

 - [InjectedContents](InjectedContents.md)
 - [InsertedContents](InsertedContents.md)
