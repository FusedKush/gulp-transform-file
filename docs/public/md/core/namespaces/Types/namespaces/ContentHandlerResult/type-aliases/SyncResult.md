[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [ContentHandlerResult](../README.md) / SyncResult

# Type Alias: SyncResult\<ContentsT\>

```ts
type SyncResult<ContentsT> = 
  | ContentsT
  | null
  | EmptyFunctionResult;
```

Defined in: common/public-dependent.ts:184

A union type comprised of the types that can be
returned as the result of a _**synchronous** content handler function_
used to perform a transformation.

For any content handler function with this return type,
the handler should return a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing
the data to use in the associated transformation.

If the handler function returns any of the following values,
the associated transformation will **not** be applied to the
contents of the current file from the Gulp stream being processed:
- An empty `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
- `null`
- An [empty function result](../../../type-aliases/EmptyFunctionResult.md) 

The asynchronous counterpart of this type whose union with this type forms
[ContentHandlerResult](../../../type-aliases/ContentHandlerResult.md) is [AsyncResult](AsyncResult.md).

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../type-aliases/Contents.md) = [`Contents`](../../../type-aliases/Contents.md)

The [Contents](../../../type-aliases/Contents.md) type used to represent the contents
                     of the current file from the Gulp stream being transformed.

## See

[AsyncResult](AsyncResult.md)
