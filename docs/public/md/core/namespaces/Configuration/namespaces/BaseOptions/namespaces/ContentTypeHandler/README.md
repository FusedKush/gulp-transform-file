[**gulp-transform-file v0.0.1**](../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../modules.md) / [core](../../../../../../README.md) / [Configuration](../../../../README.md) / [BaseOptions](../../README.md) / ContentTypeHandler

# ContentTypeHandler

A handler function responsible for determining whether to use
a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents
of each file from a Gulp stream being transformed.

If you only need to map [File Extensions](https://gulpjs.com/docs/en/api/vinyl)
to specific [Content Types](../../../../../Types/type-aliases/ContentType.md),
see [FileExtensionContentTypeMap](../../type-aliases/FileExtensionContentTypeMap.md)s instead.

Functions of this type are primarily intended to be passed to the
[`contentTypeHandler`](interfaces/MethodInterface.md#contenttypehandler) option.

## Return Types

Union types containing the values permitted
to be returned by a [ContentTypeHandler](../../type-aliases/ContentTypeHandler.md) function.

- [SyncResult](type-aliases/SyncResult.md)
- [AsyncResult](type-aliases/AsyncResult.md)
- [Result](type-aliases/Result.md)

## Interfaces

- [MethodInterface](interfaces/MethodInterface.md)
