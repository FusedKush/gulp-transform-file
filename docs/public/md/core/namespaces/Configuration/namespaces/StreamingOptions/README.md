[**gulp-transform-file v0.0.1**](../../../../../README.md)

***

[gulp-transform-file](../../../../../modules.md) / [core](../../../../README.md) / [Configuration](../../README.md) / StreamingOptions

# StreamingOptions

Options that can be applied to transformation functions capable
of working with SrcOptions.buffer file streams that operate
on the contents of files in *chunks* rather than buffering the entire
contents into memory and operating on the entire file at once.

These options can be applied to any transformation *except* for the following:
- [`prepend()`](../../../../interfaces/prepend.md)
- [`append()`](../../../../interfaces/append.md)
- [`wrapContents()`](../../../../interfaces/wrapContents.md)

## Enumerations

- [ChunkBehavior](enumerations/ChunkBehavior.md)

## Interfaces

- [BasicOptions](interfaces/BasicOptions.md)
- [DefaultOptions](interfaces/DefaultOptions.md)
- [BufferingOptions](interfaces/BufferingOptions.md)
- [LengthOptions](interfaces/LengthOptions.md)
- [ContentOptions](interfaces/ContentOptions.md)
- [HandlerOptions](interfaces/HandlerOptions.md)
- [AllOptions](interfaces/AllOptions.md)

## Namespaces

- [ChunkFilterFunction](namespaces/ChunkFilterFunction/README.md)
- [ChunkHandlerFunction](namespaces/ChunkHandlerFunction/README.md)
- [AllOptions](namespaces/AllOptions/README.md)

## Type Aliases

- [ChunkFilterFunction](type-aliases/ChunkFilterFunction.md)
- [ChunkHandlerFunction](type-aliases/ChunkHandlerFunction.md)
