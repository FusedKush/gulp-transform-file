[**gulp-transform-file v0.0.1**](../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../modules.md) / [core](../../../../../../README.md) / [Configuration](../../../../README.md) / [BaseOptions](../../README.md) / FileFilterFunction

# FileFilterFunction

A function responsible for filtering out files passing
through a Gulp stream and conditionally apply transformations.

> [!IMPORTANT]
> Filtering out a file will cause it to be passed
> along through the stream *unmodified*, and it does **not**
> completely discard the file or cause it to be missing from the output.

Functions of this type are primarily intended to be passed to the
[`fileFilter`](interfaces/MethodInterface.md#filefilter) option.

## Interfaces

- [MethodInterface](interfaces/MethodInterface.md)
