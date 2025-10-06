[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / InsertedContents

# Type Alias: InsertedContents\<ContentsT, TargetT\>

```ts
type InsertedContents<ContentsT, TargetT> = 
  | ContentsT
| InsertedContentsHandler<ContentsT, TargetT>;
```

Defined in: common/public-dependent.ts:2964

The data being inserted into one or more files passing through
a Gulp stream or a [handler function](InsertedContentsHandler.md)
responsible for returning the data to be inserted around each of the matches.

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
 - [ReplacedContents](ReplacedContents.md)
