[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [MatchTarget](../README.md) / PatternTarget

# Type Alias: PatternTarget

```ts
type PatternTarget = RegExp;
```

Defined in: common/public-dependent.ts:1407

A [regular expression pattern](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp) to match against the contents
of one or more files passing through a Gulp stream.

When specified, attempts to search for segments matching the specified pattern.

Note that all of the following regular expression flags are considered
to be *optional* and will be automatically added to the regular expression
if they are not included in the original pattern:

| Name                                                  | Flag | Comments                                                                                                                                                   |
| ----------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [*Global*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)              | `g`  | As long as the `limit` option is not set to `1`                                                                                                            |
| [*Ignore Case*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)     | `i`  | For all `Buffer`-based files and `string`-based files when the [`caseInsensitive`](../../../../Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive) option is used |
| [*Include Indices*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices) | `d`  |                                                                                                                                                            |

## See

 - [DirectTarget](DirectTarget.md)
 - [RegExp](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
 - [PatternTargetList](PatternTargetList.md)
