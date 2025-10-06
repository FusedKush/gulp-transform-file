[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [BaseOptions](../README.md) / AutomaticContentTypeOptions

# Interface: AutomaticContentTypeOptions\<OptionsT\>

Defined in: common/public-dependent.ts:4072

Basic options that can be applied to all types of File Transformations
specifically when the [`contentType`](BasicOptions.md#contenttype) option
is set to `'auto'`.

## Template

The type of the [`contentType`](#contenttype) property.

## See

 - [BasicOptions](BasicOptions.md)
 - [BufferContentOptions](BufferContentOptions.md)
 - [StringContentOptions](StringContentOptions.md)

## Extends

- [`BasicOptions`](BasicOptions.md)\<`OptionsT`\>.[`MethodInterface`](../namespaces/ContentTypeHandler/interfaces/MethodInterface.md)

## Extended by

- [`AutomaticContentTypeOptions`](../../SearchOptions/interfaces/AutomaticContentTypeOptions.md)

## Type Parameters

### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md) = `any`

## Function Types

### optionOverrides()?

```ts
optional optionOverrides(file): Result<OptionsT>;
```

Defined in: common/public-dependent.ts:3547

A handler function responsible for overriding one
or more [transformation options](../type-aliases/OverriddenOptions.md)
for specific files from the Gulp stream being transformed.

While [most transformation options are supported](../type-aliases/OverriddenOptions.md),
the following options are *not* supported and cannot be overridden:
- [`contentType`](BasicOptions.md#contenttype)
- [`fileFilter`](../namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
- [`contentTypeHandler`](../namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
- [`fileExtensionContentTypes`](#fileextensioncontenttypes)
- `optionOverrides`

#### Parameters

##### file

[`File`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the current file
   in the Gulp stream being transformed.

#### Returns

[`Result`](../namespaces/OptionOverridesHandler/type-aliases/Result.md)\<`OptionsT`\>

The handler function should return an object containing
   the [transformation options](../type-aliases/OverriddenOptions.md) to
   use for the current `file` being transformed only.

   Any options not specified in the returned object will use the
   values passed to the transformation function or fall
   back to the default values.

   Returning `null`, `undefined`, or nothing at all indicates that the
   transformation options passed to the transformation function
   should be used for the current `file` being transformed.

   The handler function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the handler function will
   automatically be `await`ed.

#### Inherited from

[`BasicOptions`](BasicOptions.md).[`optionOverrides`](BasicOptions.md#optionoverrides)

## Methods

### fileFilter()?

```ts
optional fileFilter(file): FilterResult;
```

Defined in: common/public-dependent.ts:3212

A [function](../type-aliases/FileFilterFunction.md) that will be used to filter out
files passing through the Gulp stream and conditionally apply transformations.

> [!IMPORTANT]
> Filtering out a file will cause it to be passed
> along through the stream *unmodified*, and it does **not**
> completely discard the file or cause it to be missing from the output.

#### Parameters

##### file

[`File`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the current file
   in the Gulp stream being processed.

#### Returns

[`FilterResult`](../../../../Types/type-aliases/FilterResult.md)

The filter function should return `true` to indicate
   that `file` should be transformed or return `false`
   to indicate that it should not.

   Returning `undefined` or nothing at all has the same
   effect as returning `true`.

   The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the filter function will
   automatically be `await`ed.

#### See

[FileFilterFunction](../type-aliases/FileFilterFunction.md)

#### Inherited from

[`BasicOptions`](BasicOptions.md).[`fileFilter`](BasicOptions.md#filefilter)

***

### contentTypeHandler()?

```ts
optional contentTypeHandler(file): Result;
```

Defined in: common/public-dependent.ts:3306

A [function](../type-aliases/ContentTypeHandler.md) that will be used to determine whether
to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents of each file
from a Gulp stream being transformed.

#### Parameters

##### file

[`File`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the current file
   in the Gulp stream being processed.

#### Returns

[`Result`](../namespaces/ContentTypeHandler/type-aliases/Result.md)

The handler function should return `'string'` to indicate that a
   `string` is to be used to represent the contents of `file` or
   `'buffer'` to indicate that a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) should be used.

   Returning `undefined` or nothing at all indicates that the
   default [Contents](../../../../Types/type-aliases/Contents.md) should be used, which is determined
   by the file extension of the `file`.

   If you only need to map [File Extensions](https://gulpjs.com/docs/en/api/vinyl)
   to specific [Content Types](../../../../Types/type-aliases/ContentType.md),
   see [`fileExtensionContentTypes`](#fileextensioncontenttypes).

   The handler function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the handler function will
   automatically be `await`ed.

#### See

 - [ContentTypeHandler](../type-aliases/ContentTypeHandler.md)
 - [`fileExtensionContentTypes`](#fileextensioncontenttypes)

#### Inherited from

[`MethodInterface`](../namespaces/ContentTypeHandler/interfaces/MethodInterface.md).[`contentTypeHandler`](../namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)

## Properties

### contentType

```ts
contentType: "auto";
```

Defined in: common/public-dependent.ts:4077

Indicates whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
to represent the contents of the files passing through
the Gulp stream.

- `'string'`: Uses a `string` to represent the contents of each
  file passing through the Gulp stream.

  The character encoding used to convert between `string` and [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
  representations of the file contents is specified using the
  [`encoding`](StringContentOptions.md#encoding) option.

- `'buffer'`: Uses a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents of each
  file passing through the Gulp stream.

  Note that when working when binary data (e.g., data that has no meaning when converted to a `string`),
  the SrcOptions.encoding \`encoding\` option must typically be set to `false` when calling
  gulp.src \`gulp.src()\` at the beginning of the Gulp stream to ensure that the
  file contents are received and transformed in the proper format.

- `'auto'`: Automatically determines whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) for each
  individual file.

  By default, the [file extension](https://gulpjs.com/docs/en/api/vinyl) of the file is used to determine
  which [Content Type](../../../../Types/type-aliases/Contents.md) to use to represent its contents. If the file extension has
  a mapping in the [Default File Extension Content Type Map](../variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md),
  or if the file has no file extension, the Content Type defined in the map will be used for the file.

  [Custom File Extension Content Type Mappings](../type-aliases/FileExtensionContentTypeMap.md) can be provided
  using the [`fileExtensionContentTypes`](#fileextensioncontenttypes) option,
  which will then be merged with the [Default File Extension Content Type Map](../variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md).

  A [File Extension Content Type Handler Function](../type-aliases/ContentTypeHandler.md) can also be specified
  using the [`contentTypeHandler`](../namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler) option,
  which can be used to individually determine the Content Type to used for each file passing through
  the Gulp stream.

  If a file has a file extension that is not matched by any of the Custom or Default File Extension
  Content Type Mappings and if no File Extension Content Type Handler Function is specified or the handler
  function does not specify a Content Type to use for the file, the contents of the file will be
  represented using a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer).

#### Default

```ts
'string'
```

#### See

[`encoding`](StringContentOptions.md#encoding)

#### Overrides

[`BasicOptions`](BasicOptions.md).[`contentType`](BasicOptions.md#contenttype)

***

### errorReportingLevel?

```ts
optional errorReportingLevel: ErrorReportingLevel;
```

Defined in: common/public-dependent.ts:3918

Indicates the level of error reporting that should occur
when performing file transformations:

- `'lax'`: Only fatal exceptions will be thrown.
  All non-fatal errors will be suppressed.

- `'moderate'`: Non-fatal errors will be printed to [stderr](https://nodejs.org/docs/latest/api/process.html#processstderr)
  as a *warning*. Fatal exceptions will still be thrown as expected.

- `'strict'`: All exceptions and errors will be thrown.

It is generally recommended to use `'moderate'` or `'strict'`
to catch subtle bugs that prevent transformations from
working the way you expect it to. However, you may need to 
occassionally use `'lax'` in certain situations, particularly
when passing the same options object to different types of transformations
in order to prevent unnecessary warnings or errors.

## Option Validations
In addition to specifying the level of error reporting, this value
also specifies how the options passed to transformation functions
should be [validated](../../../functions/validateOptions.md) before performing
the corresponding transformation:

- `'lax'`: Only perform required validations and completely
  skip all optional checks.

- `'moderate'`: Performs both required and optional validation
  checks but only reports failing optional checks as *warnings*
  that do not prevent the transformation from being performed.

- `'strict'`: Performs both required and optional validation
  checks, throwing an error and preventing the transformation
  from being performed if any of them fail.

There are two main types of validation checks
that are performed on transformation options:

- *Required* validations are checks that must always be run
  on the transformation options to ensure that the transformation
  behaves properly. These primarily include basic type checks.

- *Optional* validations are checks that are not necessary to
  ensure that the transformation behaves properly but can be
  useful for catching subtle bugs and ensuring the transformation
  works as you expect it to. These include making sure the specified
  options are supported by the designated transformation and
  checking for incompatible option values.

#### Default

```ts
'lax'
```

#### Inherited from

[`BasicOptions`](BasicOptions.md).[`errorReportingLevel`](BasicOptions.md#errorreportinglevel)

***

### fileExtensionContentTypes?

```ts
optional fileExtensionContentTypes: Partial<Record<FileExtensionOption, ContentType>>;
```

Defined in: common/public-dependent.ts:4094

A mapping of [file extensions](../type-aliases/FileExtension.md) to the corresponding
[ContentType](../../../../Types/type-aliases/ContentType.md) indicating whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
to represent the contents of files with the given file extension.

Files without a file extension are represented using an [empty string](../type-aliases/NoFileExtension.md).

Only applicable when the [`contentType`](BasicOptions.md#contenttype) option
is set to `'auto'`.

If you need more flexibility over how to represent the contents of different
types of files passing through the Gulp Stream, see [`contentTypeHandler`](../namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler).

#### See

[`contentTypeHandler`](../namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
