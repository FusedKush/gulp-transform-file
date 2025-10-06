[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [StreamingOptions](../README.md) / AllOptions

# Interface: AllOptions

Defined in: common/public-dependent.ts:5333

An interface containing all of the possible
[StreamingOptions](../../../type-aliases/StreamingOptions.md), regardless of the specified
[`chunkBehavior`](BasicOptions.md#chunkbehavior).

## See

 - [BasicOptions](BasicOptions.md)
 - [BufferingOptions](BufferingOptions.md)
 - [LengthOptions](LengthOptions.md)
 - [ContentOptions](ContentOptions.md)
 - [HandlerOptions](HandlerOptions.md)
 - [AllTransformationOptions](../../../interfaces/AllTransformationOptions.md)

## Extends

- [`BasicOptions`](BasicOptions.md).[`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)\<[`DefaultOptions`](DefaultOptions.md), keyof [`BasicOptions`](BasicOptions.md)\>.[`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)\<[`BufferingOptions`](BufferingOptions.md), keyof [`BasicOptions`](BasicOptions.md)\>.[`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)\<[`LengthOptions`](LengthOptions.md), keyof [`BasicOptions`](BasicOptions.md)\>.[`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)\<[`ContentOptions`](ContentOptions.md), keyof [`BasicOptions`](BasicOptions.md)\>.[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)\<[`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)\<[`HandlerOptions`](HandlerOptions.md), keyof [`BasicOptions`](BasicOptions.md) \| `"chunkHandler"`\>\>.[`MethodInterface`](../namespaces/ChunkHandlerFunction/interfaces/MethodInterface.md)

## Extended by

- [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)

## Methods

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

[`Contents`](../../../../Types/type-aliases/Contents.md)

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

***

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
from being transformed, see the [`chunkFilter`](../namespaces/ChunkFilterFunction/interfaces/MethodInterface.md#chunkfilter) option.

#### Parameters

##### chunk

[`Contents`](../../../../Types/type-aliases/Contents.md)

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

[`MethodInterface`](../namespaces/ChunkHandlerFunction/interfaces/MethodInterface.md).[`chunkHandler`](../namespaces/ChunkHandlerFunction/interfaces/MethodInterface.md#chunkhandler)

## Properties

### chunkBehavior?

```ts
optional chunkBehavior: ChunkBehavior;
```

Defined in: common/public-dependent.ts:5117

Indicates how to produce the chunks of data
to be transformed when working with SrcOptions.buffer file streams.

#### Default

```ts
ChunkBehavior.DEFAULT
```

#### Inherited from

[`BasicOptions`](BasicOptions.md).[`chunkBehavior`](BasicOptions.md#chunkbehavior)

***

### maxChunkBufferSize?

```ts
optional maxChunkBufferSize: number;
```

Defined in: common/public-dependent.ts:5153

Limits the total size of the buffered chunks to the 
specified **number of bytes**.

If omitted, chunks received from the stream will be
buffered until the entire contents of the file
have been buffered.

#### Inherited from

[`BufferingOptions`](BufferingOptions.md).[`maxChunkBufferSize`](BufferingOptions.md#maxchunkbuffersize)

***

### minChunkLength?

```ts
optional minChunkLength: number;
```

Defined in: common/public-dependent.ts:5188

The *minimum* length of each chunk to be processed.

If combined with [`maxChunkLength`](LengthOptions.md#maxchunklength),
the processed chunk will be of a length between `minChunklength` and `maxChunkLength`.
However, if only `minChunkLength` is used, the processed chunks
will be permitted to be of any length greater than or equal to `minChunkLength`.

#### See

[`maxChunkLength`](LengthOptions.md#maxchunklength)

#### Inherited from

[`LengthOptions`](LengthOptions.md).[`minChunkLength`](LengthOptions.md#minchunklength)

***

### maxChunkLength?

```ts
optional maxChunkLength: number;
```

Defined in: common/public-dependent.ts:5200

The *maximum* length of each chunk to be processed.

If combined with [`minChunkLength`](LengthOptions.md#minchunklength),
the processed chunk will be of a length between `minChunklength` and `maxChunkLength`.
However, if only `maxChunkLength` is used, the processed chunks
will be permitted to be of any length less than or equal to `maxChunkLength`.

#### See

[`minChunkLength`](LengthOptions.md#minchunklength)

#### Inherited from

```ts
Omit.maxChunkLength
```

***

### chunkStart?

```ts
optional chunkStart: MatchTarget<Contents>;
```

Defined in: common/public-dependent.ts:5240

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to the beginning of each chunk to be processed.

Can be combined with [`chunkEnd`](ContentOptions.md#chunkend)
and/or [`requiredChunkContents`](ContentOptions.md#requiredchunkcontents).

Whether or not the very first chunk to be processed
can have *any* beginning sequence of characters or bytes is
determined by the [`anyFirstChunkStart`](ContentOptions.md#anyfirstchunkstart) option.

#### See

 - [`anyFirstChunkStart`](ContentOptions.md#anyfirstchunkstart)
 - [`chunkEnd`](ContentOptions.md#chunkend)
 - [`requiredChunkContents`](ContentOptions.md#requiredchunkcontents).

#### Inherited from

```ts
Omit.chunkStart
```

***

### anyFirstChunkStart?

```ts
optional anyFirstChunkStart: boolean;
```

Defined in: common/public-dependent.ts:5251

Indicates if the very first chunk to processed can have
a sequence of characters or bytes other than those specified by
[`chunkStart`](ContentOptions.md#chunkstart).

#### Default

```ts
false
```

#### See

 - [`chunkStart`](ContentOptions.md#chunkstart)
 - [`anyLastChunkEnd`](ContentOptions.md#anylastchunkend)

#### Inherited from

```ts
Omit.anyFirstChunkStart
```

***

### allowOnlyChunkStart?

```ts
optional allowOnlyChunkStart: boolean;
```

Defined in: common/public-dependent.ts:5252

#### Inherited from

```ts
Omit.allowOnlyChunkStart
```

***

### chunkEnd?

```ts
optional chunkEnd: MatchTarget<Contents>;
```

Defined in: common/public-dependent.ts:5269

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to the end of each chunk to be processed.

Can be combined with [`chunkStart`](ContentOptions.md#chunkstart)
and/or [`requiredChunkContents`](ContentOptions.md#requiredchunkcontents).

Whether or not the very last chunk to be processed
can have *any* ending sequence of bytes is
determined by the [`anyLastChunkEnd`](ContentOptions.md#anylastchunkend) option.

#### See

 - [`anyLastChunkEnd`](ContentOptions.md#anylastchunkend)
 - [`chunkStart`](ContentOptions.md#chunkstart)
 - [`requiredChunkContents`](ContentOptions.md#requiredchunkcontents)

#### Inherited from

```ts
Omit.chunkEnd
```

***

### anyLastChunkEnd?

```ts
optional anyLastChunkEnd: boolean;
```

Defined in: common/public-dependent.ts:5280

Indicates if the very last chunk to processed can have
a sequence of characters or bytes other than those specified by
[`chunkEnd`](ContentOptions.md#chunkend).

#### Default

```ts
false
```

#### See

 - [`chunkEnd`](ContentOptions.md#chunkend)
 - [`anyFirstChunkStart`](ContentOptions.md#anyfirstchunkstart)

#### Inherited from

```ts
Omit.anyLastChunkEnd
```

***

### allowOnlyChunkEnd?

```ts
optional allowOnlyChunkEnd: boolean;
```

Defined in: common/public-dependent.ts:5281

#### Inherited from

```ts
Omit.allowOnlyChunkEnd
```

***

### requiredChunkContents?

```ts
optional requiredChunkContents: MatchTarget<Contents>;
```

Defined in: common/public-dependent.ts:5293

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to a required segment within each chunk to be processed.

Can be combined with [`chunkStart`](ContentOptions.md#chunkstart)
and/or [`chunkEnd`](ContentOptions.md#chunkend).

#### See

 - [`chunkStart`](ContentOptions.md#chunkstart)
 - [`chunkEnd`](ContentOptions.md#chunkend)

#### Inherited from

```ts
Omit.requiredChunkContents
```
