[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [MatchTarget](../README.md) / PatternTargetList

# Type Alias: PatternTargetList

```ts
type PatternTargetList = TargetList<Contents, PatternTarget>;
```

Defined in: common/public-dependent.ts:1577

A list of [regular expression patterns](PatternTarget.md) to match
against the contents of one or more files passing through a Gulp stream. 

When specified, attempts to search for segments matching any of the specified
patterns.

Note that all of the following regular expression flags are considered
to be *optional* and will be automatically added to the regular expression
if they are not included in the original pattern:

| Name                                                  | Flag | Comments                                                                                                                                                   |
| ----------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [*Global*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)              | `g`  | As long as the `limit` option is not set to `1`                                                                                                            |
| [*Ignore Case*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)     | `i`  | For all `Buffer`-based files and `string`-based files when the [`caseInsensitive`](../../../../Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive) option is used |
| [*Include Indices*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices) | `d`  |                                                                                                                                                            |

> [!IMPORTANT]
> The order of the patterns is **not** important, and matching segments are always
> transformed in the order they are encountered within the contents of each
> individual file passing through the Gulp stream (unless the
> [`searchFromEnd`](../../../../Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#searchfromend) option is used,
> in which case, the matching segments are transformed in the order they are encountered
> starting from the *end* of the file contents and working backward).

> [!WARNING]
> If multiple patterns match the same sequence of characters or bytes in the same file,
> all of the subsequent duplicate matches will **not** be included in the returned list of matches.
> 
> If the [`errorReportingLevel`](../../../../Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#errorreportinglevel)
> option is set to `'moderate'` or `'strict'`, a warning or error will also be
> printed to the console or thrown, respectively, for all duplicate matches.

## See

 - [PatternTarget](PatternTarget.md)
 - [TargetList](TargetList.md)
 - [DirectTargetList](DirectTargetList.md)
