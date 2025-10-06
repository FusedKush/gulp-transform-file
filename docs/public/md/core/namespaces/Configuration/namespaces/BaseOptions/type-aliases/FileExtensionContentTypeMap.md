[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [BaseOptions](../README.md) / FileExtensionContentTypeMap

# Type Alias: FileExtensionContentTypeMap

```ts
type FileExtensionContentTypeMap = Partial<Record<FileExtensionOption, ContentType>>;
```

Defined in: common/public-dependent.ts:3784

An object type containing a mapping of [file extensions](FileExtension.md)
to the corresponding [ContentType](../../../../Types/type-aliases/ContentType.md) indicating whether to use a `string`
or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents of files with the given file extension.

Files without a file extension are represented using an [empty string](NoFileExtension.md).

For the list of default file extension content type mappings,
see [DEFAULT_FILE_EXTENSION_CONTENT_TYPE\_MAP](../variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md).

## See

[DEFAULT_FILE_EXTENSION_CONTENT_TYPE\_MAP](../variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md)
