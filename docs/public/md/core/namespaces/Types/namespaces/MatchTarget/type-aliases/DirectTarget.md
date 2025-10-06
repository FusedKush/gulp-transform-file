[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [MatchTarget](../README.md) / DirectTarget

# Type Alias: DirectTarget\<ContentsT\>

```ts
type DirectTarget<ContentsT> = ContentsT;
```

Defined in: common/public-dependent.ts:1383

An exact `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to search for
within the contents of one or more files
passing through a Gulp stream.

When specified, attempts to search for an exact match of the specified `string`
or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer). If a `string` target is specified and the
[`caseInsensitive`](../../../../Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
option is used, attempts to search for an exact match of the
`string`, ignoring its case.

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../type-aliases/Contents.md) = [`Contents`](../../../type-aliases/Contents.md)

The [Contents](../../../type-aliases/Contents.md) type of the match target.

## See

 - [PatternTarget](PatternTarget.md)
 - [DirectTargetList](DirectTargetList.md)
