[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [StreamingOptions](../README.md) / ChunkHandlerFunction

# Type Alias: ChunkHandlerFunction()\<ContentsT\>

```ts
type ChunkHandlerFunction<ContentsT> = (chunk, details) => Result;
```

Defined in: common/public-dependent.ts:4780

A handler function responsible for producing the chunks of data
to be transformed when working in SrcOptions.buffer \*Streaming Mode\*.

The handler function will only be invoked when working
in SrcOptions.buffer \*Streaming Mode\* and will be
called for each raw chunk received from the Gulp stream being processed.

For a filter function used to filter out chunks from the Gulp stream
from being transformed, see [ChunkFilterFunction](ChunkFilterFunction.md).

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../../Types/type-aliases/Contents.md) = [`Contents`](../../../../Types/type-aliases/Contents.md)

The [Contents](../../../../Types/type-aliases/Contents.md) type being used to represent the contents
                     of the current file from the Gulp stream being transformed.

## Parameters

### chunk

`ContentsT`

### details

[`ChunkDetails`](../../../../Types/classes/ChunkDetails.md)

## Returns

[`Result`](../namespaces/ChunkHandlerFunction/type-aliases/Result.md)

The handler function can return one of several types of values
                     to determine how the chunk being tranformed should be produced:
                     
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

                     - A [ResultDetails](../namespaces/ChunkHandlerFunction/interfaces/ResultDetails.md) object specifying
                       how the chunk to be transformed should be produced. Any of the 
                       bytes in the raw chunk that were not specified to be transformed
                       will be *skipped* and passed along through the rest of the stream,
                       maintaining the order from the stream with the transformed chunk.

                     Returning `undefined` or nothing at all has the same
                     effect as returning `true`.

                     The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
                     asynchronous work, in which case, the handler function will
                     automatically be `await`ed.

## See

[ChunkFilterFunction](ChunkFilterFunction.md)
