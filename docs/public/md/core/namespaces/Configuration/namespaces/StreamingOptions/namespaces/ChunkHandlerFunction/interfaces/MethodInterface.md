[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [StreamingOptions](../../../README.md) / [ChunkHandlerFunction](../README.md) / MethodInterface

# Interface: MethodInterface\<ContentsT\>

Defined in: common/public-dependent.ts:5019

An interface containing an optional [ChunkHandlerFunction](../../../type-aliases/ChunkHandlerFunction.md).

Interfaces of this type are used to ensure that TypeScript
displays the proper signature for the method.

## Extended by

- [`AllOptions`](../../../interfaces/AllOptions.md)

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../../../../Types/type-aliases/Contents.md) = [`Contents`](../../../../../../Types/type-aliases/Contents.md)

The [Contents](../../../../../../Types/type-aliases/Contents.md) type being used to represent the contents
                     of the current file from the Gulp stream being transformed.

## Methods

### chunkHandler()?

```ts
optional chunkHandler(chunk, details): Result;
```

Defined in: common/public-dependent.ts:5067

A handler function responsible for producing the chunks of data
to be transformed when working in SrcOptions.buffer \*Streaming Mode\*.

The handler function will only be invoked when working
in SrcOptions.buffer \*Streaming Mode\* and will be
called for each raw chunk received from the Gulp stream being processed.

For a filter function used to filter out chunks from the Gulp stream
from being transformed, see the [`chunkFilter`](../../ChunkFilterFunction/interfaces/MethodInterface.md#chunkfilter) option.

#### Parameters

##### chunk

`ContentsT`

The contents of the raw chunk received from the stream
currently being processed as a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer).

The type of the `contents` is determined by the
InjectionOptions.contentType \`contentType\` option and (if set to `'auto'`), the
[`contentTypeHandler`](../../../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
and [`fileExtensionContentTypes`](../../../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
options.

##### details

[`ChunkDetails`](../../../../../../Types/classes/ChunkDetails.md)

[Details](../../../../../../Types/classes/ChunkDetails.md) about the `chunk` being processed.

#### Returns

[`Result`](../type-aliases/Result.md)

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

             - A [ResultDetails](ResultDetails.md) object specifying
               how the chunk to be transformed should be produced. Any of the 
               bytes in the raw chunk that were not specified to be transformed
               will be *skipped* and passed along through the rest of the stream,
               maintaining the order from the stream with the transformed chunk.

             Returning `undefined` or nothing at all has the same
             effect as returning `true`.

             The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
             asynchronous work, in which case, the handler function will
             automatically be `await`ed.

#### See

[`chunkFilter`](../../ChunkFilterFunction/interfaces/MethodInterface.md#chunkfilter)
