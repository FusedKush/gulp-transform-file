[**gulp-transform-file v0.0.1**](../README.md)

***

[gulp-transform-file](../modules.md) / core

# core

The Core API for the `gulp-transform-string` plugin,
which exposes the main Transformation API and transformation functions
used to transform the contents of files passing through
the Gulp Stream.

All of the other modules and associated APIs exposed by this
plugin are based on the Core API.

## Usage
The Core API is accessible via the main module for the plugin:
```ts
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import transformFile from "gulp-transform-file";

const options = {
   limit: 5,
   searchFromEnd: true
} as transformFile.Configuration.ReplacementOptions;

// Using the recommended pattern
export default () => pipeline(
    gulp.src("src/*"),
    transformFile.replace("bar", "baz", options),
    gulp.dest("dist")
);

// Using the classic Gulp pattern
export default () => gulp.src("src/*")
    .pipe(transformFile.replace("bar", "baz", options))
    .pipe(gulp.dest("dist"));
```

It can also be directly imported:
```ts
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import core, { insertBefore, insertAfter } from "gulp-transform-string/core";

const options = {
   limit: false,
   caseInsensitive: true
} as core.Configuration.InsertionOptions;

// Using the recommended pattern
export default () => pipeline(
    gulp.src("src/*"),
    insertBefore("foobar", "<b>", options),
    insertAfter("foobar", "</b>", options),
    gulp.dest("dist")
);

// Using the classic Gulp pattern
export default () => gulp.src("src/*")
    .pipe(insertBefore("foobar", "<b>", options))
    .pipe(insertAfter("foobar", "</b>", options))
    .pipe(gulp.dest("dist"));
```

> [!IMPORTANT]
> When using the interfaces and types exposed as part of the Transformation API,
> it is generally necessary to use `as const satisfies` assertions wherever possible
> to ensure that the transformation functions are properly typed when passing the options to them:
> 
> ```ts
> import { Configuration, Types } from "gulp-transform-files/core";
> 
> const target = /bar([rz])/ as const satisfies Types.MatchTarget<string>;
> 
> const options = {
>    matchFileLineEndings: true,
>    limit: 3
> } as const satisfies Configuration.ReplacementOptions<string, typeof target>;
> 
> const handlerFn: Types.ReplacedContentsHandler<string, typeof target> = (
>    (match, target, file, chunk) => ("bla" + match.groups[0])
> );
> ```

The Core API also provides the ability to listen for
[events](namespaces/Events/enumerations/TransformationEvent.md) emitted by transformation functions
by attaching listeners to the transformation functions being called
or to the plugin itself:
```ts
import { Events, replace } from "gulp-transform-file/core";

// Listen for events emitted by the replace() transformation
replace.on(
     Events.TransformationEvent.TRANSFORMATION_START,
    (transformation) => console.log(`Transformation '${transformation}' starting!`)
);

// Listen for events emitted by *any* transformation
Events.pluginEvents
    .on(
       'beforeFileTransformation',
       (transformation, file, contents, chunk) => console.log(`Transforming File '${file.basename}'`)
   ).on(
       'afterFileTransformation',
       (transformation, file, contents, chunk) => console.log(`Finished Transforming File '${file.basename}'`)
   );
);
```

The Core API also exposes the ability to customize specific
aspects of the plugin, including the [default options](namespaces/Configuration/classes/PluginConfiguration.md#defaultoptions)
used for all of the transformation functions:
```ts
import { Configuration } from "gulp-transform-files/core";

// By property assignment
Configuration.PluginConfiguration.defaultOptions.errorReportingLevel = 'strict';

// By object assignment
Configuration.PluginConfiguration.defaultOptions = {
    limit: false,
    searchFromEnd: true
};
```

## Other Members

- [addEventEmitterToObject](functions/addEventEmitterToObject.md)

## Transformation API

The Core Transformation API containing the errors, types,
and configuration interfaces powering the `gulp-transform-files` plugin.

- [Configuration](namespaces/Configuration/README.md)
- [Constants](namespaces/Constants/README.md)
- [Errors](namespaces/Errors/README.md)
- [Events](namespaces/Events/README.md)
- [Types](namespaces/Types/README.md)

## Transformation Functions

The Core Transformation Functions used to perform *transformations*
on the contents of files passing through a Gulp stream.

- [prepend](interfaces/prepend.md)
- [append](interfaces/append.md)
- [insertBefore](interfaces/insertBefore.md)
- [insertAfter](interfaces/insertAfter.md)
- [wrapContents](interfaces/wrapContents.md)
- [wrapSelection](interfaces/wrapSelection.md)
- [replace](interfaces/replace.md)
- [transform](interfaces/transform.md)
