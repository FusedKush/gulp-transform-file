[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [MatchTarget](../README.md) / BufferTarget

# Type Alias: BufferTarget\<TargetT\>

```ts
type BufferTarget<TargetT> = 
  | Extract<TargetT, MatchTarget<ContentsBuffer>>
  | TargetT extends DirectTargetList<infer T> ? T extends ContentsBuffer ? T[] : never : never;
```

Defined in: common/private-dependent.ts:906

A subset of [MatchTarget](../../../type-aliases/MatchTarget.md) that only includes [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) values.

## Type Parameters

### TargetT

`TargetT` *extends* [`MatchTarget`](../../../type-aliases/MatchTarget.md) = [`MatchTarget`](../../../type-aliases/MatchTarget.md)

An optional [MatchTarget](../../../type-aliases/MatchTarget.md) type in which
   all of the [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) values will be extracted.

   If omitted or set to the base `MatchTarget`,
   all of the base match targets with `Buffer`
   values will be returned.

## See

[StringTarget](StringTarget.md)
