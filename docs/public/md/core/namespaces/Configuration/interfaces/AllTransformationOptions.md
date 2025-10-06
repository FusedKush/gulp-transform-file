[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Configuration](../README.md) / AllTransformationOptions

# Interface: AllTransformationOptions

Defined in: common/public-dependent.ts:5579

An intersection type containing all of the possible options
that can be applied to the various types of transformations.

See [TransformationOptions](../type-aliases/TransformationOptions.md) for a *union* type
of the different transformation options.

## See

 - [InjectionOptions](../type-aliases/InjectionOptions.md)
 - [InsertionOptions](../type-aliases/InsertionOptions.md)
 - [ReplacementOptions](../type-aliases/ReplacementOptions.md)
 - [TransformerOptions](../type-aliases/TransformerOptions.md)
 - [TransformationOptions](../type-aliases/TransformationOptions.md)

## Extends

- [`AllOptions`](../namespaces/SearchOptions/interfaces/AllOptions.md).[`AllOptions`](../namespaces/StreamingOptions/interfaces/AllOptions.md)

## Function Types

### optionOverrides()?

```ts
optional optionOverrides(file): Result<AllTransformationOptions>;
```

Defined in: common/public-dependent.ts:3547

A handler function responsible for overriding one
or more [transformation options](../namespaces/BaseOptions/type-aliases/OverriddenOptions.md)
for specific files from the Gulp stream being transformed.

