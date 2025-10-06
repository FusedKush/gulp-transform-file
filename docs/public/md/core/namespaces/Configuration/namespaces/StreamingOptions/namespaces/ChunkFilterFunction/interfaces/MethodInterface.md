[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [StreamingOptions](../../../README.md) / [ChunkFilterFunction](../README.md) / MethodInterface

# Interface: MethodInterface\<ContentsT\>

Defined in: common/public-dependent.ts:4677

An interface containing an optional [ChunkFilterFunction](../../../type-aliases/ChunkFilterFunction.md).

Interfaces of this type are used to ensure that TypeScript
displays the proper signature for the method.

## Extended by

- [`BasicOptions`](../../../interfaces/BasicOptions.md)

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../../../../Types/type-aliases/Contents.md) = [`Contents`](../../../../../../Types/type-aliases/Contents.md)

The [Contents](../../../../../../Types/type-aliases/Contents.md) type being used to represent the contents
                     of the current file from the Gulp stream being transformed.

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
[`chunkHandler`](../../ChunkHandlerFunction/interfaces/MethodInterface.md#chunkhandler) option.

#### Parameters

##### chunk

`ContentsT`

The contents of the chunk being evaluated
as a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer).

The type of the `contents` is determined by the
InjectionOptions.contentType \`contentType\` option and (if set to `'auto'`), the
[`contentTypeHandler`](../../../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
and [`fileExtensionContentTypes`](../../../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
options.

##### details

[`ChunkDetails`](../../../../../../Types/classes/ChunkDetails.md)

[Details](../../../../../../Types/classes/ChunkDetails.md) about the chunk being evaluated.

#### Returns

[`FilterResult`](../../../../../../Types/type-aliases/FilterResult.md)

The filter function should return `true` to indicate
                     that `chunk` should be transformed or return `false`
                     to indicate that it should not.

                     Returning `undefined` or nothing at all has the same
                     effect as returning `true`.

                     The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
                     asynchronous work, in which case, the filter function will
                     automatically be `await`ed.

#### See

[`chunkHandler`](../../ChunkHandlerFunction/interfaces/MethodInterface.md#chunkhandler)
