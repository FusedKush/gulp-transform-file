[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / Limit

# Type Alias: Limit

```ts
type Limit = number | NoLimit;
```

Defined in: common/public-dependent.ts:2442

A type representing a restriction on the number of matches
that can be made using a given [MatchTarget](MatchTarget.md) against the contents
of a particular file passing through the Gulp stream,
along with the option to [specify no limit](NoLimit.md)
to the number of matches that can be made.

For example, specifying `2` indicates that *up to* **two**
matches can be made in each eligible file passing through
the Gulp stream.

To indicate that there should be no limit to the number of
matches that can be made, any of the following values can be used:
- A negative `number` or `0`.
- `Infinity` or `NaN`
- `false`
- `null`
- `undefined`

## See

[NoLimit](NoLimit.md)
