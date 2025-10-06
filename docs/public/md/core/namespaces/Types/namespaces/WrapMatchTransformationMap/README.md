[**gulp-transform-file v0.0.1**](../../../../../README.md)

***

[gulp-transform-file](../../../../../modules.md) / [core](../../../../README.md) / [Types](../../README.md) / WrapMatchTransformationMap

# WrapMatchTransformationMap

A [Map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map) of [MatchTarget](../../type-aliases/MatchTarget.md)s to the corresponding
[data](../MatchTransformationMap/type-aliases/TransformationData.md)
used when performing a [wrapping transformation](../../../../interfaces/wrapSelection.md).

Note that the order of the map entries is **not** important,
and matching segments are always transformed in the order they are encountered
within the contents of each individual file passing through the Gulp stream,
regardless of which [MatchTarget](../../type-aliases/MatchTarget.md) matched them
(unless the [`searchFromEnd`](../../../Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#searchfromend) option is used,
in which case, the matching segments are transformed in the order they are encountered
starting from the *end* of the file contents and working backward).

## Type Aliases

- [WrapContentsArray](type-aliases/WrapContentsArray.md)
