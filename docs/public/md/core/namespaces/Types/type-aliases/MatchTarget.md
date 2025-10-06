[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / MatchTarget

# Type Alias: MatchTarget\<ContentsT\>

```ts
type MatchTarget<ContentsT> = 
  | DirectTarget<ContentsT>
  | PatternTarget
| TargetList<ContentsT>;
```

Defined in: common/public-dependent.ts:1321

A union type representing one or more targeted segments
within the contents of files passing through a Gulp stream.

- When one or more targeted segments are [directly specified](../namespaces/MatchTarget/type-aliases/DirectTarget.md),
  attempts to search for an exact match of the specified `string`(s)
  or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)(s).

  If a `string` target is specified and the
  [`caseInsensitive`](../../Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
  option is used, attempts to search for an exact match of the
  `string`, ignoring its case.

- When one or more [regular expression patterns](../namespaces/MatchTarget/type-aliases/PatternTarget.md) are specified,
  attempts to search for sequences of characters or bytes matching any of the
  specified patterns.

  Note that all of the following regular expression flags are considered
  to be *optional* and will be automatically added to the regular expression
  if they are not included in the original pattern:

  | Name                                                  | Flag | Comments                                                                                                                                                   |
  | ----------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | [*Global*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)              | `g`  | As long as the `limit` option is not set to `1`                                                                                                            |
  | [*Ignore Case*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)     | `i`  | For all `Buffer`-based files and `string`-based files when the [`caseInsensitive`](../../Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive) option is used |
  | [*Include Indices*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices) | `d`  |                                                                                                                                                            |

> [!IMPORTANT]
> When specifying more than one match target, the order of the targets is **not** important,
> and matching segments are always transformed in the order they are encountered
> within the contents of each individual file passing through the Gulp stream
> (unless the [`searchFromEnd`](../../Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#searchfromend) option is used,
> in which case, the matching segments are transformed in the order they are encountered
> starting from the *end* of the file contents and working backward).

> [!WARNING]
> If multiple match targets are specified and multiple targets match the same sequence of characters
> or bytes in the same file, all of the subsequent duplicate matches will **not** be 
> included in the returned list of matches.
> 
> If the [`errorReportingLevel`](../../Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#errorreportinglevel)
> option is set to `'moderate'` or `'strict'`, a warning or error will also be
> printed to the console or thrown, respectively, for all duplicate matches.

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](Contents.md) = [`Contents`](Contents.md)

The [Contents](Contents.md) type of the match target(s).

## See

 - [MatchTarget.DirectTarget](../namespaces/MatchTarget/type-aliases/DirectTarget.md)
 - [MatchTarget.PatternTarget](../namespaces/MatchTarget/type-aliases/PatternTarget.md)
 - [MatchTarget.TargetList](../namespaces/MatchTarget/type-aliases/TargetList.md)
