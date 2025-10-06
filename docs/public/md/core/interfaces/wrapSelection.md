[**gulp-transform-file v0.0.1**](../../README.md)

***

[gulp-transform-file](../../modules.md) / [core](../README.md) / wrapSelection

# Interface: wrapSelection()

Defined in: core/index.ts:2781

Wrap one or more substrings within each file
passing through the stream with the specified `string`
or the `string` returned by the designed handler function.

This is an implementation overload of this function,
which is provided for the convenience of being able
to pass either a `string` or [callback function](../namespaces/Types/type-aliases/InjectedContentsHandler.md) 
to this function without having to explicitly cast to one or the other.
See the other function overloads for more information
about the different ways this function can be used.

To wrap the contents of files passing through
the stream, use [`wrapContents()`](wrapContents.md).

To inject data into only the beginning or end
of matching segments within each file passing through the stream,
use [`insertBefore()`](insertBefore.md) or [`insertAfter()`](insertAfter.md).

## Example

**Original File (`foobarbaz.txt`):**
```txt
foo
bar
baz
```

**TypeScript / JavaScript:**
```ts
gulp.src("path/to/src")
    .pipe(wrapSelection("foo", "_"))
    .pipe(wrapSelection(
        /\w+/,
        (match, target, file) => (match.startsWith("ba") ? "*" : "")
    ))
    .dest("path/to/dest");
```

**Resulting File (`output/foobarbaz.txt`):**
```txt
_foo_
*bar*
*baz*
```

## See

 - [`insertBefore()`](insertBefore.md)
 - [`insertAfter()`](insertAfter.md)
 - [`wrapContents()`](wrapContents.md)
 - aliases.wrap \`wrap()\`
 - aliases.wrapAllSelections \`wrapAllSelections()\`

## Extends

- `TransformationFunction`\<`"wrapSelection"`\>

## Call Signature

```ts
wrapSelection<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT>(
   target, 
   data, 
   options?): ReadWriteStream;
