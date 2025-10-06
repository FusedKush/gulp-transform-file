[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [StreamingOptions](../README.md) / ContentOptions

# Interface: ContentOptions\<ContentsT\>

Defined in: common/public-dependent.ts:5219

Streaming options that can be applied to transformation
functions capable of working with SrcOptions.buffer file streams
that operate on the contents of files in *chunks*, specifically
when their [`chunkBehavior`](BasicOptions.md#chunkbehavior) is set to
[`CONSTRAIN\_BY\_CONTENTS`](../enumerations/ChunkBehavior.md#require_contents).

## See

 - [BasicOptions](BasicOptions.md)
 - [BufferingOptions](BufferingOptions.md)
 - [LengthOptions](LengthOptions.md)
 - [HandlerOptions](HandlerOptions.md)

## Extends

- [`BasicOptions`](BasicOptions.md)\<`ContentsT`, [`REQUIRE_CONTENTS`](../enumerations/ChunkBehavior.md#require_contents)\>

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../../Types/type-aliases/Contents.md) = [`Contents`](../../../../Types/type-aliases/Contents.md)

The [Contents](../../../../Types/type-aliases/Contents.md) type being used to represent the contents
                         of the current `file` from the Gulp stream being transformed.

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

[`BasicOptions`](BasicOptions.md).[`chunkFilter`](BasicOptions.md#chunkfilter)

## Properties

### chunkBehavior

```ts
chunkBehavior: REQUIRE_CONTENTS;
```

Defined in: common/public-dependent.ts:5223

Indicates how to produce the chunks of data
to be transformed when working with SrcOptions.buffer file streams.

#### Default

```ts
ChunkBehavior.DEFAULT
```

#### Overrides

[`BasicOptions`](BasicOptions.md).[`chunkBehavior`](BasicOptions.md#chunkbehavior)

***

### chunkStart?

```ts
optional chunkStart: MatchTarget<ContentsT>;
```

Defined in: common/public-dependent.ts:5240

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to the beginning of each chunk to be processed.

Can be combined with [`chunkEnd`](#chunkend)
and/or [`requiredChunkContents`](#requiredchunkcontents).

Whether or not the very first chunk to be processed
can have *any* beginning sequence of characters or bytes is
determined by the [`anyFirstChunkStart`](#anyfirstchunkstart) option.

#### See

 - [`anyFirstChunkStart`](#anyfirstchunkstart)
 - [`chunkEnd`](#chunkend)
 - [`requiredChunkContents`](#requiredchunkcontents).

***

### anyFirstChunkStart?

```ts
optional anyFirstChunkStart: boolean;
```

Defined in: common/public-dependent.ts:5251

Indicates if the very first chunk to processed can have
a sequence of characters or bytes other than those specified by
[`chunkStart`](#chunkstart).

#### Default

```ts
false
```

#### See

 - [`chunkStart`](#chunkstart)
 - [`anyLastChunkEnd`](#anylastchunkend)

***

### allowOnlyChunkStart?

```ts
optional allowOnlyChunkStart: boolean;
```

Defined in: common/public-dependent.ts:5252

***

### chunkEnd?

```ts
optional chunkEnd: MatchTarget<ContentsT>;
```

Defined in: common/public-dependent.ts:5269

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to the end of each chunk to be processed.

Can be combined with [`chunkStart`](#chunkstart)
and/or [`requiredChunkContents`](#requiredchunkcontents).

Whether or not the very last chunk to be processed
can have *any* ending sequence of bytes is
determined by the [`anyLastChunkEnd`](#anylastchunkend) option.

#### See

 - [`anyLastChunkEnd`](#anylastchunkend)
 - [`chunkStart`](#chunkstart)
 - [`requiredChunkContents`](#requiredchunkcontents)

***

### anyLastChunkEnd?

```ts
optional anyLastChunkEnd: boolean;
```

Defined in: common/public-dependent.ts:5280

Indicates if the very last chunk to processed can have
a sequence of characters or bytes other than those specified by
[`chunkEnd`](#chunkend).

#### Default

```ts
false
```

#### See

 - [`chunkEnd`](#chunkend)
 - [`anyFirstChunkStart`](#anyfirstchunkstart)

***

### allowOnlyChunkEnd?

```ts
optional allowOnlyChunkEnd: boolean;
```

Defined in: common/public-dependent.ts:5281

***

### requiredChunkContents?

```ts
optional requiredChunkContents: MatchTarget<ContentsT>;
```

Defined in: common/public-dependent.ts:5293

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to a required segment within each chunk to be processed.

Can be combined with [`chunkStart`](#chunkstart)
and/or [`chunkEnd`](#chunkend).

#### See

 - [`chunkStart`](#chunkstart)
 - [`chunkEnd`](#chunkend)
