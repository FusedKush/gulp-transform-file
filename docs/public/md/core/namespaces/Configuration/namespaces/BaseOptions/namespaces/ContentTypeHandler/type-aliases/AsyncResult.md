[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [BaseOptions](../../../README.md) / [ContentTypeHandler](../README.md) / AsyncResult

# Type Alias: AsyncResult

```ts
type AsyncResult = Promise<SyncResult>;
```

Defined in: common/public-dependent.ts:3375

A union type comprised of the types that can be
returned as the result of an _**asynchronous** content type handler function_.

The handler function should return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) that resolves to
a `'string'` to indicate that a `string` is to be used to represent
the contents of `file` or `'buffer'` to indicate that a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
should be used.

Returning a promise that resolves to `undefined` or nothing at all
indicates that the default [Contents](../../../../../../Types/type-aliases/Contents.md) type should be used, which is determined
by the file extension of the `file`.

[SyncResult](SyncResult.md) is the synchronous counterpart of this type
whose union with this type forms [Result](Result.md).

## See

 - [SyncResult](SyncResult.md)
 - [Result](Result.md)
