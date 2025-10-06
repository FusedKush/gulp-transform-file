[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / ContentHandlerResult

# Type Alias: ContentHandlerResult\<ContentsT\>

```ts
type ContentHandlerResult<ContentsT> = 
  | SyncResult<ContentsT>
| AsyncResult<ContentsT>;
```

Defined in: common/public-dependent.ts:155

A union type comprised of the types that can be
returned as the result of a *content handler function*
used to perform a transformation.

For any content handler function with this return type,
the handler should return a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing
the data to use in the associated transformation.

If the handler function returns any of the following values,
the associated transformation will **not** be applied to the
contents of the current file from the Gulp stream being processed:
- An empty `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
- `null`
- An [empty function result](EmptyFunctionResult.md) 

This can be useful for conditionally applying transformations and
filtering out specific files from being modified. However, you can
also use the [`fileFilter`](../../Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter) option
to achieve the same effect.

The handler function can also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
asynchronous work, in which case, the handler function will
automatically be `await`ed.

For only the synchronous or asynchronous return types,
see [ContentHandlerResult.SyncResult](../namespaces/ContentHandlerResult/type-aliases/SyncResult.md) and
[ContentHandlerResult.AsyncResult](../namespaces/ContentHandlerResult/type-aliases/AsyncResult.md).

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](Contents.md) = [`Contents`](Contents.md)

## See

 - [ContentHandlerResult.SyncResult](../namespaces/ContentHandlerResult/type-aliases/SyncResult.md)
 - [ContentHandlerResult.AsyncResult](../namespaces/ContentHandlerResult/type-aliases/AsyncResult.md)
