[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / NoLimit

# Type Alias: NoLimit

```ts
type NoLimit = false | null | undefined | 0 | -1;
```

Defined in: common/public-dependent.ts:2418

A union type comprised of the various types that can be used
to indicate that there should be no [limit](Limit.md)
to the number of matches that can be made using a given
[MatchTarget](MatchTarget.md) against the contents of a particular
file passing through the Gulp stream. 

To indicate that there should be no limit to the number of
matches that can be made, any of the following values can be used:
- A negative `number` or `0`.
- `Infinity` or `NaN`
- `false`
- `null`
- `undefined`

Note that this type does *not* include `number`,
which includes `Infinity` and `NaN`.

## See

[Limit](Limit.md)
