[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [BaseOptions](../README.md) / AllOptions

# Interface: AllOptions

Defined in: common/public-dependent.ts:4110

An interface containing all of the possible
[BaseOptions](../../../type-aliases/BaseOptions.md), regardless of the specified
[`contentType`](BasicOptions.md#contenttype).

## See

 - [BasicOptions](BasicOptions.md)
 - [StringContentOptions](StringContentOptions.md)
 - [AutomaticContentTypeOptions](AutomaticContentTypeOptions.md)
 - [AllTransformationOptions](../../../interfaces/AllTransformationOptions.md)

## Extends

- [`BasicOptions`](BasicOptions.md)\<[`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)\>.[`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)\<[`BufferContentOptions`](BufferContentOptions.md), keyof [`BasicOptions`](BasicOptions.md)\>.[`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)\<[`StringContentOptions`](StringContentOptions.md), keyof [`BasicOptions`](BasicOptions.md)\>.[`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)\<[`AutomaticContentTypeOptions`](AutomaticContentTypeOptions.md), keyof [`BasicOptions`](BasicOptions.md)\>

## Function Types

### optionOverrides()?

```ts
optional optionOverrides(file): Result<AllTransformationOptions>;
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
- [`fileExtensionContentTypes`](AutomaticContentTypeOptions.md#fileextensioncontenttypes)
- `optionOverrides`

#### Parameters

##### file

[`File`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the current file
   in the Gulp stream being transformed.

#### Returns

[`Result`](../namespaces/OptionOverridesHandler/type-aliases/Result.md)\<[`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)\>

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

## Properties

### contentTypeHandler()?

```ts
optional contentTypeHandler: (file) => Result;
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
 - [`fileExtensionContentTypes`](AutomaticContentTypeOptions.md#fileextensioncontenttypes)

#### Inherited from

[`MethodInterface`](../namespaces/ContentTypeHandler/interfaces/MethodInterface.md).[`contentTypeHandler`](../namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)

***

### contentType?

```ts
optional contentType: OptionValue;
```

Defined in: common/public-dependent.ts:3863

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
  using the [`fileExtensionContentTypes`](AutomaticContentTypeOptions.md#fileextensioncontenttypes) option,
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

#### Inherited from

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

### encoding?

```ts
optional encoding: BufferEncoding;
```

Defined in: common/public-dependent.ts:4031

The character encoding to use for files passing through the stream.

This encoding is **only** used when reading from and writing to files,
and it has *no effect* on the `string` values passed to or
retrieved from transformation functions. In other words, the `string`
values received from and passed to transformation functions will **always**
be in the default encoding type (e.g., `'utf-8'`) and will automatically
be converted to and from the desired encoding when necessary.

In general, the character encoding is only used when
the contents of the file being processed are being represented
using a `string`. That is, anytime the [`contentType`](StringContentOptions.md#contenttype) option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

#### Example

Consider setting the `encoding` option to `'base64'`:
```ts
{ encoding: 'base64' }
```

The file is expected to be encoded using Base64:
```txt
SGVsbG8sIFdvcmxkIQpGb28KQmFyQmF6
```

When reading from files passing through the stream, the contents of the files
will be decoded using the `'base64'` character encoding and converted into `'utf-8'`:
```txt
Hello, World!
Foo
Bar
Baz
```

When receiving file contents (e.g., through a transformation handler function),
as well as when passing data to transformation functions,
the `string` values will be in `utf-8`:
```ts
replace(
    // The target(s) should be utf-8 strings
    // (or a regular expression)
    ["Bar", "Baz"],
    (match) => {
        
        // The file/matched contents will be a utf-8 string as well 
        if (match.match.endsWith("r")) {
            // As should the `string` values being returned
            return "Foo Bar";
        }

        // As should the `string` values being returned
        return "Bar Baz";

    },
    { encoding: 'base64', limit: false }
)
```

When finally writing the transformed file contents to the file, the data will
then be encoded once again using the `'base64'` character encoding and written
to the file:
```txt
SGVsbG8sIFdvcmxkIQpGb28KRm9vIEJhckJhciBCYXo=
```

#### Default

```ts
'utf-8'
```

#### Inherited from

```ts
Omit.encoding
```

***

### matchFileLineEndings?

```ts
optional matchFileLineEndings: boolean;
```

Defined in: common/public-dependent.ts:4055

Indicates if the line endings of each file should
be matched by all transformed data.

When `true`, all Carriage Return (`\r`) and Line Feed (`\n`)
characters are replaced to match those of the file:
- If the file uses CRLF Line Endings (`\r\n`), all Line Feed
  characters in the transformed data that don't immediately
  follow a Carriage Return character will have a Carriage Return
  injected immediately before the Line Feed character before
  being applied to the file contents.
- If the file uses LF Line Endings (`\n`), all CRLF Sequences
  (`\r\n`) in the transformed data will be replaced with just the
  Line Feed character before being applied to the file contents.

Only applicable when the contents of the file being processed are being represented
using a `string`. That is, anytime the [`contentType`](StringContentOptions.md#contenttype) option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

#### Default

```ts
false
```

#### Inherited from

```ts
Omit.matchFileLineEndings
```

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

#### Inherited from

```ts
Omit.fileExtensionContentTypes
```
