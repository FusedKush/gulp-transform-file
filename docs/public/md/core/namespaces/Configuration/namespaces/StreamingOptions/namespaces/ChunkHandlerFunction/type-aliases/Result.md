[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [StreamingOptions](../../../README.md) / [ChunkHandlerFunction](../README.md) / Result

# Type Alias: Result

```ts
type Result = SyncResult | AsyncResult;
```

Defined in: common/public-dependent.ts:5005

A union type comprised of the types that may be
returned from a [ChunkHandlerFunction](../../../type-aliases/ChunkHandlerFunction.md) function.

The handler function may return one of several types of values
to determine how the chunk being tranformed
should be produced:

- A `boolean` where `true` indicates that the entire `chunk` should
  be transformed as-is, while `false` indicates that the entire `chunk`
  should be *skipped* and immediately passed along through the
  rest of the stream.

- A `number` representing the number of **bytes** of the current `chunk`
  to be *transformed*. The remainder of the raw chunk will be *skipped* and
  and immediately passed along through the rest of the stream following
  the transformed chunk.

  If a negative `number` is provided, the absolute value of the
  number will be interpreted as the number of **bytes** of the
  current `chunk` starting from the *end* to be transformed.
  The contents of the raw chunk up to the transformed bytes
  will be *skipped* and passed along through the rest of the stream
  before the transformed chunk.

- A [ResultDetails](../interfaces/ResultDetails.md) object specifying
  how the chunk to be transformed should be produced. Any of the 
  bytes in the raw chunk that were not specified to be transformed
  will be *skipped* and passed along through the rest of the stream,
  maintaining the order from the stream with the transformed chunk.

Returning `undefined` or nothing at all has the same
effect as returning `true`.

The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
asynchronous work, in which case, the handler function will
automatically be `await`ed.

For only the synchronous or asynchronous return types,
see [SyncResult](SyncResult.md) and [AsyncResult](AsyncResult.md).

## See

 - [ResultDetails](../interfaces/ResultDetails.md)
 - [SyncResult](SyncResult.md)
 - [AsyncResult](AsyncResult.md)