```

Defined in: core/index.ts:2893

Wrap one or more segments within the contents of the files
passing through the stream with the specified `data`.

To wrap the contents of files passing through
the stream, use [`wrapContents()`](wrapContents.md).

To inject data into only the beginning or end
of matching segments within each file passing through the stream,
use [`insertBefore()`](insertBefore.md) or [`insertAfter()`](insertAfter.md).

### Type Parameters

#### ContentTypeT

`ContentTypeT` *extends* 
  \| `undefined`
  \| [`OptionValue`](../namespaces/Types/namespaces/ContentType/type-aliases/OptionValue.md) = `undefined`

The type of the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             inferred from the `options` argument, if applicable.

#### ContentsT

`ContentsT` *extends* 
  \| `string`
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\> = [`Contents`](../namespaces/Types/type-aliases/Contents.md)\<`ContentTypeT`\>

The type of [Contents](../namespaces/Types/type-aliases/Contents.md) being used to represent the contents
                             of the files being transformed, which is inferred from `ContentTypeT`.

#### TargetT

`TargetT` *extends* 
  \| `string`
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>
  \| [`TargetList`](../namespaces/Types/namespaces/MatchTarget/type-aliases/TargetList.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\> = [`MatchTarget`](../namespaces/Types/type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

The type of the `target` argument, which is constrained by the type of `ContentsT`.

#### ChunkBehaviorT

`ChunkBehaviorT` *extends* [`ChunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md) = [`DEFAULT`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md#default)

The type of the [`chunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/interfaces/BasicOptions.md#chunkbehavior)
                             option inferred from the `options` argument, if applicable.

### Parameters

#### target

`TargetT`

The targeted segment(s) to search for.

                             When a targeted segment is [directly specified](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTarget.md),
                             attempts to search for an exact match of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer). If a `string` target is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of the
                             `string`, ignoring its case.
                         
                             When a [list of targets](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTargetList.md) is specified,
                             attempts to search for an exact match of *any* of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) values. If a list of `string` targets is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of any of the
                             specified `string` values, ignoring their case.
                         
                             When a [RegExp](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp) object is specified, attempts to search for segments
                             matching the specified pattern. Note that all of the following regex
                             flags are optional and will be automatically added if they are not
                             included in the specified regular expression:
                             - [Global (`g`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)
                               (when the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option is
                               not set to `1`)
                             - [Case-Insensitive (`i`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)
                               (if the [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                               option is used)
                             - [Include Indices (`d`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices)
 
                             The number of matches that the specified `target` can make in each
                             file passing through the Gulp stream is determined by
                             the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option.

#### data

[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>

A `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing the data
                             to wrap each of the segments matching the
                             specified `target` with.
     
                             The type of data required for this argument is determined by
                             the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             and (if set to `'auto'`), the
                             [`contentTypeHandler`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                             and [`fileExtensionContentTypes`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                             options.

#### options?

InsertionOptions\<ContentTypeT, BaseContents\<ContentsT\>, TargetT, ChunkBehaviorT\> & \{ ...; \}

[Options](../namespaces/Configuration/type-aliases/InsertionOptions.md) used to customize
                             and control the behavior of the transformation.

### Returns

[`ReadWriteStream`](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/5e16e2c79558b7a3e0624bac842666bf2528198e/types/node/globals.d.ts#L225)

### Example

**Original File (`src/foobarbaz.txt`):**
```txt
foo
bar
baz
```

**TypeScript / JavaScript:**
```ts
import { wrapSelection } from "gulp-transform-file/core";
import { pipeline } from "node:stream/promises";
import gulp from "gulp";

// Using the recommended pattern
export default () => pipeline(
   gulp.src("src/foobar.txt"),
   wrapSelection("foo", "_"),
   gulp.dest("dist")
);

// Using the classic Gulp pattern
export default (cb) => gulp.src("src/foobar.txt")
   .pipe(wrapSelection("foo", "_"))
   .on("error", cb)
   .dest("dist")
   .on("finish", cb);
```

**Resulting File (`dist/foobarbaz.txt`):**
```txt
_foo_
bar
baz
```

### See

 - [`insertBefore()`](insertBefore.md)
 - [`insertAfter()`](insertAfter.md)
 - [`wrapContents()`](wrapContents.md)

## Call Signature

```ts
wrapSelection<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT>(
   target, 
   handler, 
   options?): ReadWriteStream;
```

Defined in: core/index.ts:3046

Wrap one or more matching segments within the contents of the files
passing through the stream with the data returned by the
specified `handler` function.

To wrap the contents of files passing through
the stream, use [`wrapContents()`](wrapContents.md).

To inject data into only the beginning or end
of matching segments within each file passing through the stream,
use [`insertBefore()`](insertBefore.md) or [`insertAfter()`](insertAfter.md).

### Type Parameters

#### ContentTypeT

`ContentTypeT` *extends* 
  \| `undefined`
  \| [`OptionValue`](../namespaces/Types/namespaces/ContentType/type-aliases/OptionValue.md) = `undefined`

The type of the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             inferred from the `options` argument, if applicable.

#### ContentsT

`ContentsT` *extends* 
  \| `string`
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\> = [`Contents`](../namespaces/Types/type-aliases/Contents.md)\<`ContentTypeT`\>

The type of [Contents](../namespaces/Types/type-aliases/Contents.md) being used to represent the contents
                             of the files being transformed, which is inferred from `ContentTypeT`.

#### TargetT

`TargetT` *extends* 
  \| `string`
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>
  \| [`TargetList`](../namespaces/Types/namespaces/MatchTarget/type-aliases/TargetList.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\> = [`MatchTarget`](../namespaces/Types/type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

The type of the `target` argument, which is constrained by the type of `ContentsT`.

#### ChunkBehaviorT

`ChunkBehaviorT` *extends* [`ChunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md) = [`DEFAULT`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md#default)

The type of the [`chunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/interfaces/BasicOptions.md#chunkbehavior)
                             option inferred from the `options` argument, if applicable.

### Parameters

#### target

`TargetT`

The targeted segment(s) to search for.

                             When a targeted segment is [directly specified](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTarget.md),
                             attempts to search for an exact match of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer). If a `string` target is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of the
                             `string`, ignoring its case.
                         
                             When a [list of targets](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTargetList.md) is specified,
                             attempts to search for an exact match of *any* of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) values. If a list of `string` targets is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of any of the
                             specified `string` values, ignoring their case.
                         
                             When a [RegExp](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp) object is specified, attempts to search for segments
                             matching the specified pattern. Note that all of the following regex
                             flags are optional and will be automatically added if they are not
                             included in the specified regular expression:
                             - [Global (`g`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)
                               (when the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option is
                               not set to `1`)
                             - [Case-Insensitive (`i`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)
                               (if the [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                               option is used)
                             - [Include Indices (`d`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices)
 
                             The number of matches that the specified `target` can make in each
                             file passing through the Gulp stream is determined by
                             the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option.

#### handler

[`InsertedContentsHandler`](../namespaces/Types/type-aliases/InsertedContentsHandler.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, `TargetT`\>

A [function](../namespaces/Types/type-aliases/InsertedContentsHandler.md) that
                             returns a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing the
                             data to wrap each of the segments matching the
                             specified `target` with.
     
                             The handler function is called for every matching segment (up until the number
                             of matches specified by [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit)) within each file
                             that passes through the stream (unless a [`fileFilter`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
                             has been specified). If an asynchronous handler function is provided,
                             it will automatically be `await`ed.

                             The type of data that has to be returned by the handler function
                             is determined by the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             and (if set to `'auto'`), the
                             [`contentTypeHandler`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                             and [`fileExtensionContentTypes`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                             options.

                             Returning a falsy value (such as `false`, an empty `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer),
                             or not returning anything at all) will cause no data to be inserted around
                             the matching segment within the contents of the current file being processed.
                             This can be useful for conditionally applying transformations and
                             filtering out specific matches and/or files from being modified. However, you can
                             also use the [`fileFilter`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter) and
                             [`matchFilter`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#matchfilter) options
                             to achieve the same effect.

                             Despite the contents of the matching segment being passed
                             to the handler function as part of the first argument, you should only
                             return the data you want to wrap the matching segment within
                             the contents of the current file being transformed with, and you do **not**
                             need to return the matching segment from the handler function.

#### options?

InsertionOptions\<ContentTypeT, BaseContents\<ContentsT\>, TargetT, ChunkBehaviorT\> & \{ ...; \}

[Options](../namespaces/Configuration/type-aliases/InsertionOptions.md) used to customize
                             and control the behavior of the transformation.

### Returns

[`ReadWriteStream`](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/5e16e2c79558b7a3e0624bac842666bf2528198e/types/node/globals.d.ts#L225)

### Example

**Original File (`src/foobarbaz.txt`):**
```txt
foo
bar
baz
```

**TypeScript / JavaScript:**
```ts
import { wrapSelection } from "gulp-transform-file/core";
import { pipeline } from "node:stream/promises";
import gulp from "gulp";

// Using the recommended pattern
export default () => pipeline(
   gulp.src("src/foobar.txt"),
   wrapSelection(
      /\w+/,
      (match, target, file, chunk) => (match.startsWith("ba") ? "*" : "_")
   ),
   gulp.dest("dist")
);

// Using the classic Gulp pattern
export default (cb) => gulp.src("src/foobar.txt")
   .pipe(wrapSelection(
      /\w+/,
      (match, target, file, chunk) => (match.startsWith("ba") ? "*" : "_")
   ))
   .on("error", cb)
   .dest("dist")
   .on("finish", cb);
```

**Resulting File (`output/foobar.txt`):**
```txt
_foo_
*bar*
*baz*
```

### See

 - [`insertBefore()`](insertBefore.md)
 - [`insertAfter()`](insertAfter.md)
 - [`wrapContents()`](wrapContents.md)

## Call Signature

```ts
wrapSelection<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT>(
   target, 
   before, 
   after, 
   options?): ReadWriteStream;
```

Defined in: core/index.ts:3182

Wrap one or more matching segments within the contents
of the files passing through the stream with the specified
`before` and `after` data.

To wrap the contents of files passing through
the stream, use [`wrapContents()`](wrapContents.md).

To inject data into only the beginning or end
of matching segments within each file passing through the stream,
use [`insertBefore()`](insertBefore.md) or [`insertAfter()`](insertAfter.md).

### Type Parameters

#### ContentTypeT

`ContentTypeT` *extends* 
  \| `undefined`
  \| [`OptionValue`](../namespaces/Types/namespaces/ContentType/type-aliases/OptionValue.md) = `undefined`

The type of the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             inferred from the `options` argument, if applicable.

#### ContentsT

`ContentsT` *extends* 
  \| `string`
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\> = [`Contents`](../namespaces/Types/type-aliases/Contents.md)\<`ContentTypeT`\>

The type of [Contents](../namespaces/Types/type-aliases/Contents.md) being used to represent the contents
                             of the files being transformed, which is inferred from `ContentTypeT`.

#### TargetT

`TargetT` *extends* 
  \| `string`
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>
  \| [`TargetList`](../namespaces/Types/namespaces/MatchTarget/type-aliases/TargetList.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\> = [`MatchTarget`](../namespaces/Types/type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

The type of the `target` argument, which is constrained by the type of `ContentsT`.

#### ChunkBehaviorT

`ChunkBehaviorT` *extends* [`ChunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md) = [`DEFAULT`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md#default)

The type of the [`chunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/interfaces/BasicOptions.md#chunkbehavior)
                             option inferred from the `options` argument, if applicable.

### Parameters

#### target

`TargetT`

The targeted segment(s) to search for.

                             When a targeted segment is [directly specified](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTarget.md),
                             attempts to search for an exact match of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer). If a `string` target is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of the
                             `string`, ignoring its case.
                         
                             When a [list of targets](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTargetList.md) is specified,
                             attempts to search for an exact match of *any* of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) values. If a list of `string` targets is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of any of the
                             specified `string` values, ignoring their case.
                         
                             When a [RegExp](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp) object is specified, attempts to search for segments
                             matching the specified pattern. Note that all of the following regex
                             flags are optional and will be automatically added if they are not
                             included in the specified regular expression:
                             - [Global (`g`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)
                               (when the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option is
                               not set to `1`)
                             - [Case-Insensitive (`i`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)
                               (if the [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                               option is used)
                             - [Include Indices (`d`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices)

                             The number of matches that the specified `target` can make in each
                             file passing through the Gulp stream is determined by
                             the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option.

#### before

[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>

A `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing the data
                             to insert *before* each of the segments matching the
                             specified `target`.
     
                             The type of data required for this argument is determined by
                             the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             and (if set to `'auto'`), the
                             [`contentTypeHandler`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                             and [`fileExtensionContentTypes`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                             options.

#### after

[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>

A `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing the data
                             to insert *after* each of the segments matching the
                             specified `target`.

                             The type of data required for this argument is determined by
                             the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             and (if set to `'auto'`), the
                             [`contentTypeHandler`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                             and [`fileExtensionContentTypes`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                             options.

#### options?

InsertionOptions\<ContentTypeT, BaseContents\<ContentsT\>, TargetT, ChunkBehaviorT\> & \{ ...; \}

[Options](../namespaces/Configuration/type-aliases/InsertionOptions.md) used to customize
                             and control the behavior of the transformation.

### Returns

[`ReadWriteStream`](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/5e16e2c79558b7a3e0624bac842666bf2528198e/types/node/globals.d.ts#L225)

### Example

**Original File (`src/foobarbaz.txt`):**
```txt
foo
bar
baz
```

**TypeScript / JavaScript:**
```ts
import { wrapSelection } from "gulp-transform-file/core";
import { pipeline } from "node:stream/promises";
import gulp from "gulp";

// Using the recommended pattern
export default () => pipeline(
   gulp.src("src/foobar.txt"),
   wrapSelection("foo", "---> ", " <---")
   gulp.dest("dist")
);

// Using the classic Gulp pattern
export default (cb) => gulp.src("src/foobar.txt")
   .pipe(wrapSelection("foo", "---> ", " <---"))
   .on("error", cb)
   .dest("dist")
   .on("finish", cb);
```

**Resulting File (`output/foobar.txt`):**
```txt
---> foo <---
bar
baz
```

### See

 - [`insertBefore()`](insertBefore.md)
 - [`insertAfter()`](insertAfter.md)
 - [`wrapContents()`](wrapContents.md)

## Call Signature

```ts
wrapSelection<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT>(
   target, 
   before, 
   after, 
   options?): ReadWriteStream;
```

Defined in: core/index.ts:3350

Wrap one or more matching segments within the
contents of the files passing through the stream
with the data returned by the designated `before` handler
function and the specified `after` data.

To wrap the contents of files passing through
the stream, use [`wrapContents()`](wrapContents.md).

To inject data into only the beginning or end
of matching segments within each file passing through the stream,
use [`insertBefore()`](insertBefore.md) or [`insertAfter()`](insertAfter.md).

### Type Parameters

#### ContentTypeT

`ContentTypeT` *extends* 
  \| `undefined`
  \| [`OptionValue`](../namespaces/Types/namespaces/ContentType/type-aliases/OptionValue.md) = `undefined`

The type of the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             inferred from the `options` argument, if applicable.

#### ContentsT

`ContentsT` *extends* 
  \| `string`
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\> = [`Contents`](../namespaces/Types/type-aliases/Contents.md)\<`ContentTypeT`\>

The type of [Contents](../namespaces/Types/type-aliases/Contents.md) being used to represent the contents
                             of the files being transformed, which is inferred from `ContentTypeT`.

#### TargetT

`TargetT` *extends* 
  \| `string`
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>
  \| [`TargetList`](../namespaces/Types/namespaces/MatchTarget/type-aliases/TargetList.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\> = [`MatchTarget`](../namespaces/Types/type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

The type of the `target` argument, which is constrained by the type of `ContentsT`.

#### ChunkBehaviorT

`ChunkBehaviorT` *extends* [`ChunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md) = [`DEFAULT`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md#default)

The type of the [`chunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/interfaces/BasicOptions.md#chunkbehavior)
                             option inferred from the `options` argument, if applicable.

### Parameters

#### target

`TargetT`

The targeted segment(s) to search for.

                             When a targeted segment is [directly specified](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTarget.md),
                             attempts to search for an exact match of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer). If a `string` target is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of the
                             `string`, ignoring its case.
                         
                             When a [list of targets](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTargetList.md) is specified,
                             attempts to search for an exact match of *any* of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) values. If a list of `string` targets is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of any of the
                             specified `string` values, ignoring their case.
                         
                             When a [RegExp](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp) object is specified, attempts to search for segments
                             matching the specified pattern. Note that all of the following regex
                             flags are optional and will be automatically added if they are not
                             included in the specified regular expression:
                             - [Global (`g`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)
                               (when the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option is
                               not set to `1`)
                             - [Case-Insensitive (`i`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)
                               (if the [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                               option is used)
                             - [Include Indices (`d`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices)
 
                             The number of matches that the specified `target` can make in each
                             file passing through the Gulp stream is determined by
                             the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option.

#### before

[`InsertedContentsHandler`](../namespaces/Types/type-aliases/InsertedContentsHandler.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, `TargetT`\>

A [function](../namespaces/Types/type-aliases/InsertedContentsHandler.md) that
                             returns a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing the
                             data to insert *before* each of the segments matching the
                             specified `target`.
     
                             The handler function is called for every matching segment (up until the number
                             of matches specified by [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit)) within each file
                             that passes through the stream (unless a [`fileFilter`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
                             has been specified). If an asynchronous handler function is provided,
                             it will automatically be `await`ed.

                             The type of data that has to be returned by the handler function
                             is determined by the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             and (if set to `'auto'`), the
                             [`contentTypeHandler`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                             and [`fileExtensionContentTypes`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                             options.

                             Returning a falsy value (such as `false`, an empty `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer),
                             or not returning anything at all) will cause no data to be inserted before
                             the matching segment within the contents of the current file being processed.
                             This can be useful for conditionally applying transformations and
                             filtering out specific matches and/or files from being modified. However, you can
                             also often use the [`fileFilter`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter) and
                             [`matchFilter`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#matchfilter) options
                             to achieve the same effect.

                             Despite the contents of the matching segment being passed
                             to the handler function as part of the first argument, you should only
                             return the data you want to insert before the matching segment within
                             the contents of the current file being transformed, and you do **not**
                             need to return the matching segment from the handler function.

#### after

[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>

A `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing the data
                             to insert *after* each of the segments matching the
                             specified `target`.
     
                             The type of data required for this argument is determined by
                             the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             and (if set to `'auto'`), the
                             [`contentTypeHandler`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                             and [`fileExtensionContentTypes`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                             options.

#### options?

InsertionOptions\<ContentTypeT, BaseContents\<ContentsT\>, TargetT, ChunkBehaviorT\> & \{ ...; \}

[Options](../namespaces/Configuration/type-aliases/InsertionOptions.md) used to customize
                             and control the behavior of the transformation.

### Returns

[`ReadWriteStream`](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/5e16e2c79558b7a3e0624bac842666bf2528198e/types/node/globals.d.ts#L225)

### Example

**Original File (`src/foobarbaz.txt`):**
```txt
foo
bar
baz
```

**TypeScript / JavaScript:**
```ts
import { wrapSelection } from "gulp-transform-file/core";
import { pipeline } from "node:stream/promises";
import gulp from "gulp";

// Using the recommended pattern
export default () => pipeline(
   gulp.src("src/foobar.txt"),
   wrapSelection(
      /\w+/,
      (match, target, file, chunk) => (match.startsWith("ba") ? "+" : "-") + " ",
      " *"
   ),
   gulp.dest("dist")
);

// Using the classic Gulp pattern
export default (cb) => gulp.src("src/foobar.txt")
   .pipe(wrapSelection(
      /\w+/,
      (match, target, file, chunk) => (match.startsWith("ba") ? "+" : "-") + " ",
      " *"
   ))
   .on("error", cb)
   .dest("dist")
   .on("finish", cb);
```

**Resulting File (`output/foobar.txt`):**
```txt
- foo *
+ bar *
+ baz *
```

### See

 - [`insertBefore()`](insertBefore.md)
 - [`insertAfter()`](insertAfter.md)
 - [`wrapContents()`](wrapContents.md)

## Call Signature

```ts
wrapSelection<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT>(
   target, 
   before, 
   after, 
   options?): ReadWriteStream;
```

Defined in: core/index.ts:3517

Wrap one or more matching segments within the contents
of the files passing through the stream with the specified
`before` data and the data returned by the designated `after` handler function.

To wrap the contents of files passing through
the stream, use [`wrapContents()`](wrapContents.md).

To inject data into only the beginning or end
of matching segments within each file passing through the stream,
use [`insertBefore()`](insertBefore.md) or [`insertAfter()`](insertAfter.md).

### Type Parameters

#### ContentTypeT

`ContentTypeT` *extends* 
  \| `undefined`
  \| [`OptionValue`](../namespaces/Types/namespaces/ContentType/type-aliases/OptionValue.md) = `undefined`

The type of the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             inferred from the `options` argument, if applicable.

#### ContentsT

`ContentsT` *extends* 
  \| `string`
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\> = [`Contents`](../namespaces/Types/type-aliases/Contents.md)\<`ContentTypeT`\>

The type of [Contents](../namespaces/Types/type-aliases/Contents.md) being used to represent the contents
                             of the files being transformed, which is inferred from `ContentTypeT`.

#### TargetT

`TargetT` *extends* 
  \| `string`
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>
  \| [`TargetList`](../namespaces/Types/namespaces/MatchTarget/type-aliases/TargetList.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\> = [`MatchTarget`](../namespaces/Types/type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

The type of the `target` argument, which is constrained by the type of `ContentsT`.

#### ChunkBehaviorT

`ChunkBehaviorT` *extends* [`ChunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md) = [`DEFAULT`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md#default)

The type of the [`chunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/interfaces/BasicOptions.md#chunkbehavior)
                             option inferred from the `options` argument, if applicable.

### Parameters

#### target

`TargetT`

The targeted segment(s) to search for.

                             When a targeted segment is [directly specified](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTarget.md),
                             attempts to search for an exact match of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer). If a `string` target is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of the
                             `string`, ignoring its case.
                         
                             When a [list of targets](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTargetList.md) is specified,
                             attempts to search for an exact match of *any* of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) values. If a list of `string` targets is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of any of the
                             specified `string` values, ignoring their case.
                         
                             When a [RegExp](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp) object is specified, attempts to search for segments
                             matching the specified pattern. Note that all of the following regex
                             flags are optional and will be automatically added if they are not
                             included in the specified regular expression:
                             - [Global (`g`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)
                               (when the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option is
                               not set to `1`)
                             - [Case-Insensitive (`i`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)
                               (if the [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                               option is used)
                             - [Include Indices (`d`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices)
 
                             The number of matches that the specified `target` can make in each
                             file passing through the Gulp stream is determined by
                             the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option.

#### before

[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>

A `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing the data
                             to insert *before* each of the segments matching the
                             specified `target`.
     
                             The type of data required for this argument is determined by
                             the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             and (if set to `'auto'`), the
                             [`contentTypeHandler`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                             and [`fileExtensionContentTypes`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                             options.

#### after

[`InsertedContentsHandler`](../namespaces/Types/type-aliases/InsertedContentsHandler.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, `TargetT`\>

A [function](../namespaces/Types/type-aliases/InsertedContentsHandler.md) that
                             returns a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing the
                             data to insert *after* each of the segments matching the
                             specified `target`.
     
                             The handler function is called for every matching segment (up until the number
                             of matches specified by [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit)) within each file
                             that passes through the stream (unless a [`fileFilter`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
                             has been specified). If an asynchronous handler function is provided,
                             it will automatically be `await`ed.

                             The type of data that has to be returned by the handler function
                             is determined by the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             and (if set to `'auto'`), the
                             [`contentTypeHandler`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                             and [`fileExtensionContentTypes`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                             options.

                             Returning a falsy value (such as `false`, an empty `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer),
                             or not returning anything at all) will cause no data to be inserted after
                             the matching segment within the contents of the current file being processed.
                             This can be useful for conditionally applying transformations and
                             filtering out specific matches and/or files from being modified. However, you can
                             also often use the [`fileFilter`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter) and
                             [`matchFilter`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#matchfilter) options
                             to achieve the same effect.

                             Despite the contents of the matching segment being passed
                             to the handler function as part of the first argument, you should only
                             return the data you want to insert after the matching segment within
                             the contents of the current file being transformed, and you do **not**
                             need to return the matching segment from the handler function.

#### options?

InsertionOptions\<ContentTypeT, BaseContents\<ContentsT\>, TargetT, ChunkBehaviorT\> & \{ ...; \}

[Options](../namespaces/Configuration/type-aliases/InsertionOptions.md) used to customize
                             and control the behavior of the transformation.

### Returns

[`ReadWriteStream`](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/5e16e2c79558b7a3e0624bac842666bf2528198e/types/node/globals.d.ts#L225)

### Example

**Original File (`src/foobarbaz.txt`):**
```txt
foo
bar
baz
```

**TypeScript / JavaScript:**
```ts
import { wrapSelection } from "gulp-transform-file/core";
import { pipeline } from "node:stream/promises";
import gulp from "gulp";

// Using the recommended pattern
export default () => pipeline(
   gulp.src("src/foobar.txt"),
   wrapSelection(
      /\w+/,
      "* ",
      (match, target, file, chunk) => " " + (match.startsWith("ba") ? "+" : "-"),
   ),
   gulp.dest("dist")
);

// Using the classic Gulp pattern
export default (cb) => gulp.src("src/foobar.txt")
   .pipe(wrapSelection(
      /\w+/,
      "* ",
      (match, target, file, chunk) => " " + (match.startsWith("ba") ? "+" : "-")
   ))
   .on("error", cb)
   .dest("dist")
   .on("finish", cb);
```

**Resulting File (`output/foobar.txt`):**
```txt
* foo -
* bar +
* baz +
```

### See

 - [`insertBefore()`](insertBefore.md)
 - [`insertAfter()`](insertAfter.md)
 - [`wrapContents()`](wrapContents.md)

## Call Signature

```ts
wrapSelection<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT>(
   target, 
   before, 
   after, 
   options?): ReadWriteStream;
```

Defined in: core/index.ts:3706

Wrap one or more matching segments within the contents of
the files passing through the stream with the data returned by the
specified `before` and `after` handler functions.

To wrap the contents of files passing through
the stream, use [`wrapContents()`](wrapContents.md).

To inject data into only the beginning or end
of matching segments within each file passing through the stream,
use [`insertBefore()`](insertBefore.md) or [`insertAfter()`](insertAfter.md).

### Type Parameters

#### ContentTypeT

`ContentTypeT` *extends* 
  \| `undefined`
  \| [`OptionValue`](../namespaces/Types/namespaces/ContentType/type-aliases/OptionValue.md) = `undefined`

The type of the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             inferred from the `options` argument, if applicable.

#### ContentsT

`ContentsT` *extends* 
  \| `string`
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\> = [`Contents`](../namespaces/Types/type-aliases/Contents.md)\<`ContentTypeT`\>

The type of [Contents](../namespaces/Types/type-aliases/Contents.md) being used to represent the contents
                             of the files being transformed, which is inferred from `ContentTypeT`.

#### TargetT

`TargetT` *extends* 
  \| `string`
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>
  \| [`TargetList`](../namespaces/Types/namespaces/MatchTarget/type-aliases/TargetList.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\> = [`MatchTarget`](../namespaces/Types/type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

The type of the `target` argument, which is constrained by the type of `ContentsT`.

#### ChunkBehaviorT

`ChunkBehaviorT` *extends* [`ChunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md) = [`DEFAULT`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md#default)

The type of the [`chunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/interfaces/BasicOptions.md#chunkbehavior)
                             option inferred from the `options` argument, if applicable.

### Parameters

#### target

`TargetT`

The targeted segment(s) to search for.

                             When a targeted segment is [directly specified](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTarget.md),
                             attempts to search for an exact match of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer). If a `string` target is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of the
                             `string`, ignoring its case.
                         
                             When a [list of targets](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTargetList.md) is specified,
                             attempts to search for an exact match of *any* of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) values. If a list of `string` targets is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of any of the
                             specified `string` values, ignoring their case.
                         
                             When a [RegExp](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp) object is specified, attempts to search for segments
                             matching the specified pattern. Note that all of the following regex
                             flags are optional and will be automatically added if they are not
                             included in the specified regular expression:
                             - [Global (`g`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)
                               (when the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option is
                               not set to `1`)
                             - [Case-Insensitive (`i`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)
                               (if the [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                               option is used)
                             - [Include Indices (`d`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices)
 
                             The number of matches that the specified `target` can make in each
                             file passing through the Gulp stream is determined by
                             the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option.

#### before

[`InsertedContentsHandler`](../namespaces/Types/type-aliases/InsertedContentsHandler.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, `TargetT`\>

A [function](../namespaces/Types/type-aliases/InsertedContentsHandler.md) that
                             returns a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing the
                             data to insert *before* each of the segments matching the
                             specified `target`.
     
                             The handler function is called for every matching segment (up until the number
                             of matches specified by [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit)) within each file
                             that passes through the stream (unless a [`fileFilter`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
                             has been specified). If an asynchronous handler function is provided,
                             it will automatically be `await`ed.

                             The type of data that has to be returned by the handler function
                             is determined by the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             and (if set to `'auto'`), the
                             [`contentTypeHandler`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                             and [`fileExtensionContentTypes`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                             options.

                             Returning a falsy value (such as `false`, an empty `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer),
                             or not returning anything at all) will cause no data to be inserted before
                             the matching segment within the contents of the current file being processed.
                             This can be useful for conditionally applying transformations and
                             filtering out specific matches and/or files from being modified. However, you can
                             also often use the [`fileFilter`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter) and
                             [`matchFilter`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#matchfilter) options
                             to achieve the same effect.

                             Despite the contents of the matching segment being passed
                             to the handler function as part of the first argument, you should only
                             return the data you want to insert before the matching segment within
                             the contents of the current file being transformed, and you do **not**
                             need to return the matching segment from the handler function.

#### after

[`InsertedContentsHandler`](../namespaces/Types/type-aliases/InsertedContentsHandler.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, `TargetT`\>

A [function](../namespaces/Types/type-aliases/InsertedContentsHandler.md) that
                             returns a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing the
                             data to insert *after* each of the segments matching the
                             specified `target`.
     
                             The handler function is called for every matching segment (up until the number
                             of matches specified by [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit)) within each file
                             that passes through the stream (unless a [`fileFilter`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
                             has been specified). If an asynchronous handler function is provided,
                             it will automatically be `await`ed.

                             The type of data that has to be returned by the handler function
                             is determined by the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             and (if set to `'auto'`), the
                             [`contentTypeHandler`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                             and [`fileExtensionContentTypes`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                             options.

                             Returning a falsy value (such as `false`, an empty `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer),
                             or not returning anything at all) will cause no data to be inserted after
                             the matching segment within the contents of the current file being processed.
                             This can be useful for conditionally applying transformations and
                             filtering out specific matches and/or files from being modified. However, you can
                             also often use the [`fileFilter`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter) and
                             [`matchFilter`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#matchfilter) options
                             to achieve the same effect.

                             Despite the contents of the matching segment being passed
                             to the handler function as part of the first argument, you should only
                             return the data you want to insert after the matching segment within
                             the contents of the current file being transformed, and you do **not**
                             need to return the matching segment from the handler function.

#### options?

InsertionOptions\<ContentTypeT, BaseContents\<ContentsT\>, TargetT, ChunkBehaviorT\> & \{ ...; \}

[Options](../namespaces/Configuration/type-aliases/InsertionOptions.md) used to customize
                             and control the behavior of the transformation.

### Returns

[`ReadWriteStream`](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/5e16e2c79558b7a3e0624bac842666bf2528198e/types/node/globals.d.ts#L225)

### Example

**Original File (`src/foobarbaz.txt`):**
```txt
foo
bar
baz
```

**TypeScript / JavaScript:**
```ts
import { wrapSelection } from "gulp-transform-file/core";
import { pipeline } from "node:stream/promises";
import gulp from "gulp";

// Using the recommended pattern
export default () => pipeline(
   gulp.src("src/foobar.txt"),
   wrapSelection(
      /\w+/,
      (match, target, file, chunk) => (match.startsWith("ba") ? "+" : "-") + " ",
      (match, target, file, chunk) => " " + (match.startsWith("ba") ? "+" : "-")
   ),
   gulp.dest("dist")
);

// Using the classic Gulp pattern
export default (cb) => gulp.src("src/foobar.txt")
   .pipe(wrapSelection(
      /\w+/,
      (match, target, file, chunk) => (match.startsWith("ba") ? "+" : "-") + " ",
      (match, target, file, chunk) => " " + (match.startsWith("ba") ? "+" : "-")
   ))
   .on("error", cb)
   .dest("dist")
   .on("finish", cb);
```

**Resulting File (`output/foobar.txt`):**
```txt
- foo -
+ bar +
+ baz +
```

### See

 - [`insertBefore()`](insertBefore.md)
 - [`insertAfter()`](insertAfter.md)
 - [`wrapContents()`](wrapContents.md)

## Call Signature

```ts
wrapSelection<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT>(matchMap, options?): ReadWriteStream;
```

Defined in: core/index.ts:3842

Wrap one or more segments within the contents of the files
passing through the stream with the corresponding data.

To wrap the contents of files passing through
the stream, use [`wrapContents()`](wrapContents.md).

To inject data into only the beginning or end
of matching segments within each file passing through the stream,
use [`insertBefore()`](insertBefore.md) or [`insertAfter()`](insertAfter.md).

### Type Parameters

#### ContentTypeT

`ContentTypeT` *extends* 
  \| `undefined`
  \| [`OptionValue`](../namespaces/Types/namespaces/ContentType/type-aliases/OptionValue.md) = `undefined`

The type of the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option
                             inferred from the `options` argument, if applicable.

#### ContentsT

`ContentsT` *extends* 
  \| `string`
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\> = [`Contents`](../namespaces/Types/type-aliases/Contents.md)\<`ContentTypeT`\>

The type of [Contents](../namespaces/Types/type-aliases/Contents.md) being used to represent the contents
                             of the files being transformed, which is inferred from `ContentTypeT`.

#### TargetT

`TargetT` *extends* 
  \| `string`
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>
  \| [`TargetList`](../namespaces/Types/namespaces/MatchTarget/type-aliases/TargetList.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\> = [`MatchTarget`](../namespaces/Types/type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Types/namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

The type of the `target` argument, which is constrained by the type of `ContentsT`.

#### ChunkBehaviorT

`ChunkBehaviorT` *extends* [`ChunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md) = [`DEFAULT`](../namespaces/Configuration/namespaces/StreamingOptions/enumerations/ChunkBehavior.md#default)

The type of the [`chunkBehavior`](../namespaces/Configuration/namespaces/StreamingOptions/interfaces/BasicOptions.md#chunkbehavior)
                             option inferred from the `options` argument, if applicable.

### Parameters

#### matchMap

[`WrapMatchTransformationMap`](../namespaces/Types/classes/WrapMatchTransformationMap.md)\<`ContentsT`\>

A [map](../namespaces/Types/classes/WrapMatchTransformationMap.md) of [MatchTarget](../namespaces/Types/type-aliases/MatchTarget.md)s to the corresponding
                             `string`(s) or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)(s) to wrap the matching segments with.

                             Each [match target](../namespaces/Types/type-aliases/MatchTarget.md) can be associated with a single
                             `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to wrap the associated matches with,
                             or an array containing exactly **two** `string` or `Buffer`
                             values corresponding to the data being inserted before and
                             after the associated matches.

                             The type of data required for this argument is determined by
                             the [`contentType`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option

                             and (if set to `'auto'`), the
                             [`contentTypeHandler`](../namespaces/Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                             and [`fileExtensionContentTypes`](../namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                             options.

                             When a targeted segment is [directly specified](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTarget.md),
                             attempts to search for an exact match of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer). If a `string` target is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of the
                             `string`, ignoring its case.
                         
                             When a [list of targets](../namespaces/Types/namespaces/MatchTarget/type-aliases/DirectTargetList.md) is specified,
                             attempts to search for an exact match of *any* of the specified `string`
                             or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) values. If a list of `string` targets is specified and the
                             [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                             option is used, attempts to search for an exact match of any of the
                             specified `string` values, ignoring their case.
                         
                             When a [RegExp](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp) object is specified, attempts to search for segments
                             matching the specified pattern. Note that all of the following regex
                             flags are optional and will be automatically added if they are not
                             included in the specified regular expression:
                             - [Global (`g`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)
                               (when the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option is
                               not set to `1`)
                             - [Case-Insensitive (`i`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)
                               (if the [`caseInsensitive`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive)
                               option is used)
                             - [Include Indices (`d`)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices)
 
                             The number of matches that each specified target can make
                             in each file passing through the Gulp stream is determined
                             by the [`limit`](../namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option.

#### options?

InsertionOptions\<ContentTypeT, BaseContents\<ContentsT\>, TargetT, ChunkBehaviorT\> & \{ ...; \}

[Options](../namespaces/Configuration/type-aliases/InsertionOptions.md) used to customize
                             and control the behavior of the transformation.

### Returns

[`ReadWriteStream`](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/5e16e2c79558b7a3e0624bac842666bf2528198e/types/node/globals.d.ts#L225)

### Example

**Original File (`src/foobarbaz.txt`):**
```txt
foo
bar
baz
```

**TypeScript / JavaScript:**
```ts
import { wrapSelection } from "gulp-transform-file/core";
import { pipeline } from "node:stream/promises";
import gulp from "gulp";

// Using the recommended pattern
export default () => pipeline(
   gulp.src("src/foobar.txt"),
   wrapSelection(new Map([
      ["foo", "_"],
      [["bar", "baz"], "*"],
   ])),
   gulp.dest("dist")
);

// Using the classic Gulp pattern
export default (cb) => gulp.src("src/foobar.txt")
   .pipe(wrapSelection(new Map([
      ["foo", "_"],
      [["bar", "baz"], "*"],
   ])))
   .on("error", cb)
   .dest("dist")
   .on("finish", cb);
```

**Resulting File (`dist/foobarbaz.txt`):**
```txt
_foo_
*bar*
*baz*
```

### See

 - [`insertBefore()`](insertBefore.md)
 - [`insertAfter()`](insertAfter.md)
 - [`wrapContents()`](wrapContents.md)

## Methods

### addListener()

```ts
addListener<K>(eventName, listener): this;
```

Defined in: ../node\_modules/@types/node/events.d.ts:596

Alias for `emitter.on(eventName, listener)`.

#### Type Parameters

##### K

`K`

#### Parameters

##### eventName

[`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) | `K`

##### listener

`K` *extends* [`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) ? [`TransformationEventMap`](../namespaces/Events/type-aliases/TransformationEventMap.md)\<`"wrapSelection"`\>\[`K`\<`K`\>\] *extends* `unknown`[] ? (...`args`) => `void` : `never` : `never`

#### Returns

`this`

#### Since

v0.1.26

#### Inherited from

```ts
TransformationFunction.addListener
```

***

### on()

```ts
on<K>(eventName, listener): this;
```

Defined in: ../node\_modules/@types/node/events.d.ts:628

Adds the `listener` function to the end of the listeners array for the event
named `eventName`. No checks are made to see if the `listener` has already
been added. Multiple calls passing the same combination of `eventName` and
`listener` will result in the `listener` being added, and called, multiple times.

```js
server.on('connection', (stream) => {
  console.log('someone connected!');
});
```

Returns a reference to the `EventEmitter`, so that calls can be chained.

By default, event listeners are invoked in the order they are added. The `emitter.prependListener()` method can be used as an alternative to add the
event listener to the beginning of the listeners array.

```js
import { EventEmitter } from 'node:events';
const myEE = new EventEmitter();
myEE.on('foo', () => console.log('a'));
myEE.prependListener('foo', () => console.log('b'));
myEE.emit('foo');
// Prints:
//   b
//   a
```

#### Type Parameters

##### K

`K`

#### Parameters

##### eventName

The name of the event.

[`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) | `K`

##### listener

`K` *extends* [`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) ? [`TransformationEventMap`](../namespaces/Events/type-aliases/TransformationEventMap.md)\<`"wrapSelection"`\>\[`K`\<`K`\>\] *extends* `unknown`[] ? (...`args`) => `void` : `never` : `never`

The callback function

#### Returns

`this`

#### Since

v0.1.101

#### Inherited from

```ts
TransformationFunction.on
```

***

### once()

```ts
once<K>(eventName, listener): this;
```

Defined in: ../node\_modules/@types/node/events.d.ts:658

Adds a **one-time** `listener` function for the event named `eventName`. The
next time `eventName` is triggered, this listener is removed and then invoked.

```js
server.once('connection', (stream) => {
  console.log('Ah, we have our first user!');
});
```

Returns a reference to the `EventEmitter`, so that calls can be chained.

By default, event listeners are invoked in the order they are added. The `emitter.prependOnceListener()` method can be used as an alternative to add the
event listener to the beginning of the listeners array.

```js
import { EventEmitter } from 'node:events';
const myEE = new EventEmitter();
myEE.once('foo', () => console.log('a'));
myEE.prependOnceListener('foo', () => console.log('b'));
myEE.emit('foo');
// Prints:
//   b
//   a
```

#### Type Parameters

##### K

`K`

#### Parameters

##### eventName

The name of the event.

[`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) | `K`

##### listener

`K` *extends* [`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) ? [`TransformationEventMap`](../namespaces/Events/type-aliases/TransformationEventMap.md)\<`"wrapSelection"`\>\[`K`\<`K`\>\] *extends* `unknown`[] ? (...`args`) => `void` : `never` : `never`

The callback function

#### Returns

`this`

#### Since

v0.3.0

#### Inherited from

```ts
TransformationFunction.once
```

***

### removeListener()

```ts
removeListener<K>(eventName, listener): this;
```

Defined in: ../node\_modules/@types/node/events.d.ts:741

Removes the specified `listener` from the listener array for the event named `eventName`.

```js
const callback = (stream) => {
  console.log('someone connected!');
};
server.on('connection', callback);
// ...
server.removeListener('connection', callback);
```

`removeListener()` will remove, at most, one instance of a listener from the
listener array. If any single listener has been added multiple times to the
listener array for the specified `eventName`, then `removeListener()` must be
called multiple times to remove each instance.

Once an event is emitted, all listeners attached to it at the
time of emitting are called in order. This implies that any `removeListener()` or `removeAllListeners()` calls _after_ emitting and _before_ the last listener finishes execution
will not remove them from`emit()` in progress. Subsequent events behave as expected.

```js
import { EventEmitter } from 'node:events';
class MyEmitter extends EventEmitter {}
const myEmitter = new MyEmitter();

const callbackA = () => {
  console.log('A');
  myEmitter.removeListener('event', callbackB);
};

const callbackB = () => {
  console.log('B');
};

myEmitter.on('event', callbackA);

myEmitter.on('event', callbackB);

// callbackA removes listener callbackB but it will still be called.
// Internal listener array at time of emit [callbackA, callbackB]
myEmitter.emit('event');
// Prints:
//   A
//   B

// callbackB is now removed.
// Internal listener array [callbackA]
myEmitter.emit('event');
// Prints:
//   A
```

Because listeners are managed using an internal array, calling this will
change the position indices of any listener registered _after_ the listener
being removed. This will not impact the order in which listeners are called,
but it means that any copies of the listener array as returned by
the `emitter.listeners()` method will need to be recreated.

When a single function has been added as a handler multiple times for a single
event (as in the example below), `removeListener()` will remove the most
recently added instance. In the example the `once('ping')` listener is removed:

```js
import { EventEmitter } from 'node:events';
const ee = new EventEmitter();

function pong() {
  console.log('pong');
}

ee.on('ping', pong);
ee.once('ping', pong);
ee.removeListener('ping', pong);

ee.emit('ping');
ee.emit('ping');
```

Returns a reference to the `EventEmitter`, so that calls can be chained.

#### Type Parameters

##### K

`K`

#### Parameters

##### eventName

[`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) | `K`

##### listener

`K` *extends* [`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) ? [`TransformationEventMap`](../namespaces/Events/type-aliases/TransformationEventMap.md)\<`"wrapSelection"`\>\[`K`\<`K`\>\] *extends* `unknown`[] ? (...`args`) => `void` : `never` : `never`

#### Returns

`this`

#### Since

v0.1.26

#### Inherited from

```ts
TransformationFunction.removeListener
```

***

### off()

```ts
off<K>(eventName, listener): this;
```

Defined in: ../node\_modules/@types/node/events.d.ts:746

Alias for `emitter.removeListener()`.

#### Type Parameters

##### K

`K`

#### Parameters

##### eventName

[`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) | `K`

##### listener

`K` *extends* [`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) ? [`TransformationEventMap`](../namespaces/Events/type-aliases/TransformationEventMap.md)\<`"wrapSelection"`\>\[`K`\<`K`\>\] *extends* `unknown`[] ? (...`args`) => `void` : `never` : `never`

#### Returns

`this`

#### Since

v10.0.0

#### Inherited from

```ts
TransformationFunction.off
```

***

### removeAllListeners()

```ts
removeAllListeners(eventName?): this;
```

Defined in: ../node\_modules/@types/node/events.d.ts:757

Removes all listeners, or those of the specified `eventName`.

It is bad practice to remove listeners added elsewhere in the code,
particularly when the `EventEmitter` instance was created by some other
component or module (e.g. sockets or file streams).

Returns a reference to the `EventEmitter`, so that calls can be chained.

#### Parameters

##### eventName?

`unknown`

#### Returns

`this`

#### Since

v0.1.26

#### Inherited from

```ts
TransformationFunction.removeAllListeners
```

***

### setMaxListeners()

```ts
setMaxListeners(n): this;
```

Defined in: ../node\_modules/@types/node/events.d.ts:767

By default `EventEmitter`s will print a warning if more than `10` listeners are
added for a particular event. This is a useful default that helps finding
memory leaks. The `emitter.setMaxListeners()` method allows the limit to be
modified for this specific `EventEmitter` instance. The value can be set to `Infinity` (or `0`) to indicate an unlimited number of listeners.

Returns a reference to the `EventEmitter`, so that calls can be chained.

#### Parameters

##### n

`number`

#### Returns

`this`

#### Since

v0.3.5

#### Inherited from

```ts
TransformationFunction.setMaxListeners
```

***

### getMaxListeners()

```ts
getMaxListeners(): number;
```

Defined in: ../node\_modules/@types/node/events.d.ts:773

Returns the current max listener value for the `EventEmitter` which is either
set by `emitter.setMaxListeners(n)` or defaults to [EventEmitter.defaultMaxListeners](../namespaces/Events/classes/TransformationEventEmitter.md#defaultmaxlisteners).

#### Returns

`number`

#### Since

v1.0.0

#### Inherited from

```ts
TransformationFunction.getMaxListeners
```

***

### listeners()

```ts
listeners<K>(eventName): K extends TransformationEventName ? TransformationEventMap<"wrapSelection">[K<K>] extends unknown[] ? (...args) => void : never : never[];
```

Defined in: ../node\_modules/@types/node/events.d.ts:786

Returns a copy of the array of listeners for the event named `eventName`.

```js
server.on('connection', (stream) => {
  console.log('someone connected!');
});
console.log(util.inspect(server.listeners('connection')));
// Prints: [ [Function] ]
```

#### Type Parameters

##### K

`K`

#### Parameters

##### eventName

[`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) | `K`

#### Returns

`K` *extends* [`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) ? [`TransformationEventMap`](../namespaces/Events/type-aliases/TransformationEventMap.md)\<`"wrapSelection"`\>\[`K`\<`K`\>\] *extends* `unknown`[] ? (...`args`) => `void` : `never` : `never`[]

#### Since

v0.1.26

#### Inherited from

```ts
TransformationFunction.listeners
```

***

### rawListeners()

```ts
rawListeners<K>(eventName): K extends TransformationEventName ? TransformationEventMap<"wrapSelection">[K<K>] extends unknown[] ? (...args) => void : never : never[];
```

Defined in: ../node\_modules/@types/node/events.d.ts:817

Returns a copy of the array of listeners for the event named `eventName`,
including any wrappers (such as those created by `.once()`).

```js
import { EventEmitter } from 'node:events';
const emitter = new EventEmitter();
emitter.once('log', () => console.log('log once'));

// Returns a new Array with a function `onceWrapper` which has a property
// `listener` which contains the original listener bound above
const listeners = emitter.rawListeners('log');
const logFnWrapper = listeners[0];

// Logs "log once" to the console and does not unbind the `once` event
logFnWrapper.listener();

// Logs "log once" to the console and removes the listener
logFnWrapper();

emitter.on('log', () => console.log('log persistently'));
// Will return a new Array with a single function bound by `.on()` above
const newListeners = emitter.rawListeners('log');

// Logs "log persistently" twice
newListeners[0]();
emitter.emit('log');
```

#### Type Parameters

##### K

`K`

#### Parameters

##### eventName

[`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) | `K`

#### Returns

`K` *extends* [`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) ? [`TransformationEventMap`](../namespaces/Events/type-aliases/TransformationEventMap.md)\<`"wrapSelection"`\>\[`K`\<`K`\>\] *extends* `unknown`[] ? (...`args`) => `void` : `never` : `never`[]

#### Since

v9.4.0

#### Inherited from

```ts
TransformationFunction.rawListeners
```

***

### listenerCount()

```ts
listenerCount<K>(eventName, listener?): number;
```

Defined in: ../node\_modules/@types/node/events.d.ts:867

Returns the number of listeners listening for the event named `eventName`.
If `listener` is provided, it will return how many times the listener is found
in the list of the listeners of the event.

#### Type Parameters

##### K

`K`

#### Parameters

##### eventName

The name of the event being listened for

[`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) | `K`

##### listener?

`K` *extends* [`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) ? [`TransformationEventMap`](../namespaces/Events/type-aliases/TransformationEventMap.md)\<`"wrapSelection"`\>\[`K`\<`K`\>\] *extends* `unknown`[] ? (...`args`) => `void` : `never` : `never`

The event handler function

#### Returns

`number`

#### Since

v3.2.0

#### Inherited from

```ts
TransformationFunction.listenerCount
```

***

### prependListener()

```ts
prependListener<K>(eventName, listener): this;
```

Defined in: ../node\_modules/@types/node/events.d.ts:885

Adds the `listener` function to the _beginning_ of the listeners array for the
event named `eventName`. No checks are made to see if the `listener` has
already been added. Multiple calls passing the same combination of `eventName`
and `listener` will result in the `listener` being added, and called, multiple times.

```js
server.prependListener('connection', (stream) => {
  console.log('someone connected!');
});
```

Returns a reference to the `EventEmitter`, so that calls can be chained.

#### Type Parameters

##### K

`K`

#### Parameters

##### eventName

The name of the event.

[`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) | `K`

##### listener

`K` *extends* [`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) ? [`TransformationEventMap`](../namespaces/Events/type-aliases/TransformationEventMap.md)\<`"wrapSelection"`\>\[`K`\<`K`\>\] *extends* `unknown`[] ? (...`args`) => `void` : `never` : `never`

The callback function

#### Returns

`this`

#### Since

v6.0.0

#### Inherited from

```ts
TransformationFunction.prependListener
```

***

### prependOnceListener()

```ts
prependOnceListener<K>(eventName, listener): this;
```

Defined in: ../node\_modules/@types/node/events.d.ts:901

Adds a **one-time**`listener` function for the event named `eventName` to the _beginning_ of the listeners array. The next time `eventName` is triggered, this
listener is removed, and then invoked.

```js
server.prependOnceListener('connection', (stream) => {
  console.log('Ah, we have our first user!');
});
```

Returns a reference to the `EventEmitter`, so that calls can be chained.

#### Type Parameters

##### K

`K`

#### Parameters

##### eventName

The name of the event.

[`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) | `K`

##### listener

`K` *extends* [`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) ? [`TransformationEventMap`](../namespaces/Events/type-aliases/TransformationEventMap.md)\<`"wrapSelection"`\>\[`K`\<`K`\>\] *extends* `unknown`[] ? (...`args`) => `void` : `never` : `never`

The callback function

#### Returns

`this`

#### Since

v6.0.0

#### Inherited from

```ts
TransformationFunction.prependOnceListener
```

***

### eventNames()

```ts
eventNames(): (
  | TRANSFORMATION_START
  | BEFORE_FILE_TRANSFORMATION
  | BEFORE_MATCH_TRANSFORMATION
  | AFTER_MATCH_TRANSFORMATION
  | AFTER_FILE_TRANSFORMATION
  | TRANSFORMATION_END
  | "transformationStart"
  | "beforeFileTransformation"
  | "beforeMatchTransformation"
  | "afterMatchTransformation"
  | "afterFileTransformation"
  | "transformationEnd")[];
```

Defined in: ../node\_modules/@types/node/events.d.ts:921

Returns an array listing the events for which the emitter has registered
listeners. The values in the array are strings or `Symbol`s.

```js
import { EventEmitter } from 'node:events';

const myEE = new EventEmitter();
myEE.on('foo', () => {});
myEE.on('bar', () => {});

const sym = Symbol('symbol');
myEE.on(sym, () => {});

console.log(myEE.eventNames());
// Prints: [ 'foo', 'bar', Symbol(symbol) ]
```

#### Returns

(
  \| [`TRANSFORMATION_START`](../namespaces/Events/enumerations/TransformationEvent.md#transformation_start)
  \| [`BEFORE_FILE_TRANSFORMATION`](../namespaces/Events/enumerations/TransformationEvent.md#before_file_transformation)
  \| [`BEFORE_MATCH_TRANSFORMATION`](../namespaces/Events/enumerations/TransformationEvent.md#before_match_transformation)
  \| [`AFTER_MATCH_TRANSFORMATION`](../namespaces/Events/enumerations/TransformationEvent.md#after_match_transformation)
  \| [`AFTER_FILE_TRANSFORMATION`](../namespaces/Events/enumerations/TransformationEvent.md#after_file_transformation)
  \| [`TRANSFORMATION_END`](../namespaces/Events/enumerations/TransformationEvent.md#transformation_end)
  \| `"transformationStart"`
  \| `"beforeFileTransformation"`
  \| `"beforeMatchTransformation"`
  \| `"afterMatchTransformation"`
  \| `"afterFileTransformation"`
  \| `"transformationEnd"`)[]

#### Since

v6.0.0

#### Inherited from

```ts
TransformationFunction.eventNames
```

***

### emit()

```ts
emit<K>(eventName, ...args): boolean;
```

Defined in: common/public-dependent.ts:6040

Emit an event named `eventName` and synchronously call each of the listeners
registered for the event, in the order they were registered,
passing the supplied `args` to each.

> [!IMPORTANT]
> If this method is invoked on any `TransformationEventEmitter` instance
> other than the [Plugin Event Emitter](../namespaces/Events/variables/pluginEvents.md), the specified
> event and supplied arguments will automatically be emitted on the
> Plugin Event Emitter as well.

#### Type Parameters

##### K

`K`

#### Parameters

##### eventName

`K`

A `string` containing the name of the event being emitted.

##### args

...`K` *extends* [`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) ? [`TransformationEventMap`](../namespaces/Events/type-aliases/TransformationEventMap.md)\<`"wrapSelection"`\>\[`K`\<`K`\>\] : `never`

Arguments to be passed to each of the registered listener functions.

#### Returns

`boolean`

`true` if at least one listener received the emitted event
                     or `false` if no listeners are currently registered for
                     the emitted event.

#### See

[NPM Documentation](https://nodejs.org/api/events.html#emitteremiteventname-args)

#### Inherited from

```ts
TransformationFunction.emit
```

***

### \[captureRejectionSymbol\]()?

```ts
optional [captureRejectionSymbol]<K>(
   error, 
   event, ...
   args): void;
```

Defined in: ../node\_modules/@types/node/events.d.ts:136

#### Type Parameters

##### K

`K`

#### Parameters

##### error

[`Error`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error)

##### event

[`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) | `K`

##### args

...`K` *extends* [`TransformationEventName`](../namespaces/Events/type-aliases/TransformationEventName.md) ? [`TransformationEventMap`](../namespaces/Events/type-aliases/TransformationEventMap.md)\<`"wrapSelection"`\>\[`K`\<`K`\>\] : `never`

#### Returns

`void`

#### Inherited from

```ts
TransformationFunction.[captureRejectionSymbol]
```

## Properties

### name

```ts
name: "wrapSelection";
```

Defined in: common/public-dependent.ts:226

#### Inherited from

```ts
TransformationFunction.name
```