While [most transformation options are supported](../namespaces/BaseOptions/type-aliases/OverriddenOptions.md),
the following options are *not* supported and cannot be overridden:
- [`contentType`](../namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype)
- [`fileFilter`](../namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
- [`contentTypeHandler`](../namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
- [`fileExtensionContentTypes`](../namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
- `optionOverrides`

#### Parameters

##### file

[`File`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the current file
   in the Gulp stream being transformed.

#### Returns

[`Result`](../namespaces/BaseOptions/namespaces/OptionOverridesHandler/type-aliases/Result.md)\<`AllTransformationOptions`\>

The handler function should return an object containing
   the [transformation options](../namespaces/BaseOptions/type-aliases/OverriddenOptions.md) to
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

[`AllOptions`](../namespaces/SearchOptions/interfaces/AllOptions.md).[`optionOverrides`](../namespaces/SearchOptions/interfaces/AllOptions.md#optionoverrides)

## Methods

### matchFilter()?

```ts
optional matchFilter(
   match, 
   target, 
   file, 
   chunk?): FilterResult;
```

Defined in: common/public-dependent.ts:4277

A [function](../namespaces/SearchOptions/type-aliases/MatchFilterFunction.md) responsible for filtering
out matching segments from the contents of one or more files passing
through the Gulp stream and conditionally applying transformations.

Note that filtering out a match will cause it to be passed
along through the stream *unmodified*, and it does **not**
completely discard the match or cause it to be missing from the output.

#### Parameters

##### match

The [matching segment](../../Types/type-aliases/MatchDetails.md) in the
contents of the current `file` from the Gulp Stream
being transformed.

The type of the MatchDetails.match matching segment itself is determined by the
InjectionOptions.contentType \`contentType\` option and (if set to `'auto'`), the
[`contentTypeHandler`](../namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
and [`fileExtensionContentTypes`](../namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
options.

[`RegexDetails`](../../Types/namespaces/MatchDetails/interfaces/RegexDetails.md)\<[`Contents`](../../Types/type-aliases/Contents.md)\> | [`BasicDetails`](../../Types/namespaces/MatchDetails/interfaces/BasicDetails.md)\<[`Contents`](../../Types/type-aliases/Contents.md)\>

##### target

[`MatchTarget`](../../Types/type-aliases/MatchTarget.md)

The [MatchTarget](../../Types/type-aliases/MatchTarget.md) that produced the `match`.

##### file

[`File`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the
file whose contents the `match` was found in.

##### chunk?

[`ChunkDetails`](../../Types/classes/ChunkDetails.md)

Details about the current chunk from the current
`file` from the Gulp Stream being transformed, if applicable.

When the `file` is operating in SrcOptions.buffer \*Buffer Mode\*,
no value will be provided for this argument. However, when the `file` is
operating in SrcOptions.buffer \*Stream Mode\*, this argument will
instead contain a [details object](../../Types/classes/ChunkDetails.md) containing information
about the current chunk being transformed.

#### Returns

[`FilterResult`](../../Types/type-aliases/FilterResult.md)

The filter function should return `true` to indicate
             that `match` should be transformed or return `false`
             to indicate that it should not.
             
             Returning `undefined` or nothing at all has the same
             effect as returning `true`.
             
             The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
             asynchronous work, in which case, the filter function will
             automatically be `await`ed.

#### Inherited from

[`AllOptions`](../namespaces/SearchOptions/interfaces/AllOptions.md).[`matchFilter`](../namespaces/SearchOptions/interfaces/AllOptions.md#matchfilter)

***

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
[`chunkHandler`](../namespaces/StreamingOptions/namespaces/ChunkHandlerFunction/interfaces/MethodInterface.md#chunkhandler) option.

#### Parameters

##### chunk

[`Contents`](../../Types/type-aliases/Contents.md)

The contents of the chunk being evaluated
as a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer).

The type of the `contents` is determined by the
InjectionOptions.contentType \`contentType\` option and (if set to `'auto'`), the
[`contentTypeHandler`](../namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
and [`fileExtensionContentTypes`](../namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
options.

##### details

[`ChunkDetails`](../../Types/classes/ChunkDetails.md)

[Details](../../Types/classes/ChunkDetails.md) about the chunk being evaluated.

#### Returns

[`FilterResult`](../../Types/type-aliases/FilterResult.md)

The filter function should return `true` to indicate
                     that `chunk` should be transformed or return `false`
                     to indicate that it should not.

                     Returning `undefined` or nothing at all has the same
                     effect as returning `true`.

                     The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
                     asynchronous work, in which case, the filter function will
                     automatically be `await`ed.

#### See

[`chunkHandler`](../namespaces/StreamingOptions/namespaces/ChunkHandlerFunction/interfaces/MethodInterface.md#chunkhandler)

#### Inherited from

[`AllOptions`](../namespaces/StreamingOptions/interfaces/AllOptions.md).[`chunkFilter`](../namespaces/StreamingOptions/interfaces/AllOptions.md#chunkfilter)

***

### chunkHandler()?

```ts
optional chunkHandler(chunk, details): Result;
```

Defined in: common/public-dependent.ts:5067

A handler function responsible for producing the chunks of data
to be transformed when working in SrcOptions.buffer \*Streaming Mode\*.

The handler function will only be invoked when working
in SrcOptions.buffer \*Streaming Mode\* and will be
called for each raw chunk received from the Gulp stream being processed.

For a filter function used to filter out chunks from the Gulp stream
from being transformed, see the [`chunkFilter`](../namespaces/StreamingOptions/namespaces/ChunkFilterFunction/interfaces/MethodInterface.md#chunkfilter) option.

#### Parameters

##### chunk

[`Contents`](../../Types/type-aliases/Contents.md)

The contents of the raw chunk received from the stream
currently being processed as a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer).

The type of the `contents` is determined by the
InjectionOptions.contentType \`contentType\` option and (if set to `'auto'`), the
[`contentTypeHandler`](../namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
and [`fileExtensionContentTypes`](../namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
options.

##### details

[`ChunkDetails`](../../Types/classes/ChunkDetails.md)

[Details](../../Types/classes/ChunkDetails.md) about the `chunk` being processed.

#### Returns

[`Result`](../namespaces/StreamingOptions/namespaces/ChunkHandlerFunction/type-aliases/Result.md)

The handler function can return one of several types of values
             to determine how the chunk being tranformed should be produced:
             
             - A `boolean` where `true` indicates that the entire `chunk` should
               be transformed as-is, while `false` indicates that the entire `chunk`
               should be *skipped* and immediately passed along through the
               rest of the stream.

             - A `number` representing the number of **bytes** of the current `chunk`
               to be *transformed*. The remainder of the raw chunk will be *skipped* and
               and immediately passed along through the rest of the stream following
               the transformed chunk.

               If a negative `number` is provided, the absolute value of the
               number will be interpreted as the number of **bytes** of the
               current `chunk` starting from the *end* to be transformed.
               The contents of the raw chunk up to the transformed bytes
               will be *skipped* and passed along through the rest of the stream
               before the transformed chunk.

             - A [ResultDetails](../namespaces/StreamingOptions/namespaces/ChunkHandlerFunction/interfaces/ResultDetails.md) object specifying
               how the chunk to be transformed should be produced. Any of the 
               bytes in the raw chunk that were not specified to be transformed
               will be *skipped* and passed along through the rest of the stream,
               maintaining the order from the stream with the transformed chunk.

             Returning `undefined` or nothing at all has the same
             effect as returning `true`.

             The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
             asynchronous work, in which case, the handler function will
             automatically be `await`ed.

#### See

[`chunkFilter`](../namespaces/StreamingOptions/namespaces/ChunkFilterFunction/interfaces/MethodInterface.md#chunkfilter)

#### Inherited from

[`AllOptions`](../namespaces/StreamingOptions/interfaces/AllOptions.md).[`chunkHandler`](../namespaces/StreamingOptions/interfaces/AllOptions.md#chunkhandler)

## Properties

### fileFilter()?

```ts
optional fileFilter: (file) => FilterResult;
```

Defined in: common/public-dependent.ts:3212

A [function](../namespaces/BaseOptions/type-aliases/FileFilterFunction.md) that will be used to filter out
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

[`FilterResult`](../../Types/type-aliases/FilterResult.md)

The filter function should return `true` to indicate
   that `file` should be transformed or return `false`
   to indicate that it should not.

   Returning `undefined` or nothing at all has the same
   effect as returning `true`.

   The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the filter function will
   automatically be `await`ed.

#### See

[FileFilterFunction](../namespaces/BaseOptions/type-aliases/FileFilterFunction.md)

#### Inherited from

[`MethodInterface`](../namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md).[`fileFilter`](../namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)

***

### contentTypeHandler()?

```ts
optional contentTypeHandler: (file) => Result;
```

Defined in: common/public-dependent.ts:3306

A [function](../namespaces/BaseOptions/type-aliases/ContentTypeHandler.md) that will be used to determine whether
to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents of each file
from a Gulp stream being transformed.

#### Parameters

##### file

[`File`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the current file
   in the Gulp stream being processed.

#### Returns

[`Result`](../namespaces/BaseOptions/namespaces/ContentTypeHandler/type-aliases/Result.md)

The handler function should return `'string'` to indicate that a
   `string` is to be used to represent the contents of `file` or
   `'buffer'` to indicate that a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) should be used.

   Returning `undefined` or nothing at all indicates that the
   default [Contents](../../Types/type-aliases/Contents.md) should be used, which is determined
   by the file extension of the `file`.

   If you only need to map [File Extensions](https://gulpjs.com/docs/en/api/vinyl)
   to specific [Content Types](../../Types/type-aliases/ContentType.md),
   see [`fileExtensionContentTypes`](#fileextensioncontenttypes).

   The handler function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the handler function will
   automatically be `await`ed.

#### See

 - [ContentTypeHandler](../namespaces/BaseOptions/type-aliases/ContentTypeHandler.md)
 - [`fileExtensionContentTypes`](../namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)

#### Inherited from

[`MethodInterface`](../namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md).[`contentTypeHandler`](../namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)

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
should be [validated](../functions/validateOptions.md) before performing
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

[`BasicOptions`](../namespaces/BaseOptions/interfaces/BasicOptions.md).[`errorReportingLevel`](../namespaces/BaseOptions/interfaces/BasicOptions.md#errorreportinglevel)

***

### contentType?

```ts
optional contentType: "string" | "auto" | "buffer";
```

Defined in: common/public-dependent.ts:3939

Indicates whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
to represent the contents of the files passing through
the Gulp stream.

- `'string'`: Uses a `string` to represent the contents of each
  file passing through the Gulp stream.

  The character encoding used to convert between `string` and [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
  representations of the file contents is specified using the
  [`encoding`](../namespaces/BaseOptions/interfaces/StringContentOptions.md#encoding) option.

- `'buffer'`: Uses a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents of each
  file passing through the Gulp stream.

  Note that when working when binary data (e.g., data that has no meaning when converted to a `string`),
  the SrcOptions.encoding \`encoding\` option must typically be set to `false` when calling
  gulp.src \`gulp.src()\` at the beginning of the Gulp stream to ensure that the
  file contents are received and transformed in the proper format.

- `'auto'`: Automatically determines whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) for each
  individual file.

  By default, the [file extension](https://gulpjs.com/docs/en/api/vinyl) of the file is used to determine
  which [Content Type](../../Types/type-aliases/Contents.md) to use to represent its contents. If the file extension has
  a mapping in the [Default File Extension Content Type Map](../namespaces/BaseOptions/variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md),
  or if the file has no file extension, the Content Type defined in the map will be used for the file.

  [Custom File Extension Content Type Mappings](../namespaces/BaseOptions/type-aliases/FileExtensionContentTypeMap.md) can be provided
  using the [`fileExtensionContentTypes`](../namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes) option,
  which will then be merged with the [Default File Extension Content Type Map](../namespaces/BaseOptions/variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md).

  A [File Extension Content Type Handler Function](../namespaces/BaseOptions/type-aliases/ContentTypeHandler.md) can also be specified
  using the [`contentTypeHandler`](../namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler) option,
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

[`encoding`](../namespaces/BaseOptions/interfaces/StringContentOptions.md#encoding)

#### Inherited from

[`BufferContentOptions`](../namespaces/BaseOptions/interfaces/BufferContentOptions.md).[`contentType`](../namespaces/BaseOptions/interfaces/BufferContentOptions.md#contenttype)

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
using a `string`. That is, anytime the [`contentType`](../namespaces/BaseOptions/interfaces/StringContentOptions.md#contenttype) option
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

[`AllOptions`](../namespaces/SearchOptions/interfaces/AllOptions.md).[`encoding`](../namespaces/SearchOptions/interfaces/AllOptions.md#encoding)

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
using a `string`. That is, anytime the [`contentType`](../namespaces/BaseOptions/interfaces/StringContentOptions.md#contenttype) option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

#### Default

```ts
false
```

#### Inherited from

[`AllOptions`](../namespaces/SearchOptions/interfaces/AllOptions.md).[`matchFileLineEndings`](../namespaces/SearchOptions/interfaces/AllOptions.md#matchfilelineendings)

***

### fileExtensionContentTypes?

```ts
optional fileExtensionContentTypes: Partial<Record<FileExtensionOption, ContentType>>;
```

Defined in: common/public-dependent.ts:4094

A mapping of [file extensions](../namespaces/BaseOptions/type-aliases/FileExtension.md) to the corresponding
[ContentType](../../Types/type-aliases/ContentType.md) indicating whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
to represent the contents of files with the given file extension.

Files without a file extension are represented using an [empty string](../namespaces/BaseOptions/type-aliases/NoFileExtension.md).

Only applicable when the [`contentType`](../namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
is set to `'auto'`.

If you need more flexibility over how to represent the contents of different
types of files passing through the Gulp Stream, see [`contentTypeHandler`](../namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler).

#### See

[`contentTypeHandler`](../namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)

#### Inherited from

[`AllOptions`](../namespaces/SearchOptions/interfaces/AllOptions.md).[`fileExtensionContentTypes`](../namespaces/SearchOptions/interfaces/AllOptions.md#fileextensioncontenttypes)

***

### limit?

```ts
optional limit: Limit;
```

Defined in: common/public-dependent.ts:4365

Restricts the number of matches the given transformation
can make using the specfied [MatchTarget](../../Types/type-aliases/MatchTarget.md)
against the contents of a particular file
passing through the Gulp stream.

For example, specifying `2` indicates that *up to* **two**
matches can be made in each eligible file passing through
the Gulp stream.

To indicate that the transformation should have [no limit](../../Types/type-aliases/NoLimit.md)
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

[`AllOptions`](../namespaces/SearchOptions/interfaces/AllOptions.md).[`limit`](../namespaces/SearchOptions/interfaces/AllOptions.md#limit)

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

[`AllOptions`](../namespaces/SearchOptions/interfaces/AllOptions.md).[`searchFromEnd`](../namespaces/SearchOptions/interfaces/AllOptions.md#searchfromend)

***

### caseInsensitive?

```ts
optional caseInsensitive: boolean;
```

Defined in: common/public-dependent.ts:4446

Indicates if the search should be performed *case-insensitively*.

This option applies to matches found using both
[direct match targets](../../Types/namespaces/MatchTarget/type-aliases/DirectTarget.md),
as well as [regular expression patterns](../../Types/namespaces/MatchTarget/type-aliases/PatternTarget.md).

Only applicable when the contents of the file being processed are being represented
using a `string`. That is, anytime the BaseOptions.contentType \`contentType\` option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

#### Default

```ts
false
```

#### Inherited from

[`AllOptions`](../namespaces/SearchOptions/interfaces/AllOptions.md).[`caseInsensitive`](../namespaces/SearchOptions/interfaces/AllOptions.md#caseinsensitive)

***

### chunkBehavior?

```ts
optional chunkBehavior: ChunkBehavior;
```

Defined in: common/public-dependent.ts:5117

Indicates how to produce the chunks of data
to be transformed when working with SrcOptions.buffer file streams.

#### Default

```ts
ChunkBehavior.DEFAULT
```

#### Inherited from

[`AllOptions`](../namespaces/StreamingOptions/interfaces/AllOptions.md).[`chunkBehavior`](../namespaces/StreamingOptions/interfaces/AllOptions.md#chunkbehavior)

***

### maxChunkBufferSize?

```ts
optional maxChunkBufferSize: number;
```

Defined in: common/public-dependent.ts:5153

Limits the total size of the buffered chunks to the 
specified **number of bytes**.

If omitted, chunks received from the stream will be
buffered until the entire contents of the file
have been buffered.

#### Inherited from

[`BufferingOptions`](../namespaces/StreamingOptions/interfaces/BufferingOptions.md).[`maxChunkBufferSize`](../namespaces/StreamingOptions/interfaces/BufferingOptions.md#maxchunkbuffersize)

***

### minChunkLength?

```ts
optional minChunkLength: number;
```

Defined in: common/public-dependent.ts:5188

The *minimum* length of each chunk to be processed.

If combined with [`maxChunkLength`](../namespaces/StreamingOptions/interfaces/LengthOptions.md#maxchunklength),
the processed chunk will be of a length between `minChunklength` and `maxChunkLength`.
However, if only `minChunkLength` is used, the processed chunks
will be permitted to be of any length greater than or equal to `minChunkLength`.

#### See

[`maxChunkLength`](../namespaces/StreamingOptions/interfaces/LengthOptions.md#maxchunklength)

#### Inherited from

[`LengthOptions`](../namespaces/StreamingOptions/interfaces/LengthOptions.md).[`minChunkLength`](../namespaces/StreamingOptions/interfaces/LengthOptions.md#minchunklength)

***

### maxChunkLength?

```ts
optional maxChunkLength: number;
```

Defined in: common/public-dependent.ts:5200

The *maximum* length of each chunk to be processed.

If combined with [`minChunkLength`](../namespaces/StreamingOptions/interfaces/LengthOptions.md#minchunklength),
the processed chunk will be of a length between `minChunklength` and `maxChunkLength`.
However, if only `maxChunkLength` is used, the processed chunks
will be permitted to be of any length less than or equal to `maxChunkLength`.

#### See

[`minChunkLength`](../namespaces/StreamingOptions/interfaces/LengthOptions.md#minchunklength)

#### Inherited from

[`AllOptions`](../namespaces/StreamingOptions/interfaces/AllOptions.md).[`maxChunkLength`](../namespaces/StreamingOptions/interfaces/AllOptions.md#maxchunklength)

***

### chunkStart?

```ts
optional chunkStart: MatchTarget<Contents>;
```

Defined in: common/public-dependent.ts:5240

A [`string`, `Buffer`, or regular expression](../../Types/type-aliases/MatchTarget.md)
corresponding to the beginning of each chunk to be processed.

Can be combined with [`chunkEnd`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#chunkend)
and/or [`requiredChunkContents`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents).

Whether or not the very first chunk to be processed
can have *any* beginning sequence of characters or bytes is
determined by the [`anyFirstChunkStart`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#anyfirstchunkstart) option.

#### See

 - [`anyFirstChunkStart`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#anyfirstchunkstart)
 - [`chunkEnd`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#chunkend)
 - [`requiredChunkContents`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents).

#### Inherited from

[`AllOptions`](../namespaces/StreamingOptions/interfaces/AllOptions.md).[`chunkStart`](../namespaces/StreamingOptions/interfaces/AllOptions.md#chunkstart)

***

### anyFirstChunkStart?

```ts
optional anyFirstChunkStart: boolean;
```

Defined in: common/public-dependent.ts:5251

Indicates if the very first chunk to processed can have
a sequence of characters or bytes other than those specified by
[`chunkStart`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#chunkstart).

#### Default

```ts
false
```

#### See

 - [`chunkStart`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#chunkstart)
 - [`anyLastChunkEnd`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#anylastchunkend)

#### Inherited from

[`AllOptions`](../namespaces/StreamingOptions/interfaces/AllOptions.md).[`anyFirstChunkStart`](../namespaces/StreamingOptions/interfaces/AllOptions.md#anyfirstchunkstart)

***

### allowOnlyChunkStart?

```ts
optional allowOnlyChunkStart: boolean;
```

Defined in: common/public-dependent.ts:5252

#### Inherited from

[`AllOptions`](../namespaces/StreamingOptions/interfaces/AllOptions.md).[`allowOnlyChunkStart`](../namespaces/StreamingOptions/interfaces/AllOptions.md#allowonlychunkstart)

***

### chunkEnd?

```ts
optional chunkEnd: MatchTarget<Contents>;
```

Defined in: common/public-dependent.ts:5269

A [`string`, `Buffer`, or regular expression](../../Types/type-aliases/MatchTarget.md)
corresponding to the end of each chunk to be processed.

Can be combined with [`chunkStart`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#chunkstart)
and/or [`requiredChunkContents`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents).

Whether or not the very last chunk to be processed
can have *any* ending sequence of bytes is
determined by the [`anyLastChunkEnd`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#anylastchunkend) option.

#### See

 - [`anyLastChunkEnd`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#anylastchunkend)
 - [`chunkStart`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#chunkstart)
 - [`requiredChunkContents`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents)

#### Inherited from

[`AllOptions`](../namespaces/StreamingOptions/interfaces/AllOptions.md).[`chunkEnd`](../namespaces/StreamingOptions/interfaces/AllOptions.md#chunkend)

***

### anyLastChunkEnd?

```ts
optional anyLastChunkEnd: boolean;
```

Defined in: common/public-dependent.ts:5280

Indicates if the very last chunk to processed can have
a sequence of characters or bytes other than those specified by
[`chunkEnd`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#chunkend).

#### Default

```ts
false
```

#### See

 - [`chunkEnd`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#chunkend)
 - [`anyFirstChunkStart`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#anyfirstchunkstart)

#### Inherited from

[`AllOptions`](../namespaces/StreamingOptions/interfaces/AllOptions.md).[`anyLastChunkEnd`](../namespaces/StreamingOptions/interfaces/AllOptions.md#anylastchunkend)

***

### allowOnlyChunkEnd?

```ts
optional allowOnlyChunkEnd: boolean;
```

Defined in: common/public-dependent.ts:5281

#### Inherited from

[`AllOptions`](../namespaces/StreamingOptions/interfaces/AllOptions.md).[`allowOnlyChunkEnd`](../namespaces/StreamingOptions/interfaces/AllOptions.md#allowonlychunkend)

***

### requiredChunkContents?

```ts
optional requiredChunkContents: MatchTarget<Contents>;
```

Defined in: common/public-dependent.ts:5293

A [`string`, `Buffer`, or regular expression](../../Types/type-aliases/MatchTarget.md)
corresponding to a required segment within each chunk to be processed.

Can be combined with [`chunkStart`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#chunkstart)
and/or [`chunkEnd`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#chunkend).

#### See

 - [`chunkStart`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#chunkstart)
 - [`chunkEnd`](../namespaces/StreamingOptions/interfaces/ContentOptions.md#chunkend)

#### Inherited from

[`AllOptions`](../namespaces/StreamingOptions/interfaces/AllOptions.md).[`requiredChunkContents`](../namespaces/StreamingOptions/interfaces/AllOptions.md#requiredchunkcontents)
