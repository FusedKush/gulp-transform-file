[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [StreamingOptions](../README.md) / HandlerOptions

# Interface: HandlerOptions\<ContentsT\>

Defined in: common/public-dependent.ts:5312

Streaming options that can be applied to transformation
functions capable of working with SrcOptions.buffer file streams
that operate on the contents of files in *chunks*, specifically
when their [`chunkBehavior`](BasicOptions.md#chunkbehavior) is set to
[`CONSTRAIN\_BY\_HANDLER`](../enumerations/ChunkBehavior.md#use_handler).

## See

 - [BasicOptions](BasicOptions.md)
 - [BufferingOptions](BufferingOptions.md)
 - [LengthOptions](LengthOptions.md)
 - [ContentOptions](ContentOptions.md)

## Extends

- [`BasicOptions`](BasicOptions.md)\<`ContentsT`, [`USE_HANDLER`](../enumerations/ChunkBehavior.md#use_handler)\>.[`Required`](https://www.typescriptlang.org/docs/handbook/utility-types.html#requiredtype)\<[`MethodInterface`](../namespaces/ChunkHandlerFunction/interfaces/MethodInterface.md)\<`ContentsT`\>\>

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../../Types/type-aliases/Contents.md) = [`Contents`](../../../../Types/type-aliases/Contents.md)

The [Contents](../../../../Types/type-aliases/Contents.md) type being used to represent the contents
                         of the current `file` from the Gulp stream being transformed.

## Methods

### chunkHandler()

```ts
chunkHandler(chunk, details): Result;
```

Defined in: common/public-dependent.ts:5067

A handler function responsible for producing the chunks of data
to be transformed when working in SrcOptions.buffer \*Streaming Mode\*.

The handler function will only be invoked when working
in SrcOptions.buffer \*Streaming Mode\* and will be
called for each raw chunk received from the Gulp stream being processed.

For a filter function used to filter out chunks from the Gulp stream
from being transformed, see the [`chunkFilter`](../namespaces/ChunkFilterFunction/interfaces/MethodInterface.md#chunkfilter) option.

#### Parameters

##### chunk

`ContentsT`

The contents of the raw chunk received from the stream
currently being processed as a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer).

The type of the `contents` is determined by the
InjectionOptions.contentType \`contentType\` option and (if set to `'auto'`), the
[`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
and [`fileExtensionContentTypes`](../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
options.

##### details

[`ChunkDetails`](../../../../Types/classes/ChunkDetails.md)

[Details](../../../../Types/classes/ChunkDetails.md) about the `chunk` being processed.

#### Returns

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

#### See

[`chunkFilter`](../namespaces/ChunkFilterFunction/interfaces/MethodInterface.md#chunkfilter)

#### Inherited from

```ts
Required.chunkHandler
```

***

### chunkFilter()?

```ts
optional chunkFilter(chunk, details): FilterResult;
```

Defined in: common/public-dependent.ts:4709

A function responsible for filtering out chunks
of the contents of one or more files passing through
the Gulp stream and conditionally applying transformations.

The filter function will only be invoked when working
in SrcOptions.buffer \*Streaming Mode\*.

Note that filtering out a chunk will cause it to be passed
along through the stream *unmodified*, and it does **not**
completely discard the chunk or cause it to be missing from
the output file.

For a handler function used to determine how to process incoming
chunks from the Gulp stream, see the
[`chunkHandler`](../namespaces/ChunkHandlerFunction/interfaces/MethodInterface.md#chunkhandler) option.

#### Parameters

##### chunk

`ContentsT`

The contents of the chunk being evaluated
as a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer).

The type of the `contents` is determined by the
InjectionOptions.contentType \`contentType\` option and (if set to `'auto'`), the
[`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
and [`fileExtensionContentTypes`](../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
options.

##### details

[`ChunkDetails`](../../../../Types/classes/ChunkDetails.md)

[Details](../../../../Types/classes/ChunkDetails.md) about the chunk being evaluated.

#### Returns

[`FilterResult`](../../../../Types/type-aliases/FilterResult.md)

The filter function should return `true` to indicate
                     that `chunk` should be transformed or return `false`
                     to indicate that it should not.

                     Returning `undefined` or nothing at all has the same
                     effect as returning `true`.

                     The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
                     asynchronous work, in which case, the filter function will
                     automatically be `await`ed.

#### See

[`chunkHandler`](../namespaces/ChunkHandlerFunction/interfaces/MethodInterface.md#chunkhandler)

#### Inherited from

[`BasicOptions`](BasicOptions.md).[`chunkFilter`](BasicOptions.md#chunkfilter)

## Properties

### chunkBehavior

```ts
chunkBehavior: USE_HANDLER;
```

Defined in: common/public-dependent.ts:5317

Indicates how to produce the chunks of data
to be transformed when working with SrcOptions.buffer file streams.

#### Default

```ts
ChunkBehavior.DEFAULT
```

#### Overrides

[`BasicOptions`](BasicOptions.md).[`chunkBehavior`](BasicOptions.md#chunkbehavior)
