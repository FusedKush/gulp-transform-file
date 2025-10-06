[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Configuration](../README.md) / StreamingOptions

# Type Alias: StreamingOptions\<ContentsT, ChunkBehaviorT\>

```ts
type StreamingOptions<ContentsT, ChunkBehaviorT> = 
  | DefaultOptions<ContentsT>
  | BufferingOptions<ContentsT>
  | LengthOptions<ContentsT>
  | ContentOptions<ContentsT>
  | HandlerOptions<ContentsT> & object;
```

Defined in: common/public-dependent.ts:4540

Options that can be applied to transformation functions capable
of working with SrcOptions.buffer file streams that operate
on the contents of files in *chunks* rather than buffering the entire
contents into memory and operating on the entire file at once.

These options can be applied to any transformation *except* for the following:
- [`prepend()`](../../../interfaces/prepend.md)
- [`append()`](../../../interfaces/append.md)
- [`wrapContents()`](../../../interfaces/wrapContents.md)

## Type declaration

### chunkBehavior?

```ts
optional chunkBehavior: ChunkBehaviorT;
```

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../Types/type-aliases/Contents.md) = [`Contents`](../../Types/type-aliases/Contents.md)

The [Contents](../../Types/type-aliases/Contents.md) type being used to represent the contents
                             of the current `file` from the Gulp stream being transformed.

### ChunkBehaviorT

`ChunkBehaviorT` *extends* 
  \| [`ChunkBehavior`](../namespaces/StreamingOptions/enumerations/ChunkBehavior.md)
  \| `undefined` = 
  \| [`ChunkBehavior`](../namespaces/StreamingOptions/enumerations/ChunkBehavior.md)
  \| `undefined`

The type of the StreamingOptions.chunkBehavior \`chunkBehavior\` option.

## See

 - [BaseOptions](BaseOptions.md)
 - [SearchOptions](SearchOptions.md)
 - [StreamingOptions.BasicOptions](../namespaces/StreamingOptions/interfaces/BasicOptions.md)
 - [StreamingOptions.DefaultOptions](../namespaces/StreamingOptions/interfaces/DefaultOptions.md)
 - [StreamingOptions.BufferingOptions](../namespaces/StreamingOptions/interfaces/BufferingOptions.md)
 - [StreamingOptions.LengthOptions](../namespaces/StreamingOptions/interfaces/LengthOptions.md)
 - [StreamingOptions.ContentOptions](../namespaces/StreamingOptions/interfaces/ContentOptions.md)
 - [StreamingOptions.HandlerOptions](../namespaces/StreamingOptions/interfaces/HandlerOptions.md)
