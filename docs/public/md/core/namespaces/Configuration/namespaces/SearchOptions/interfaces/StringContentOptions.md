[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [SearchOptions](../README.md) / StringContentOptions

# Interface: StringContentOptions\<ContentsT, TargetT, OptionsT\>

Defined in: common/public-dependent.ts:4426

Options that can be applied to transformation functions involved
with tranforming one or more matching sequences of characters or
bytes within the contents of files passing through the Gulp stream,
specifically when its BaseOptions.contentType \`contentType\`
is set to `'string'` or `'auto'`.

For basic search options that can be used regardless of its
BaseOptions.contentType \`contentType\`, see [BasicOptions](BasicOptions.md)

## See

 - [BasicOptions](BasicOptions.md)
 - [BufferContentOptions](BufferContentOptions.md)
 - [AutomaticContentTypeOptions](AutomaticContentTypeOptions.md)
 - [AllOptions](AllOptions.md)

## Extends

- [`StringContentOptions`](../../BaseOptions/interfaces/StringContentOptions.md)\<`OptionsT`\>.[`BasicOptions`](BasicOptions.md)\<`ContentsT`, `TargetT`\>

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../../Types/type-aliases/Contents.md) = [`Contents`](../../../../Types/type-aliases/Contents.md)

The [Contents](../../../../Types/type-aliases/Contents.md) type being used to represent the contents
                         of the current `file` from the Gulp stream being transformed.

### TargetT

`TargetT` *extends* [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)\<`ContentsT`\> = [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)\<`ContentsT`\>

The type of the [MatchTarget](../../../../Types/type-aliases/MatchTarget.md) being used
                         to match segments within the contents of files.

### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md) = `any`

## Function Types

### optionOverrides()?

```ts
optional optionOverrides(file): Result<OptionsT>;
```

Defined in: common/public-dependent.ts:3547

A handler function responsible for overriding one
or more [transformation options](../../BaseOptions/type-aliases/OverriddenOptions.md)
for specific files from the Gulp stream being transformed.

While [most transformation options are supported](../../BaseOptions/type-aliases/OverriddenOptions.md),
the following options are *not* supported and cannot be overridden:
- [`contentType`](../../BaseOptions/interfaces/BasicOptions.md#contenttype)
- [`fileFilter`](../../BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
- [`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
- [`fileExtensionContentTypes`](../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
- `optionOverrides`

#### Parameters

##### file

[`File`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the current file
   in the Gulp stream being transformed.

#### Returns

[`Result`](../../BaseOptions/namespaces/OptionOverridesHandler/type-aliases/Result.md)\<`OptionsT`\>

The handler function should return an object containing
   the [transformation options](../../BaseOptions/type-aliases/OverriddenOptions.md) to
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

[`StringContentOptions`](../../BaseOptions/interfaces/StringContentOptions.md).[`optionOverrides`](../../BaseOptions/interfaces/StringContentOptions.md#optionoverrides)

## Methods

### fileFilter()?

```ts
optional fileFilter(file): FilterResult;
```

Defined in: common/public-dependent.ts:3212

A [function](../../BaseOptions/type-aliases/FileFilterFunction.md) that will be used to filter out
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

[FileFilterFunction](../../BaseOptions/type-aliases/FileFilterFunction.md)

#### Inherited from

[`StringContentOptions`](../../BaseOptions/interfaces/StringContentOptions.md).[`fileFilter`](../../BaseOptions/interfaces/StringContentOptions.md#filefilter)

***

### matchFilter()?

```ts
optional matchFilter(
   match, 
   target, 
   file, 
   chunk?): FilterResult;
```

Defined in: common/public-dependent.ts:4277

A [function](../type-aliases/MatchFilterFunction.md) responsible for filtering
out matching segments from the contents of one or more files passing
through the Gulp stream and conditionally applying transformations.

Note that filtering out a match will cause it to be passed
along through the stream *unmodified*, and it does **not**
completely discard the match or cause it to be missing from the output.

#### Parameters

##### match

[`MatchDetails`](../../../../Types/type-aliases/MatchDetails.md)\<`ContentsT`, `TargetT`\>

The [matching segment](../../../../Types/type-aliases/MatchDetails.md) in the
contents of the current `file` from the Gulp Stream
being transformed.

The type of the MatchDetails.match matching segment itself is determined by the
InjectionOptions.contentType \`contentType\` option and (if set to `'auto'`), the
[`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
and [`fileExtensionContentTypes`](../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
options.

##### target

`TargetT`

The [MatchTarget](../../../../Types/type-aliases/MatchTarget.md) that produced the `match`.

##### file

[`File`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the
file whose contents the `match` was found in.

##### chunk?

[`ChunkDetails`](../../../../Types/classes/ChunkDetails.md)

Details about the current chunk from the current
`file` from the Gulp Stream being transformed, if applicable.

When the `file` is operating in SrcOptions.buffer \*Buffer Mode\*,
no value will be provided for this argument. However, when the `file` is
operating in SrcOptions.buffer \*Stream Mode\*, this argument will
instead contain a [details object](../../../../Types/classes/ChunkDetails.md) containing information
about the current chunk being transformed.

#### Returns

[`FilterResult`](../../../../Types/type-aliases/FilterResult.md)

The filter function should return `true` to indicate
             that `match` should be transformed or return `false`
             to indicate that it should not.
             
             Returning `undefined` or nothing at all has the same
             effect as returning `true`.
             
             The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
             asynchronous work, in which case, the filter function will
             automatically be `await`ed.

#### Inherited from

[`BasicOptions`](BasicOptions.md).[`matchFilter`](BasicOptions.md#matchfilter)

## Properties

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

[`StringContentOptions`](../../BaseOptions/interfaces/StringContentOptions.md).[`errorReportingLevel`](../../BaseOptions/interfaces/StringContentOptions.md#errorreportinglevel)

***

### contentType?

```ts
optional contentType: "string" | "auto";
```

Defined in: common/public-dependent.ts:3960

Indicates whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
to represent the contents of the files passing through
the Gulp stream.

- `'string'`: Uses a `string` to represent the contents of each
  file passing through the Gulp stream.

  The character encoding used to convert between `string` and [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
  representations of the file contents is specified using the
  [`encoding`](../../BaseOptions/interfaces/StringContentOptions.md#encoding) option.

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
  a mapping in the [Default File Extension Content Type Map](../../BaseOptions/variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md),
  or if the file has no file extension, the Content Type defined in the map will be used for the file.

  [Custom File Extension Content Type Mappings](../../BaseOptions/type-aliases/FileExtensionContentTypeMap.md) can be provided
  using the [`fileExtensionContentTypes`](../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes) option,
  which will then be merged with the [Default File Extension Content Type Map](../../BaseOptions/variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md).

  A [File Extension Content Type Handler Function](../../BaseOptions/type-aliases/ContentTypeHandler.md) can also be specified
  using the [`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler) option,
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

[`encoding`](../../BaseOptions/interfaces/StringContentOptions.md#encoding)

#### Inherited from

[`StringContentOptions`](../../BaseOptions/interfaces/StringContentOptions.md).[`contentType`](../../BaseOptions/interfaces/StringContentOptions.md#contenttype)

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
using a `string`. That is, anytime the [`contentType`](../../BaseOptions/interfaces/StringContentOptions.md#contenttype) option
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

[`StringContentOptions`](../../BaseOptions/interfaces/StringContentOptions.md).[`encoding`](../../BaseOptions/interfaces/StringContentOptions.md#encoding)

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
using a `string`. That is, anytime the [`contentType`](../../BaseOptions/interfaces/StringContentOptions.md#contenttype) option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

#### Default

```ts
false
```

#### Inherited from

[`StringContentOptions`](../../BaseOptions/interfaces/StringContentOptions.md).[`matchFileLineEndings`](../../BaseOptions/interfaces/StringContentOptions.md#matchfilelineendings)

***

### limit?

```ts
optional limit: Limit;
```

Defined in: common/public-dependent.ts:4365

Restricts the number of matches the given transformation
can make using the specfied [MatchTarget](../../../../Types/type-aliases/MatchTarget.md)
against the contents of a particular file
passing through the Gulp stream.

For example, specifying `2` indicates that *up to* **two**
matches can be made in each eligible file passing through
the Gulp stream.

To indicate that the transformation should have [no limit](../../../../Types/type-aliases/NoLimit.md)
to the number of matches that it can make in each file,
any of the following can be used:
- A negative `number` or `0`.
- `Infinity` or `NaN`
- `false`
- `null`
- `undefined`

Note that unlike most transformation options, omitting this option
and explicitly specifying `undefined` does **not** have the same behavior.

#### Default

```ts
1
```

#### Inherited from

[`BasicOptions`](BasicOptions.md).[`limit`](BasicOptions.md#limit)

***

### searchFromEnd?

```ts
optional searchFromEnd: boolean;
```

Defined in: common/public-dependent.ts:4374

Indicates if the transformation should search for
matching sequences of characters or bytes starting from the *end* of
the contents of the file, rather than starting from the *front*.

#### Default

```ts
false
```

#### Inherited from

[`BasicOptions`](BasicOptions.md).[`searchFromEnd`](BasicOptions.md#searchfromend)

***

### caseInsensitive?

```ts
optional caseInsensitive: boolean;
```

Defined in: common/public-dependent.ts:4446

Indicates if the search should be performed *case-insensitively*.

This option applies to matches found using both
[direct match targets](../../../../Types/namespaces/MatchTarget/type-aliases/DirectTarget.md),
as well as [regular expression patterns](../../../../Types/namespaces/MatchTarget/type-aliases/PatternTarget.md).

Only applicable when the contents of the file being processed are being represented
using a `string`. That is, anytime the BaseOptions.contentType \`contentType\` option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

#### Default

```ts
false
```
