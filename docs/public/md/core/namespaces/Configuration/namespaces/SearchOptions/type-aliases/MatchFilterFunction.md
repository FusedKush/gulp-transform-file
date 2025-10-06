[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [SearchOptions](../README.md) / MatchFilterFunction

# Type Alias: MatchFilterFunction()\<ContentsT, TargetT\>

```ts
type MatchFilterFunction<ContentsT, TargetT> = (match, target, file, chunk?) => FilterResult;
```

Defined in: common/public-dependent.ts:4201

A function responsible for filtering out matching segments
from the contents of one or more files passing through
the Gulp stream and conditionally applying transformations.

Note that filtering out a match will cause it to be passed
along through the stream *unmodified*, and it does **not**
completely discard the match or cause it to be missing from the output.

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../../Types/type-aliases/Contents.md) = [`Contents`](../../../../Types/type-aliases/Contents.md)

The [Contents](../../../../Types/type-aliases/Contents.md) type being used to represent the contents
                     of the current `file` from the Gulp stream being transformed.

### TargetT

`TargetT` *extends* [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)\<`ContentsT`\> = [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)\<`ContentsT`\>

The type of the [MatchTarget](../../../../Types/type-aliases/MatchTarget.md) being used
                     to match segments within the contents of files.

## Parameters

### match

[`MatchDetails`](../../../../Types/type-aliases/MatchDetails.md)\<`ContentsT`, `TargetT`\>

### target

`TargetT`

### file

[`Vinyl`](https://gulpjs.com/docs/en/api/vinyl)

### chunk?

[`ChunkDetails`](../../../../Types/classes/ChunkDetails.md)

## Returns

[`FilterResult`](../../../../Types/type-aliases/FilterResult.md)

The filter function should return `true` to indicate
                     that `match` should be transformed or return `false`
                     to indicate that it should not.

                     Returning `undefined` or nothing at all has the same
                     effect as returning `true`.

                     The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
                     asynchronous work, in which case, the filter function will
                     automatically be `await`ed.
