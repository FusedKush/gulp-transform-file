[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [ContentHandlerResult](../README.md) / AsyncResult

# Type Alias: AsyncResult\<ContentsT\>

```ts
type AsyncResult<ContentsT> = Promise<SyncResult<ContentsT>>;
```

Defined in: common/public-dependent.ts:213

A union type comprised of the types that can be
returned as the result of an _**asynchronous** content handler function_
used to perform a transformation.

For any content handler function with this return type,
the handler function should return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) that resolves to
a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing the data to use
in the associated transformation. All such handler functions
will automatically be `await`ed when called.

If the handler function returns a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) that resolves
to any of the following values, the associated transformation
will **not** be applied to the contents of the current file
from the Gulp stream being processed:
- An empty `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
- `null`
- An [empty function result](../../../type-aliases/EmptyFunctionResult.md)

The synchronous counterpart of this type whose union with this type forms
[ContentHandlerResult](../../../type-aliases/ContentHandlerResult.md) is [SyncResult](SyncResult.md).

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../type-aliases/Contents.md) = [`Contents`](../../../type-aliases/Contents.md)

The [Contents](../../../type-aliases/Contents.md) type used to represent the contents
                     of the current file from the Gulp stream being transformed.

## See

AsyncResult
