# gulp-transform-file
[![NPM Version](https://img.shields.io/npm/v/gulp-transform-file)](https://npmjs.org/package/gulp-transform-file) [![Static Badge](https://img.shields.io/badge/Source_Code-GitHub-blue?logo=GitHub)](https://github.com/FusedKush/gulp-transform-file) [![Documentation Coverage](./docs/public/md/coverage.svg)](./docs/public/md/modules.md)

A [Gulp Plugin](https://gulpjs.com/docs/en/getting-started/using-plugins) used to inject, insert, wrap, replace, and transform data within the contents of one or more files passing through the stream.

| [Features](#features) | [Usage](#usage) | [Plugin APIs](#plugin-apis) | [Frequently Asked Questions](#frequently-asked-questions) |
| --------------------- | --------------- | --------------------------- | --------------------------------------------------------- |

```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import transformFile from "gulp-transform-file";

const MatchMap = transformFile.Types.WrapMatchTransformationMap;

export default () => pipeline(
    gulp.src("src/**/*.html"),
    // Append a copyright comment to the end of all HTML files
    transformFile.append(`<--- Copyright ${(new Date()).getFullYear()} --->`),
    // Insert a comment before the body tag in each file
    transformFile.insertBefore("<body>", "\n<--- Main Content --->\n"),
    // Wrap all instances of "foo" and "bar" with asterisks
    // and any instances of "foobar" or "foobaz" with bold tags
    transformFile.wrapSelection(
        MatchMap.createMap([
            MatchMap.entry(["foo", "bar"], "*"),
            MatchMap.entry(/fooba[rz]/, "<b>", "</b>")
        ]),
        { limit: false }
    ),
    // Convert the last ten tags encountered in each file to uppercase
    transformFile.replace(
        /<\/?[\w\d]+>/g,
        (match) => match.match.toUpperCase(),
        { limit: 10, searchFromEnd: true }
    ),
    gulp.dest("dist")
);
```

> [!NOTE]
> This plugin was heavily inspired by both [`gulp-inject-string`](https://www.npmjs.com/package/gulp-inject-string) and [`gulp-transform`](https://www.npmjs.com/package/gulp-transform).

> [!TIP]
> See [`pipeline()` versus `.pipe()`](#pipeline-versus-pipe) for information about why the `pipeline()` function is recommended for composing your Gulp tasks as opposed to using the `.pipe()` method.


## Features
- ✏️ [Full `string` and `Buffer` support](#string-and-buffer-support) for modifying both text and binary files
- 🚀 Supports [*Streaming Mode*](https://gulpjs.com/docs/en/getting-started/working-with-files/#modes-streaming-buffered-and-empty) to transform files in chunks, including [extensive options](#support-for-streaming-mode) to control the format of the chunks
- 🔎 [Search and transform matches](#search-and-transformation) using a combination of exact matches and [regular expression patterns](#regular-expression-pattern-matching)
- 📢 [Events](#listening-for-events) emitted by each transformation that you can listen for and respond to
- 📦 A [Bulk API](#plugin-apis) for performing multiple transformations at once using a common set of options
- 🏷️ [File and Match Filter Handlers](#using-filter-functions) to conditionally apply transformations and/or matches
- ⚙️ [Extensive options](#transformation-options) to customize and extend the functionality of transformations
- 🔨 Implement your own [custom file transformations](#specifying-custom-transformations) using the [`transform()`](./docs/public/md/core/interfaces/transform.md) function
- 🏭 Full API support for both [synchronous and asynchronous handler functions](#using-handler-functions)
- ⬆️ [Migration shims](#shims) for supported Gulp plugins
- ⌨️ Fully Typed (Type Definitions are included)
- 🌐 [No External Dependencies](./package.json)


## Usage
Install using [`npm`](https://www.npmjs.com/package/gulp-transform-file):

```shell
npm install gulp-transform-file -D
```

You can then import the desired transformations and apply them to your files like you would any other Gulp plugin:
```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import transformFile from "gulp-transform-file";

export default () => pipeline(
    gulp.src("src/**/*.html"),
    transformFile.replace("bar", "baz"),
    gulp.dest("dist")
);
```

All members are accessible through the main plugin. However, they can also be imported directly from their respective API modules:
```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import { insertBefore } from "gulp-transform-file";
import { insertAfter } from "gulp-transform-file/core";

export default () => pipeline(
    gulp.src("src/**/*.html"),
    // Outside of this example, it is usually easier to
    // use wrapSelection() for things like this instead
    insertBefore("foobar", "<b>"),
    insertAfter("foobar", "</b>"),
    gulp.dest("dist")
);
```

> [!TIP]
> Check out the [API Documentation](./docs/public/md/modules.md) for comprehensive details about each available transformation and see [Plugin APIs](#plugin-apis) for information on the available APIs you can use.


### `string` and `Buffer` Support
The `gulp-transform-file` plugin provides full support for using either a `string` or a [`Buffer`](https://nodejs.org/api/buffer.html) to represent and transform the contents of files, allowing the plugin to be used on both text-based files, as well as binary data.

By default, all file transformations operate on the contents of files using `string`s. This aligns with the behavior of Gulp itself, which defaults to decoding the contents of all files passing through the stream using `UTF-8`:
```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import transformFile from "gulp-transform-file";

export default () => pipeline(
    gulp.src("src/**/*.html"),
    transformFile.replace("bar", "baz"),
    gulp.dest("dist")
);
```

In order to use a `Buffer` to represent and transform the contents of files, the [`contentType`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option has to be set to `'Buffer'` when calling the transformation function:
```js
export default () => pipeline(
    gulp.src("src/**/*.html"),
    transformFile.replace(Buffer.from("bar"), Buffer.from("baz"), { contentType: 'buffer' }),
    gulp.dest("dist")
);
```

However, even if you use a `Buffer`, Gulp will still attempt to decode the contents of the files passing through the stream using `UTF-8`. While this is fine for text-based files, it will prevent binary files from being transformed and output properly. As a result, when working with binary files, you *also* need to set the [`encoding`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/StringContentOptions.md#encoding) option to `false` when calling [`gulp.src()`](https://gulpjs.com/docs/en/api/src):
```js
export default () => pipeline(
    gulp.src("src/**/*.png", { encoding: false }),
    transformFile.replace(
        Buffer.from([0x00, 0x01, 0x10, 0x11]),
        Buffer.from([0xDE, 0xAD, 0xBE, 0xEF]),
        { contentType: 'buffer' }
    ),
    gulp.dest("dist")
);
```


#### Determining a File's Content Type on a Case-by-Case Basis
When you set the [`contentType`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option to `'string'` or `'Buffer'`, or if you don't set the `contentType` option (in which case, it defaults to `'string'`), the contents of **all** of the files passing through the Gulp stream will be represented using `string`s or `Buffer`s. However, there are many situations where you might want to use a `string` for some files and a `Buffer` for others.

In order to determine whether to use a `string` or `Buffer` for each file on a case-by-case basis, you can set the `contentType` option to `'auto'`. When a file passes through the Gulp stream, the transformation function will look at the file extension of the file to determine whether to use a `string` or `Buffer`:
  
- If the file has a file extension that is recognized by the plugin, a `string` or `Buffer` will be used based on the file extension. The list of recognized file extensions can be found in [`config/default-file-extension-content-types.json`](./config/default-file-extension-content-types.json).
- If the file has a file extension that is not recognized by the plugin, a `Buffer` will be used.
- If the file does not have a file extension, a `string` will be used.

Of course, the default behavior and list of recognized file extensions is insufficient to cover each use case on its own, and there will likely be many situations where you need to override the recognized file extensions or provide your own file extension mappings. As a result, the plugin provides two options to provide complete control over whether a `string` or `Buffer` is used for each file passing through the stream:

- [`fileExtensionContentTypes`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes) accepts an object in which the keys correspond to the file extension being mapped and the value is either `'string'` or `'buffer'`, indicating whether a `string` or `Buffer` should be used to represent and transform the contents of files with that file extension:

  ```js
  import gulp from "gulp";
  import { pipeline } from "node:stream/promises";
  import { replace } from "gulp-transform-file";
  
  export default () => pipeline(
      gulp.src("src/**/*"),
      replace("bar", "baz", {
        contentType: "auto",
        fileExtensionContentTypes: {
            ".html": "buffer",
            ".mycustomfileextension": "string"
        }
      }),
      gulp.dest("dist")
  );
  ```

  You can use this option to override the default file extension mappings or provide your own.

  To customize whether a `string` or `Buffer` should be used for files without a file extension, an empty `string` can be specified for the file extension:
  ```js
  transformFile.replace("bar", "baz", {
      contentType: "auto",
      fileExtensionContentTypes: { "": "buffer" }
  }),
  ```

  If a file has a file extension not specified in the custom map, the representation of the file's contents to use will be determined using the default file extension mappings and fallback behavior.

- [`contentTypeHandler`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#contenttypehandler) accepts a function handler that will be called for each file passing through the Stream to determine whether a `string` or `Buffer` should be used to represent and transform its contents.

  The handler function is passed the file currently being transformed and is expected to return the value `'string'` or `'buffer'`.

  If the handler function returns `undefined` or nothing at all, the representation of the file contents to be used will be determined using the default behavior, starting with the `fileExtensionContentTypes` option and falling back to the default file extension mappings and behavior if necessary.

The resolution process used to determine whether to use a `string` or `Buffer` for each file can be summarized using the following flowchart:
<picture>
    <source srcset="./readme-images/content-type-resolution-flowchart-light.svg" media="(prefers-color-scheme: light)">
    <source srcset="./readme-images/content-type-resolution-flowchart.svg" media="(prefers-color-scheme: dark)">
    <img src="./readme-images/content-type-resolution-flowchart-dark.svg">
</picture>


##### Drawbacks
TODO


### Support for [*Streaming Mode*](https://gulpjs.com/docs/en/getting-started/working-with-files#modes-streaming-buffered-and-empty)
By default, Gulp operates in [*Buffering Mode*](https://gulpjs.com/docs/en/getting-started/working-with-files#modes-streaming-buffered-and-empty), loading the contents of each file into memory and passing the entire file through the stream. Each Gulp plugin and, thus, each file transformation, is performed on the entire contents of each file at once. This is how you are most likely familiar with working files and is typically the only mode supported by plugins.

However, for very large files, it can be more efficient to use [*Streaming Mode*](https://gulpjs.com/docs/en/getting-started/working-with-files#modes-streaming-buffered-and-empty) instead, in which case, the contents of the files passing through the Gulp stream are themselves *streamed* in chunks rather than all being loaded into memory. When operating in Streaming Mode, each supported Gulp plugin will operate on the chunks in different ways.

`gulp-transform-file` has full support for Streaming Mode, and all relevant transformations will simply be performed to each chunk as they pass through the stream. This means that, in general, transformations designed for Buffering Mode will work the same in Streaming Mode without any changes.

To enable *Streaming Mode*, set the [`buffer`](https://gulpjs.com/docs/en/api/src#options) option to `false` when calling [`gulp.src()`](https://gulpjs.com/docs/en/api/src):
```js
export default () => pipeline(
    gulp.src("src/**/*.png", { encoding: false, buffer: false }),
    transformFile.replace(
        Buffer.from([0x00, 0x01, 0x10, 0x11]),
        Buffer.from([0xDE, 0xAD, 0xBE, 0xEF]),
        { contentType: 'buffer' }
    ),
    gulp.dest("dist")
);
```

> [!NOTE]
> Even if you enable *Streaming Mode*, the contents of files may still be entirely buffered into memory and processed all at once if the file is small enough or does not contain any chunks of the expected format.


#### Drawbacks & Limitations

- Due to the fact that the contents of the files are being split into chunks when operating in Streaming Mode, transformations may not always work as expected between chunks.

  To alleviate this problem, numerous options are provided to control the way that chunks of file contents are processed, including:
  - Splitting the contents into chunks of specific sizes
  - Generating chunks that start with, end with, and/or contain specific data
  - Using a custom handler function to generate the chunks being processed
  - Buffering the file contents into memory, up to a specific buffer size
  - Filtering out chunks from being processed and passing them directly through the stream

  For more information, refer to the [API Documentation](./docs/public/md/core/namespaces/Configuration/type-aliases/StreamingOptions.md).

- Streaming Mode is *not* supported for the following transformations, as it does not make much sense to operate on any chunks beside the first and/or last chunk for these transformations:
  - [`prepend()`](./docs/public/md/core/interfaces/prepend.md)
  - [`append()`](./docs/public/md/core/interfaces/append.md)
  - [`wrapContents()`](./docs/public/md/core/interfaces/wrapContents.md)


### Search and Transformation
In all supported places throughout the transformation APIs, you can search for and perform transformations on matching character or byte sequences using a combination of direct matches and [regular expression patterns](#regular-expression-pattern-matching). You can specify a single regular expression or sequence of characters or bytes to search for, or an array containing multiple direct matches and/or patterns to search for:
```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import { insertBefore, insertAfter, wrapSelection } from "gulp-transform-file";

export default () => pipeline(
    gulp.src("src/**/*.html"),
    insertBefore([/(?<!foo)bar/g, "baz"], "foo"),
    insertAfter(/foo(?!bar)/g, "bar"),
    wrapSelection("foobar", "***"),
    gulp.dest("dist")
);
```

> [!NOTE]
> When specifying multiple search targets, the order of the targets in the array is **not** important, and matching sequences of characters or bytes will always be transformed in the order they are encountered within each file.

When transforming matches within `string`-based files, all transformation functions also support the [special replacement patterns](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/replace#specifying_a_string_as_the_replacement) available when returning a `string` replacement from the [`replace()`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/replace) or [`replaceAll()`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll) methods for `string`s, including:

| Replacement Pattern  | Contents                                                             |
| -------------------- | -------------------------------------------------------------------- |
| <code>$$</code>      | A literal `$` character.                                             |
| <code>$&</code>      | The matched sub`string`.                                             |
| <code>$\`</code>     | The portion of the `string` that *precedes* the matched sub`string`. |
| <code>$'</code>      | The portion of the `string` that *follows* the matched sub`string`.  |
| <code>$n</code>      | The `n`th (`1`-indexed integer less than 100) capturing group.       |
| <code>$<name></code> | The named capturing group with the name of `name`.                   |


#### Regular Expression Pattern Matching
You can use [regular expressions](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp) to match contents in *any* type of file, including both text-based and binary files:
```js
export default () => pipeline(
    gulp.src("src/**/*.html"),
    insertBefore(/(?<!foo)bar/g, "foo"),
    insertAfter(/6{2}(?:6F){2}(?!626172)/g, Buffer.from([0x62, 0x61, 0x72]), { contentType: 'buffer' }),
    gulp.dest("dist")
);
```

Regular expressions for files with `string` contents behave as you would expect them to. However, when using regular expressions for files with `Buffer` contents, regular expressions behave slightly differently and have additional limitations:

- The contents of the file are matched by specifying the hexadecimal characters corresponding to the bytes in the `Buffer` (e.g., `/0F|A[478]/`).
- Escaped characters (`\xF0`) and *most* character classes (except for `\w` and `\d`) have no meaning.
- You cannot match *across* bytes (e.g., `/0[C-F]/` can match `0D` in `B40D20F8` but not `0F`).

Anytime a regular expression is provided to a transformation, several flags are always considered to be *optional*, and they will all be added to the expression if they are not included in the specified pattern. Optional flags include:

| Name                                                                                                                  | Flag | Comments                                                                                        |
| --------------------------------------------------------------------------------------------------------------------- | ---- | ----------------------------------------------------------------------------------------------- |
| [*Global*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/global)                  | `g`  | As long as the `limit` option is not set to `1`                                                 |
| [*Ignore Case*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/ignoreCase)         | `i`  | For all `Buffer`-based files and `string`-based files when the `caseInsensitive` option is used |
| [*Include Indices*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/hasIndices) | `d`  |                                                                                                 |


#### Transformation Match Maps
For any transformation function that searches for and transforms matching sequences of characters or bytes, you can also provide a [map](./docs/public/md/core/namespaces/Types/classes/MatchTransformationMap.md) of search targets to the corresponding transformation data or [handler function](#using-handler-functions):
```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import transformFile from "gulp-transform-file";

const MatchMap = transformFile.Types.MatchTransformationMap;

export default () => pipeline(
    gulp.src("src/**/*.html"),
    transformFile.replace(MatchMap.createMap([
        MatchMap.entry("foo", "foobar"),
        MatchMap.entry(/ba([rz])/, (match) => `bla${match.groups[0]}`)
    ])),
    gulp.dest("dist")
);
```

> [!IMPORTANT]
> Notice that when constructing the map, we use the static `createMap()` and `entry()` methods to construct the map and individual mappings, which provides stronger types to catch errors and more easily work with each matching sequence of characters or bytes.
> 
> While it is *possible* to use the class constructor and/or pass arrays or an iterator for each entry just as you would a traditional [Map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map), you miss out on the stronger typings, and you will likely run into confusing errors unless you rely on type assertions:
> ```js
> import gulp from "gulp";
> import { pipeline } from "node:stream/promises";
> import transformFile from "gulp-transform-file";
> 
> const MatchMap = transformFile.Types.MatchTransformationMap;
> 
> export default () => pipeline(
>     gulp.src("src/**/*.html"),
>     transformFile.replace(new MatchMap([
>         ["foo", "foobar"],
>         ([/ba([rz])/, (match) => `bla${(/** @type {transformFile.Types.MatchDetails.RegexDetails<string>} */ (match)).groups[0]}`])
>     ])),
>     gulp.dest("dist")
> );
> ```

> [!NOTE]
> The order of the entries in the map is **not** important, and matching sequences of characters or bytes will always be transformed in the order they are encountered within each file.


### Using Handler Functions
All transformations provide the option of directly specifying the data to inject, insert, wrap, replace, or transform file contents with, as well as a handler function to dynamically generate and return the transformation data for each individual file or matching segment:
```js
export default () => pipeline(
    gulp.src("src/**/*.html"),
    insertBefore(/(?<!foo)bar/g, "foo"),
    insertAfter(/ba([rz])/g, (match, target, file, chunk) => `bla${match.groups[0]}`),
    gulp.dest("dist")
);
```

All handler functions throughout the Transformation APIs; including both the main transformation functions, as well as several options; can be either *synchronous* or *asynchronous*. Asynchronous handler functions return [`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)s that resolve to the same values expected by the synchronous function:
```js
export default () => pipeline(
    gulp.src("src/**/*.html"),
    replace(/ba(?<letter>[rz])/g, async (match, target, file, chunk) => {

        // Do some asynchronous work first
        await doAsyncWork(match);
        return (file.endsWith('baz') ? 'ba' : 'bla') + match.namedGroups.letter;

    }),
    gulp.dest("dist")
);
```

> [!NOTE]
> Unless otherwise specified, all asynchronous handler functions are automatically `await`ed.


### Using Filter Functions
Using the [`fileFilter`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#filefilter) and [`matchFilter`](./docs/public/md/core/namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#matchfilter) options, you have the ability to filter out specific files and/or matches from being transformed without affecting the files and their associated contents passing through the stream:
```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import { replace } from "gulp-transform-file";

export default () => pipeline(
    gulp.src("src/**/*.html"),
    replace("foo", "bar", {
        fileFilter: (file) => file.startsWith('foobar'),
        matchFilter: (match, target, file, chunk) => match.fileIndex > 0
    }),
    gulp.dest("dist")
);
```

All transformations support the `fileFilter` option, and all transformations that involve matching and transforming matching sequences of characters or bytes support the `matchFilter` option. The `fileFilter` will be called for each file passing through the stream, while the `matchFilter` will be called for every match within each file in the stream.

> [!NOTE]
> If a file or match is filtered out and is not transformed, it will be *passed through the stream as-is*, and it will **not** be completely discarded from the Gulp stream.


### Listening for Events
Each transformation function also emits [events](https://nodejs.org/api/events.html) that you can listen for and respond to:
```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import { replace, Events } from "gulp-transform-file";

export default () => pipeline(
    gulp.src("src/*"),
    replace.on(
        Events.TransformationEvent.TRANSFORMATION_START,
        (transformation) => console.log(`Transformation '${transformation}' starting!`)
    )("foo", "bar"),
    gulp.dest("dist")
);
```

You can also listen for events emitted by *any* transformation function by attaching an event listener to the [`pluginEvents`](./docs/public/md/core/namespaces/Events/variables/pluginEvents.md) variable:
```js
import { Events } from "gulp-transform-file";

// Listen for events emitted by *any* transformation
Events.pluginEvents
    .on(
       'beforeFileTransformation',
       (transformation, file, contents, chunk) => console.log(`Transforming File '${file.basename}'`)
   ).on(
       'afterFileTransformation',
       (transformation, file, contents, chunk) => console.log(`Finished Transforming File '${file.basename}'`)
   );
```


### Specifying Custom Transformations
If the available transformations are not flexible or powerful enough for your needs, you can perform your own transformations using [`transform()`](./docs/public/md/core/interfaces/transform.md):
```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import { transform } from "gulp-transform-file";

export default () => pipeline(
    gulp.src("src/**/*.bin", { encoding: false }),
    // Reverse the contents of each file
    transform(
        (contents, file, chunk) => contents.reverse(),
        { contentType: 'buffer' }
    ),
    // Roughly equivalent to
    // wrapContents(Buffer.from([0xFF, 0x00]), Buffer.from([0x00, 0xFF]))
    transform(
        (contents) => Buffer.concat([
            Buffer.from([0xFF, 0x00]),
            contents,
            Buffer.from([0x00, 0xFF])
        ]),
        { contentType: 'buffer' }
    ),
    gulp.dest("dist")
);
```


### Transformation Options
Every transformation exposed by the plugin can be customized using a number of different options. Transformation options are specified by passing an object containing the options as the last argument of the transformation function:
```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import { replace } from "gulp-transform-file";

export default () => pipeline(
    gulp.src("src/**/*.html"),
    replace("bar", "baz", { limit: false, searchFromEnd: true }),
    gulp.dest("dist")
);
```

There are three main groups of options:

- *Basic Options*, which can be applied to **any** transformation.
- *Search Options*, which can be applied to any transformation that involves searching for and transforming matching sequences of characters or bytes within files.
- *Streaming Options*, which can be applied to any transformation that supports operating on individual chunks of the contents of files.

The support for transformation options can be summarized in the following table:

| API      | Transformation                                                      | Basic Options? | Search Options? | Streaming Options? |
| -------- | ------------------------------------------------------------------- | -------------- | --------------- | ------------------ |
| **Core** | [`prepend`](./docs/public/md/core/interfaces/prepend.md)             | ✔️            | ❌              | ❌                |
| **Core** | [`append`](./docs/public/md/core/interfaces/append.md)               | ✔️            | ❌              | ❌                |
| **Core** | [`insertBefore`](./docs/public/md/core/interfaces/insertBefore.md)   | ✔️            | ✔️              | ✔️                |
| **Core** | [`insertAfter`](./docs/public/md/core/interfaces/insertAfter.md)     | ✔️            | ✔️              | ✔️                |
| **Core** | [`wrapContents`](./docs/public/md/core/interfaces/wrapContents.md)   | ✔️            | ❌              | ❌                |
| **Core** | [`wrapSelection`](./docs/public/md/core/interfaces/wrapSelection.md) | ✔️            | ✔️              | ✔️                |
| **Core** | [`replace`](./docs/public/md/core/interfaces/replace.md)             | ✔️            | ✔️              | ✔️                |
| **Core** | [`transform`](./docs/public/md/core/interfaces/transform.md)         | ✔️            | ❌              | ✔️                |

> [!IMPORTANT]
> The available options change depending on the transformation being used and the other options you have already specified.
> 
> For example, the [`caseInsensitive`](./docs/public/md/core/namespaces/Configuration/namespaces/SearchOptions/interfaces/StringContentOptions.md#caseinsensitive), [`encoding`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/StringContentOptions.md#encoding), and [`matchFileLineEndings`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/StringContentOptions.md#matchfilelineendings) options are all only recognized if [`contentType`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) is omitted, `'string'`, or `'auto'`.

The available options for each transformation should be suggested as you type. You can also import the option interfaces directly:
```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import transformFile from "gulp-transform-file";

/** 
 * @const
 * @satisfies {transformFile.Configuration.InsertionOptions}
 */
const myOptions = {
    limit: false,
    searchFromEnd: true
};

export default () => pipeline(
    gulp.src("src/**/*.html"),
    transformFile.insertBefore(/(?<!foo)bar/g, "foo", myOptions),
    transformFile.insertAfter(/foo(?!bar)/g, "bar", myOptions),
    transformFile.wrapSelection("foobar", "***", myOptions),
    gulp.dest("dist")
);
```

> [!IMPORTANT]
> When using the option interfaces, it is important to use `as const satisfies` assertions as opposed to setting the type of the variable directly:
>
> ```js
> // Instead of this...
> /** 
>  * @type {transformFile.Configuration.InsertionOptions}
>  */
> const myOptions = {
>     limit: false,
>     searchFromEnd: true
> };
> 
> // ...do this instead
> /** 
>  * @const
>  * @satisfies {transformFile.Configuration.InsertionOptions}
>  */
> const myOptions = {
>     limit: false,
>     searchFromEnd: true
> };
> ```
> 
> This is necessary to ensure that the transformation functions can properly infer the types from the options you set rather than using the default types. If you set the type directly on the variable, TypeScript will be unable to infer the proper types from the options object and will probably complain about not matching any of the available overloads for the transformation function.

The following table lists the option interfaces corresponding to each of the available transformations:

| API      | Transformation  | Options Interface                                                                                         |
| -------- | --------------- | --------------------------------------------------------------------------------------------------------- |
| **Core** | `prepend`       | [`InjectionOptions`](./docs/public/md/core/namespaces/Configuration/type-aliases/InjectionOptions.md)     |
| **Core** | `append`        | [`InjectionOptions`](./docs/public/md/core/namespaces/Configuration/type-aliases/InjectionOptions.md)     |
| **Core** | `insertBefore`  | [`InsertionOptions`](./docs/public/md/core/namespaces/Configuration/type-aliases/InsertionOptions.md)     |
| **Core** | `insertAfter`   | [`InsertionOptions`](./docs/public/md/core/namespaces/Configuration/type-aliases/InsertionOptions.md)     |
| **Core** | `wrapContents`  | [`InjectionOptions`](./docs/public/md/core/namespaces/Configuration/type-aliases/InjectionOptions.md)     |
| **Core** | `wrapSelection` | [`InsertionOptions`](./docs/public/md/core/namespaces/Configuration/type-aliases/InsertionOptions.md)     |
| **Core** | `replace`       | [`ReplacementOptions`](./docs/public/md/core/namespaces/Configuration/type-aliases/ReplacementOptions.md) |
| **Core** | `transform`     | [`TransformerOptions`](./docs/public/md/core/namespaces/Configuration/type-aliases/TransformerOptions.md) |

You can also import and use the base option interfaces corresponding to each of the three types of transformation options:
- [`BaseOptions`](./docs/public/md/core/namespaces/Configuration/type-aliases/BaseOptions.md)
- [`SearchOptions`](./docs/public/md/core/namespaces/Configuration/type-aliases/SearchOptions.md)
- [`StreamingOptions`](./docs/public/md/core/namespaces/Configuration/type-aliases/StreamingOptions.md)

Finally, there are two interfaces available containing *all* of the available transformation options:
- [`TransformationOptions`](./docs/public/md/core/namespaces/Configuration/type-aliases/TransformationOptions.md), which is a *union* of `InjectionOptions`, `InsertionOptions`, `InjectionOptions`, `ReplacementOptions`, and `TransformOptions`. In other words, a type that can take the form of any of the available *transformation option interfaces*.
- [`AllTransformationOptions`](./docs/public/md/core/namespaces/Configuration/interfaces/AllTransformationOptions.md), which is an *intersection* of `BaseOptions`, `SearchOptions`, and `StreamingOptions`. In other words, an interface containing all of the possible transformation options.

> [!TIP]
> The main difference between `TransformationOptions` and `AllTransformationOptions` is whether or not the type checks for *compatible options*. While `TransformationOptions` will only permit valid combinations of options, `AllTransformationOptions` can contain *any* combination of options, including those that are invalid, illogical, or unused.
> 
> In general, `TransformationOptions` should always be used if you plan to pass the options to any transformation options, while `AllTransformationOptions` should only be used for things like [setting the default options](#setting-default-options).


#### Setting Default Options
You can override the default options used by transformation functions by setting or modifying the `defaultOptions` property on the `PluginConfiguration` class exported by the plugin:
```js
import transformFile from "gulp-transform-file";

// By property assignment
transformFile.Configuration.PluginConfiguration.defaultOptions.errorReportingLevel = 'strict';

// By object assignment
transformFile.Configuration.PluginConfiguration.defaultOptions = {
    limit: false,
    searchFromEnd: true
};
```

> [!NOTE]
> You can set a default value for every option *except* for [`contentType`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype).
> 
> To change the default `contentType`, you can set `contentType` to `'auto'` and specify a [`contentTypeHandler`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#contenttypehandler).


#### Setting Options on a Per-File Basis
In some situations, it may be desirable to set the transformation options based on each file being transformed, or override specific options for particular files. To do so, you can use the [`optionOverrides`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#optionoverrides) option, which accepts a handler function that is provided the current file being transformed and is expected to return an object containing the transformation options to set for that file only:
```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import { replace } from "gulp-transform-file";

export default () => pipeline(
    gulp.src("src/**/*.html"),
    replace("bar", "baz", {
        limit: false,
        optionOverrides (file) {

            if (file.basename.startsWith("foo")) {
                return {
                    limit: 2,
                    searchFromEnd: true
                };
            }

        }
    }),
    gulp.dest("dist")
);
```

The `optionOverrides` option is supported by all transformation functions and can be used to override most options with the exception of the following:
- [`contentType`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contentType) 
- [`contentTypeHandler`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#contentTypeHandler)
- [`fileExtensionContentTypes`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileExtensionContentTypes)
- [`fileFilter`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#fileFilter)
- `optionOverrides`

The options object returned by the handler function will be *merged* with the options passed to the transformation function (as well as any [default options](#setting-default-options)), meaning that any options not included in the object returned by the handler function will use the values passed to the transformation function. If the handler function returns an empty object, `null`, `undefined`, or nothing at all, the file will use the options passed to the transformation function.


#### Error Reporting Levels
All transformations also support a [`errorReportingLevel`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#errorreportinglevel) option, which allows for specifying what to do with *non-fatal errors* that occur while performing one or more transformations.

- The default value, `'lax'`, suppresses all non-fatal errors that occur.

- `'moderate'` causes non-fatal errors to be printed to `stderr` as a *warning*:
  ```shell
  [19:15:45] Using gulpfile C:\test\gulpfile.js
  [19:15:45] Starting 'default'...
  [Warning] [gulp-transform-file] [replace]: The specified match targets matched the same sequence of characters more than once:
          Original Target: "bar"
          Original Match: [Index: 265] "bar"
  
          Overlapping Target: /ba[rz]/
          Overlapping Match: [Index: 265] "bar"
  [19:15:45] Finished 'default' after 30 ms
  ```

- `'strict'` causes both fatal and non-fatal errors to be thrown:
  ```shell
  [19:16:00] Using gulpfile C:\test\gulpfile.js
  [19:16:00] Starting 'default'...
  [19:16:00] 'default' errored after 27 ms
  [19:16:00] TransformationError: Transformation 'replace' using the Core API Failed!
  [Caused by]: Error: The specified match targets matched the same sequence of characters more than once:
          Original Target: "bar"
          Original Match: [Index: 265] "bar"
  
          Overlapping Target: /ba[rz]/
          Overlapping Match: [Index: 265] "bar"
      at getMatches (file:///C:/test/node_modules/gulp-transform-file/dist/internal/utils.js:154:45)
      at replaceInFile (file:///C:/test/node_modules/gulp-transform-file/dist/internal/utils.js:264:24)
      at file:///C:/test/node_modules/gulp-transform-file/dist/internal/api-functions/core.js:81:18
      at applyTransformation.transformation (file:///C:/test/node_modules/gulp-transform-file/dist/core/index.js:61:135)
      at promisify (file:///C:/test/node_modules/gulp-transform-file/dist/common/private-standalone.js:7:26)
      at processFileContents (file:///C:/test/node_modules/gulp-transform-file/dist/internal/core.js:26:38)
      at transformFileContents (file:///C:/test/node_modules/gulp-transform-file/dist/internal/core.js:49:35)
  [API Call] replace
      at default (file:///C:/test/gulpfile.js:7:19)
      at taskWrapper (C:\test\node_modules\undertaker\lib\set-task.js:13:15)
      at bound (node:domain:433:15)
      at runBound (node:domain:444:12)
      at asyncRunner (C:\test\node_modules\async-done\index.js:52:18)
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  ```


## Plugin APIs
The plugin is broken up into multiple APIs, each of which corresponds to a module exported by the plugin:

- [`core`](./docs/public/md/core/README.md): Contains the main transformation functions, plugin and transformation configuration, and all supporting types and members.

  This is generally the only API you ever *need* to perform transformations, as all of the other APIs provide functionality that simply builds upon the Core API.

- `bulk`: Provides the ability to programatically perform multiple transformations to files at once using a common set of settings.

  Transformations provided by both the `core` and `aliases` APIs are supported.

- `aliases`: Exposes alternative methods of transforming files using the functions exported by the `core` API, which are provided to accommodate and support different coding styles.

  There are generally two types of aliases exported by the `aliases` API:
  - Functions that combine the functionality of two or more transformations.
  
    E.g., `wrap()` combines the functionality of [`wrapContents()`](./docs/public/md/core/interfaces/wrapContents.md) and [`wrapSelection()`](./docs/public/md/core/interfaces/wrapSelection.md).

  - Functions that have preset values for specific transformation options.

    E.g., `replaceAll()` is equivalent to calling [`replace()`](./docs/public/md/core/interfaces/replace.md) with the [`limit`](./docs/public/md/core/namespaces/Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#limit) option set to `null`.

- `shims`: Provides [shims](#shims) to aid in the transition from other supported Gulp plugins to `gulp-transform-file`.

The `core`, `bulk`, and `aliases` APIs are all exported and accessible through the [main module](./docs/public/md/index/README.md) for the plugin:
```js
import gulp from "gulp";
import { replace, replaceAll } from "gulp-transform-file";
import { pipeline } from "node:stream/promises";

export default () => pipeline(
    gulp.src("src/**/*.html"),
    replace("REVISION_NUMBER", "4.2"),
    replaceAll(/<\\?[\w\d]+>/, (match) => match.toLowerCase()),
    gulp.dest("dist")
);
```

You can also import the transformations directly from their respective API modules:
```js
import gulp from "gulp";
import { replace } from "gulp-transform-file/core";
import { replaceAll } from "gulp-transform-file/aliases";
import { pipeline } from "node:stream/promises";

export default () => pipeline(
    gulp.src("src/**/*.html"),
    replace("REVISION_NUMBER", "4.2"),
    replaceAll(/<\\?[\w\d]+>/, (match) => match.toLowerCase()),
    gulp.dest("dist")
);
```


### Shims
In order to aid in the transition from some specific Gulp plugins, several *shims* are provided for all of the relevant functions exported by the plugins.

Supported plugins include:
- [`gulp-inject-string`](https://www.npmjs.com/package/gulp-inject-string)
- [`gulp-transform`](https://www.npmjs.com/package/gulp-transform)

Unlike the other APIs, the `shims` API is **not** exported through the main module for the plugin, requiring it to be imported *directly*. Furthermore, since the `shims` API doesn't have an `index.d.ts` file, the shims for each plugin have to be imported individually:
```js
import gulp from "gulp";
import { before } from "gulp-transform-file/shims/gulp-transform-string";
import { pipeline } from "node:stream/promises";

export default () => pipeline(
    gulp.src("./src/**/*.html"),
    before("<body>", "<!--- Main Content --->\n")
    gulp.dest("./dist")
);
```

> [!NOTE]
> It is necessary to directly import the shims from the specific plugin you are transitioning from due to the fact that the shims overlap both with the transformations exported by the other APIs, as well as with the shims for other plugins.


## Frequently Asked Questions
- [`Did you forget to signal async completion?`](#did-you-forget-to-signal-async-completion)
- [`No overload matches this call`](#no-overload-matches-this-call)


### `Did you forget to signal async completion?`
Use the [`pipeline()` function](https://nodejs.org/api/stream.html#streampipelinestreams-options) to compose your tasks or attach an [`.on('error')`](https://nodejs.org/api/stream.html#event-error) handler to *every* transformation function.

See [`pipeline()` versus `.pipe()`](#pipeline-versus-pipe) for more information.


### `No overload matches this call`
This could be caused by multiple things:

- Passing `Buffer` data without setting the [`contentType`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option to either `'buffer'` or `'auto'`
- Passing `string` data when the [`contentType`](./docs/public/md/core/namespaces/Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#contenttype) option is set to `'Buffer'`
- Passing a mixture of `string` and `Buffer` data
- Passing an [options object](#transformation-options) containing unknown or invalid transformation options


## `pipeline()` versus `.pipe()`
If you've ever used [Gulp](https://gulpjs.com) (or, you've at least read the documentation or looked at some examples), you are probably very familiar with the following pattern using the [`.pipe()` method](https://nodejs.org/docs/latest/api/stream.html#readablepipedestination-options) to compose your Gulp tasks:
```js
import gulp from "gulp";
import { append } from "gulp-transform-file";

export default () => gulp.src("src/**/*.html")
    .pipe(append("Hello, World!"))
    .pipe(gulp.dest("dist"));
```

However, despite being the recommended pattern for Gulp, the `.pipe()` method is typically *not* the most ideal option for composing your Gulp tasks. Why?

To demonstrate the problem with `.pipe()`, consider the following `Gulpfile.js`:
```js
import gulp from "gulp";
import transform from "gulp-transform-file";

export default () => gulp.src("src/**/*.png", { encoding: false })
    .pipe(transform.append("Uh, oh!", { contentType: 'auto' }))
    .pipe(gulp.dest("dist"));
```

This `Gulpfile.js` appears to be perfectly valid and will raise no complaints from TypeScript. However, when we end up running `gulp`, we get the following output:
```shell
[12:30:00] Using gulpfile C:\test\gulpfile.js
[12:30:00] Starting 'default'...
[12:30:00] The following tasks did not complete: default
Did you forget to signal async completion?
```

What happened? Well, let's add an [`.on('error')`](https://nodejs.org/api/stream.html#event-error) handler to the stream immediately following the file transformation to see what's happening:
```js
export default () => gulp.src("src/**/*.png", { encoding: false })
    .pipe(append("Uh, oh!", { contentType: 'auto' }))
    .on('error', (error) => console.error(error))
    .pipe(gulp.dest("dist"));
```

When we call `gulp` this time, we get the following output instead:
```shell
[12:35:00] Using gulpfile C:\test\gulpfile.js
[12:35:00] Starting 'default'...
TransformationError: Transformation 'append' using the Core API Failed!
[Caused by]: TypeError: Expected Buffer data but received a string.
    at assertIsDataType (file:///C:/test/node_modules/gulp-transform-file/dist/common/common-dependent.js:476:11)
    at assertIsContentType (file:///C:/test/node_modules/gulp-transform-file/dist/common/common-dependent.js:488:12)
    at assertMatchingContentTypes (file:///C:/test/node_modules/gulp-transform-file/dist/common/private-dependent.js:21:12)
    at getInjectedContents (file:///C:/test/node_modules/gulp-transform-file/dist/internal/utils.js:35:81)
    at async file:///C:/test/node_modules/gulp-transform-file/dist/internal/api-functions/core.js:4:109
    at async processFileContents (file:///C:/test/node_modules/gulp-transform-file/dist/internal/core.js:26:32)
    at async transformFileContents (file:///C:/test/node_modules/gulp-transform-file/dist/internal/core.js:49:29)
[API Call] append
    at default (file:///C:/test/gulpfile.js:5:11)
    at taskWrapper (C:\test\node_modules\undertaker\lib\set-task.js:13:15)
    at bound (node:domain:433:15)
    at runBound (node:domain:444:12)
    at asyncRunner (C:\test\node_modules\async-done\index.js:52:18)
    at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
[12:35:00] The following tasks did not complete: default
Did you forget to signal async completion?
```

So what went wrong? To start, consider the fact that our Gulp stream contains image files. This is evident by the first line in the task:
```js
gulp.src("src/**/*.png", { encoding: false })
```

However, notice that when we call the `append()` transformation, we pass in `string` data:
```js
.pipe(append("Uh, oh!", { contentType: 'auto' }))
```

Because we passed `{ contentType: 'auto' }` to `append()` and the images passing through the stream are binary files, the transformation will use a `Buffer` to represent their contents. However, this means that `append()` *expects* a `Buffer` as well. As a result, when we pass a `string` to `append()`, the transformation fails, and an error is thrown.

This example demonstrates the main problem with using the `.pipe()` method to compose your tasks: **errors are not forwarded through the stream**. If an error occurs *anywhere* in the stream, the stream will be prematurely closed, the error will be lost, and `Gulp` will most likely complain about you failing to signal completion.

There are a couple ways you can address this. One method is to attach an `.on('error')` handler to the stream following the transformation and either pass the error to the callback function provided by the task runner or re-throw it:
```js
export default (cb) => gulp.src("./src/**/*.png", { encoding: false })
    .pipe(transform.append("Uh, oh!", { contentType: 'auto' })).on('error', cb)
    .pipe(gulp.dest("./dist"));
```

Now, Gulp properly receives the error and terminates as expected:
```shell
[12:40:00] Using gulpfile C:\test\gulpfile.js
[12:40:00] Starting 'default'...
[12:40:00] 'default' errored after 25 ms
[12:40:00] TransformationError: Transformation 'append' using the Core API Failed!
[Caused by]: TypeError: Expected Buffer data but received a string.
    at assertIsDataType (file:///C:/test/node_modules/gulp-transform-file/dist/common/common-dependent.js:476:11)
    at assertIsContentType (file:///C:/test/node_modules/gulp-transform-file/dist/common/common-dependent.js:488:12)
    at assertMatchingContentTypes (file:///C:/test/node_modules/gulp-transform-file/dist/common/private-dependent.js:21:12)
    at getInjectedContents (file:///C:/test/node_modules/gulp-transform-file/dist/internal/utils.js:35:81)
    at async file:///C:/test/node_modules/gulp-transform-file/dist/internal/api-functions/core.js:4:109
    at async processFileContents (file:///C:/test/node_modules/gulp-transform-file/dist/internal/core.js:26:32)
    at async transformFileContents (file:///C:/test/node_modules/gulp-transform-file/dist/internal/core.js:49:29)
[API Call] append
    at default (file:///C:/test/gulpfile.js:5:11)
    at taskWrapper (C:\test\node_modules\undertaker\lib\set-task.js:13:15)
    at bound (node:domain:433:15)
    at runBound (node:domain:444:12)
    at asyncRunner (C:\test\node_modules\async-done\index.js:52:18)
    at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
```

While this method works, the downside is that it has to be done for *every* transformation and plugin used in the Gulp stream in order for the task runner to properly receive any errors raised by the plugins:
```js
export default (cb) => gulp.src("src/**/*.html")
    .pipe(insertBefore(/(?<!foo)bar/g, "foo")).on('error', cb)
    .pipe(insertAfter(/foo(?!bar)/g, "bar")).on('error', cb)
    .pipe(wrapSelection("foobar", "***")).on('error', cb)
    .pipe(gulp.dest("dist"));
```

This is where the [`pipeline()` function](https://nodejs.org/api/stream.html#streampipelinestreams-options) comes in. Unlike the `.pipe()` method, the `pipeline()` function is designed to properly forward errors through the stream in a way that makes error handling significantly less verbose and more straightforward. Let's rewrite the previous example using `pipeline()` instead:
```js
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import { insertBefore, insertAfter, wrapSelection } from "gulp-transform-file";

export default () => pipeline(
    gulp.src("src/**/*.html"),
    insertBefore(/(?<!foo)bar/g, "foo"),
    insertAfter(/foo(?!bar)/g, "bar"),
    wrapSelection("foobar", "***"),
    gulp.dest("dist")
);
```

The `pipeline()` function makes it possible to ensure that Gulp receives any errors that are thrown and terminates properly without having to attach an error handler to each individual transformation and plugin. As such, it is strongly recommended that you use the `pipeline()` function over the `.pipe()` method when composing your tasks whenever possible.


## Building the Project and Generating the Docs
Start by cloning the repository and installing the development dependencies:
```shell
git clone https://github.com/FusedKush/gulp-transform-file
npm install
```

The code should automatically be built upon running `npm install`. However, you can still build the code manually at anytime using any of the following commands:
```shell
npm run build
gulp
gulp typescript
```

> [!NOTE] 
> By default, sourcemaps are not generated with the output files.
> 
> To generate sourcemaps, use the `--generate-sourcemaps` switch when building the project or the `build-with-sourcemaps` npm script:
> ```shell
> npm run build:with-sourcemaps
> gulp --generate-sourcemaps
> gulp typescript --generate-sourcemaps
> ```

> [!IMPORTANT]
> By default, the build task attempts to only re-build modified files on subsequent builds to speed up build times where possible.
>
> To force all files to be included in the *next* build, you can re-save the `tsconfig.json` file or remove the `/dist` folder.
> 
> To **always** build all files, use one of the following options:
> ```shell
> npm run build:full-builds
> gulp --full-builds
> gulp typescript --full-builds
> ```


### Generating the Docs
There are two types of API documentation that can be generated:
- *Public* documentation for the public APIs only.
- *Private* documentation for **all** of the documented APIs.

The API documentation is output in the `/docs` folder and can be generated in both HTML and Markdown formats.

The following table summarizes all of the available Gulp tasks for generating the API documentation:

| NPM Script                    | Gulp Task           | Public HTML Documentation | Public Markdown Documentation | Private HTML Documentation | Private Markdown Documentation |
| ----------------------------- | ------------------- | ------------------------- | ----------------------------- | -------------------------- | ------------------------------ |
| `docs`              | `docs`              | ✔️                       | ✔️                            | ✔️                        | ✔️                             |
| `docs:public`       | `docs-public`       | ✔️                       | ✔️                            | ❌                        | ❌                             |
| `docs:private`      | `docs-private`      | ❌                       | ❌                            | ✔️                        | ✔️                             |
| `docs:html`         | `docs-html`         | ✔️                       | ❌                            | ✔️                        | ❌                             |
| `docs:md`           | `docs-md`           | ❌                       | ✔️                            | ❌                        | ✔️                             |
| `docs:public:html`  | `docs-public-html`  | ✔️                       | ❌                            | ❌                        | ❌                             |
| `docs:public:md`    | `docs-public-html`  | ❌                       | ✔️                            | ❌                        | ❌                             |
| `docs:private:html` | `docs-private-html` | ❌                       | ❌                            | ✔️                        | ❌                             |
| `docs:private:md`   | `docs-private-md`   | ❌                       | ❌                            | ❌                        | ✔️                             |

> [!WARNING]
> Because the API documentation has to be completed re-generated every time, these tasks can sometimes take a considerable amount of time to run, particularly when generating multiple types of documentation at the same time.

> [!CAUTION]
> A strange bug has been observed in VS Code where one or more CPU cores may become fully utilized after running any of the tasks that generate more than one type or format of API documentation (`docs`, `docs-public`, `docs-private`, `docs-html`, and `docs-md`) while specific files are open (e.g., the project `README.md`).
>
> To avoid this issue, close any problematic files before running the tasks. If the tasks have already been run, close and re-open the last edited file(s) or restart VS Code to return CPU usage to normal.


### Watching the Source Code Files
When working on the project, you can use `npm run watch` to watch the source code files and automatically run the build tasks.

You can also re-generate the public and/or private API documentation every time the watched files are modified by using the `--watch-docs` option when running the build task:
```shell
npm run watch:with-docs
npm run watch:with-public-docs
npm run watch:with-private-docs
gulp watch --watch-docs
gulp watch --watch-docs true
gulp watch --watch-docs public
gulp watch --watch-docs private
```

> [!NOTE] 
> By default, sourcemaps are not generated with the output files.
> 
> To generate sourcemaps, use the `--generate-sourcemaps` switch when running the watch task or the `watch-with-sourcemaps` npm script:
> ```shell
> npm run watch:with-sourcemaps
> gulp watch --generate-sourcemaps
> ```

> [!IMPORTANT]
> By default, the watch task attempts to only re-build modified files on subsequent builds to speed up build times where possible.
>
> To force all files to be included in the *next* build to take place, you can re-save the `tsconfig.json` file or remove the `/dist` folder.
> 
> To **always** build all files, use one of the following options when running the watch task:
> ```shell
> npm run watch:full-builds
> npm run watch --full-builds
> ```