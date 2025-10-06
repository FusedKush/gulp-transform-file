[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [BaseOptions](../../../README.md) / [ContentTypeHandler](../README.md) / Result

# Type Alias: Result

```ts
type Result = SyncResult | AsyncResult;
```

Defined in: common/public-dependent.ts:3402

A union type comprised of the types that can be
returned as the result of an _content type handler function_.

The handler function should return `'string'` to indicate
that a `string` is to be used to represent the contents
of `file` or `'buffer'` to indicate that a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
should be used.

Returning `undefined` or nothing at all indicates that the
default [Contents](../../../../../../Types/type-aliases/Contents.md) should be used, which is determined
by the file extension of the `file`.

The handler function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
asynchronous work, in which case, the handler function will
automatically be `await`ed.

The synchronous and asynchronous-specific subsets of this type
are [SyncResult](SyncResult.md) and [AsyncResult](AsyncResult.md), respectively.

## See

 - [SyncResult](SyncResult.md)
 - [AsyncResult](AsyncResult.md)
