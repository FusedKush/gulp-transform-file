[**gulp-transform-file v0.0.1**](../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../modules.md) / [core](../../../../../../README.md) / [Configuration](../../../../README.md) / [BaseOptions](../../README.md) / OptionOverridesHandler

# OptionOverridesHandler

A handler function responsible for overriding one
or more [transformation options](../../type-aliases/OverriddenOptions.md)
for specific files from the Gulp stream being transformed.

While [most transformation options are supported](../../type-aliases/OverriddenOptions.md),
the following options are *not* supported and cannot be overridden:
- [`contentType`](../../interfaces/BasicOptions.md#contenttype)
- [`contentTypeHandler`](../ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
- [`fileExtensionContentTypes`](../../interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
- [`fileFilter`](../FileFilterFunction/interfaces/MethodInterface.md#filefilter)
- [`optionOverrides`](../../interfaces/BasicOptions.md#optionoverrides)

Functions of this type are primarily intended to be passed to the
[`optionOverrides`](../../interfaces/BasicOptions.md#optionoverrides) option.

## Return Types

Union types containing the values permitted
to be returned by an [OptionOverridesHandler](../../type-aliases/OptionOverridesHandler.md) function.

- [SyncResult](type-aliases/SyncResult.md)
- [AsyncResult](type-aliases/AsyncResult.md)
- [Result](type-aliases/Result.md)

## Interfaces

- [MethodInterface](interfaces/MethodInterface.md)
