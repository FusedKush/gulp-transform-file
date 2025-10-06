[**gulp-transform-file v0.0.1**](../../../../../README.md)

***

[gulp-transform-file](../../../../../modules.md) / [core](../../../../README.md) / [Types](../../README.md) / MatchTransformationMap

# MatchTransformationMap

A [Map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map) of [MatchTarget](../../type-aliases/MatchTarget.md)s to
the corresponding [data](type-aliases/TransformationData.md)
used when performing the transformation.

Note that the order of the map entries is **not** important,
and matching segments are always transformed in the order they are encountered
within the contents of each individual file passing through the Gulp stream,
regardless of which [MatchTarget](../../type-aliases/MatchTarget.md) matched them
(unless the [`searchFromEnd`](../../../Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#searchfromend) option is used,
in which case, the matching segments are transformed in the order they are encountered
starting from the *end* of the file contents and working backward).

If a match target matches the same sequence of characters or bytes in the same
file more than once, all of the subsequent duplicate matches will **not** be 
transformed. If the [`errorReportingLevel`](../../../Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#errorreportinglevel)
option is set to `'moderate'` or `'strict'`, a warning or error will also be
printed to the console or thrown, respectively. If you are running into this
issue, you may be able to work around it by piping the Gulp stream to the
desired transformation multiple times. E.g.,
```ts
// Replace this:
// (Recommended Pattern)
pipeline(
    gulp.src("src/foobar.txt"),
    replace(new Map([ ["bar", "ar"], ["ar", "ah"] ]), { limit: false }),
    gulp.dest("dist")
);
// (Classic Gulp Pattern)
gulp.src("src/foobar.txt")
    .pipe(replace(new Map([ ["bar", "ar"], ["ar", "ah"] ]), { limit: false }))
    .pipe(gulp.dest("dist"))

// ...with this:
// (Recommended Pattern)
pipeline(
    gulp.src("src/foobar.txt"),
    replace("bar", "ar", { limit: false }),
    replace("ar", "ah", { limit: false }),
    gulp.dest("dist")
);
// (Classic Gulp Pattern)
gulp.src("src/foobar.txt")
    .pipe(replace("bar", "ar", { limit: false }))
    .pipe(replace("ar", "ah", { limit: false }))
    .pipe(gulp.dest("dist"))
```

## Type Aliases

- [TransformationData](type-aliases/TransformationData.md)
