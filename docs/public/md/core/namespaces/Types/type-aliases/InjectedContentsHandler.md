[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / InjectedContentsHandler

# Type Alias: InjectedContentsHandler()\<ContentsT\>

```ts
type InjectedContentsHandler<ContentsT> = (file, contents) => ContentHandlerResult<ContentsT>;
```

Defined in: common/public-dependent.ts:2732

A handler function called for each applicable file
passing through a Gulp stream responsible for returning
the data to be injected into one or more files.

The handler function is called for each file that passes through
the stream (unless a [`fileFilter`](../../Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
has been specified).

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](Contents.md) = [`Contents`](Contents.md)

The [Contents](Contents.md) type being used to represent the contents
                         of the current `file` from the Gulp stream being transformed.

## Parameters

### file

[`Vinyl`](https://gulpjs.com/docs/en/api/vinyl)

### contents

`ContentsT`

## Returns

[`ContentHandlerResult`](ContentHandlerResult.md)\<`ContentsT`\>

The handler function should return a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing
                         the data to be injected into the corresponding file from the Gulp stream.

                         The type of data that has to be returned by the handler function
                         is determined by the InjectionOptions.contentType \`contentType\` option
                         and (if set to `'auto'`), the
                         [`contentTypeHandler`](../../Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                         and [`fileExtensionContentTypes`](../../Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                         options.

                         Despite the contents of the file or current chunk being passed
                         to the handler function as the second argument, you should only
                         return the data for the transformation, and you do **not** need
                         to return the contents of the file or chunk from the handler function.

                         Returning any of the following values will prevent any data from being injected
                         into the contents of the current file from the Gulp stream being processed:
                         - An empty `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
                         - `null`
                         - An [empty function result](EmptyFunctionResult.md)

                         This can be useful for conditionally applying transformations and
                         filtering out specific files from being modified. However, you can
                         also use the [`fileFilter`](../../Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter) option
                         to achieve the same effect.

                         The handler function can also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
                         asynchronous work, in which case, the handler function will
                         automatically be `await`ed.

## See

 - [InsertedContentsHandler](InsertedContentsHandler.md)
 - [ReplacedContentsHandler](ReplacedContentsHandler.md)
 - [TransformerHandlerFunction](TransformerHandlerFunction.md)
