[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [BaseOptions](../../../README.md) / [ContentTypeHandler](../README.md) / SyncResult

# Type Alias: SyncResult

```ts
type SyncResult = 
  | ContentType
  | EmptyFunctionResult;
```

Defined in: common/public-dependent.ts:3336

A union type comprised of the types that can be
returned as the result of a _**synchronous** content type handler function_.

The handler function should return `'string'` to indicate
that a `string` is to be used to represent the contents
of `file` or `'buffer'` to indicate that a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
should be used.

Returning `undefined` or nothing at all indicates that the
default [Contents](../../../../../../Types/type-aliases/Contents.md) type should be used, which is determined
by the file extension of the `file`.

[AsyncResult](AsyncResult.md) is the asynchronous counterpart of this type
whose union with this type forms [Result](Result.md).

## See

 - [AsyncResult](AsyncResult.md)
 - [Result](Result.md)
