[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [StreamingOptions](../README.md) / BasicOptions

# Interface: BasicOptions\<ContentsT, ChunkBehaviorT\>

Defined in: common/public-dependent.ts:5106

Basic streaming options that can be applied to any transformation
function capable of working with SrcOptions.buffer file streams
that operate on the contents of files in *chunks*, regardless of
its [`chunkBehavior`](#chunkbehavior).

## See

 - [BufferingOptions](BufferingOptions.md)
 - [LengthOptions](LengthOptions.md)
 - [ContentOptions](ContentOptions.md)
 - [HandlerOptions](HandlerOptions.md)

## Extends

- [`MethodInterface`](../namespaces/ChunkFilterFunction/interfaces/MethodInterface.md)\<`ContentsT`\>

## Extended by

- [`DefaultOptions`](DefaultOptions.md)
- [`BufferingOptions`](BufferingOptions.md)
- [`LengthOptions`](LengthOptions.md)
- [`ContentOptions`](ContentOptions.md)
- [`HandlerOptions`](HandlerOptions.md)
- [`AllOptions`](AllOptions.md)

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../../Types/type-aliases/Contents.md) = [`Contents`](../../../../Types/type-aliases/Contents.md)

The [Contents](../../../../Types/type-aliases/Contents.md) type being used to represent the contents
                         of the current `file` from the Gulp stream being transformed.

### ChunkBehaviorT

`ChunkBehaviorT` *extends* [`ChunkBehavior`](../enumerations/ChunkBehavior.md) \| `undefined` = [`ChunkBehavior`](../enumerations/ChunkBehavior.md) \| `undefined`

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

[`MethodInterface`](../namespaces/ChunkFilterFunction/interfaces/MethodInterface.md).[`chunkFilter`](../namespaces/ChunkFilterFunction/interfaces/MethodInterface.md#chunkfilter)

## Properties

### chunkBehavior?

```ts
optional chunkBehavior: ChunkBehaviorT extends ChunkBehavior ? ChunkBehaviorT<ChunkBehaviorT> : DEFAULT;
```

Defined in: common/public-dependent.ts:5117

Indicates how to produce the chunks of data
to be transformed when working with SrcOptions.buffer file streams.

#### Default

```ts
ChunkBehavior.DEFAULT
```
