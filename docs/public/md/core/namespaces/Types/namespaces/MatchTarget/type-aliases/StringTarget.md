[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [MatchTarget](../README.md) / StringTarget

# Type Alias: StringTarget\<TargetT\>

```ts
type StringTarget<TargetT> = 
  | Extract<TargetT, MatchTarget<string>>
  | TargetT extends DirectTargetList<infer T> ? T extends string ? T[] : never : never;
```

Defined in: common/private-dependent.ts:887

A subset of [MatchTarget](../../../type-aliases/MatchTarget.md) that only includes `string` values.

## Type Parameters

### TargetT

`TargetT` *extends* [`MatchTarget`](../../../type-aliases/MatchTarget.md) = [`MatchTarget`](../../../type-aliases/MatchTarget.md)

An optional [MatchTarget](../../../type-aliases/MatchTarget.md) type in which
   all of the `string` values will be extracted.

   If omitted or set to the base `MatchTarget`,
   all of the base match targets with `string`
   values will be returned.

## See

[BufferTarget](BufferTarget.md)
