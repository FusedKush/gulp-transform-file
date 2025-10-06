[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [MatchTarget](../README.md) / DirectTargetList

# Type Alias: DirectTargetList\<ContentsT\>

```ts
type DirectTargetList<ContentsT> = TargetList<ContentsT, DirectTarget<ContentsT>>;
```

Defined in: common/public-dependent.ts:1538

A list of exact `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) values
to search for within the contents of one or more files
passing through a Gulp stream.

When specified, attempts to search for an exact match
of *any* of the specified `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) values.
If a list of `string` targets is specified and the
[`caseInsensitive`](../../../../Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
option is used, attempts to search for an exact match of any of the
specified `string` values, ignoring their case.

> [!IMPORTANT]
> The order of the targets is **not** important, and matching segments are always
> transformed in the order they are encountered within the contents of each
> individual file passing through the Gulp stream (unless the
> [`searchFromEnd`](../../../../Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#searchfromend) option is used,
> in which case, the matching segments are transformed in the order they are encountered
> starting from the *end* of the file contents and working backward).

> [!WARNING]
> If multiple targets match the same sequence of characters or bytes in the same file,
> all of the subsequent duplicate matches will **not** be included in the returned list of matches.
> 
> If the [`errorReportingLevel`](../../../../Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#errorreportinglevel)
> option is set to `'moderate'` or `'strict'`, a warning or error will also be
> printed to the console or thrown, respectively, for all duplicate matches.

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../type-aliases/Contents.md) = [`Contents`](../../../type-aliases/Contents.md)

The [Contents](../../../type-aliases/Contents.md) type of the match targets.

## See

 - [DirectTarget](DirectTarget.md)
 - [TargetList](TargetList.md)
 - [PatternTargetList](PatternTargetList.md)
