[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [MatchTarget](../README.md) / TargetList

# Type Alias: TargetList\<ContentsT, TargetT\>

```ts
type TargetList<ContentsT, TargetT> = TargetT[];
```

Defined in: common/public-dependent.ts:1499

A list of exact `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) values
or [regular expression patterns](PatternTarget.md)
to search for within the contents of one or more files
passing through a Gulp stream.

- For each targeted segment that is [directly specified](DirectTarget.md),
  attempts to search for an exact match of the specified `string`
  or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer). If a `string` target is specified and the
  [`caseInsensitive`](../../../../Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
  option is used, attempts to search for an exact match of the
  `string`, ignoring its case.

- For each [regular expression pattern](PatternTarget.md) that is specified,
  attempts to search for sequences of characters or bytes matching the specified pattern.

  Note that all of the following regular expression flags are considered
  to be *optional* and will be automatically added to the regular expression
  if they are not included in the original pattern:

  | Name                                                  | Flag | Comments                                                                                                                                                   |
  | ----------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | [*Global*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)              | `g`  | As long as the `limit` option is not set to `1`                                                                                                            |
  | [*Ignore Case*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)     | `i`  | For all `Buffer`-based files and `string`-based files when the [`caseInsensitive`](../../../../Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive) option is used |
  | [*Include Indices*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices) | `d`  |                                                                                                                                                            |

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

For a list exclusively containing [DirectTarget](DirectTarget.md)s
or [PatternTarget](PatternTarget.md)s, see [DirectTargetList](DirectTargetList.md)
and [PatternTargetList](PatternTargetList.md), respectively.

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../type-aliases/Contents.md) = [`Contents`](../../../type-aliases/Contents.md)

The [Contents](../../../type-aliases/Contents.md) type of the match targets.

### TargetT

`TargetT` *extends* 
  \| [`DirectTarget`](DirectTarget.md)\<`ContentsT`\>
  \| [`PatternTarget`](PatternTarget.md) = 
  \| [`DirectTarget`](DirectTarget.md)\<`ContentsT`\>
  \| [`PatternTarget`](PatternTarget.md)

The type of the [individual match targets](SingleTarget.md).

## See

 - [DirectTarget](DirectTarget.md)
 - [PatternTarget](PatternTarget.md)
 - [DirectTargetList](DirectTargetList.md)
 - [PatternTargetList](PatternTargetList.md)
