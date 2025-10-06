[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / TransformerHandlerFunction

# Type Alias: TransformerHandlerFunction()\<ContentsT\>

```ts
type TransformerHandlerFunction<ContentsT> = (contents, file, chunk?) => ContentHandlerResult<ContentsT>;
```

Defined in: common/public-dependent.ts:2899

A handler function called for each applicable file
passing through a Gulp stream responsible for returning
the transformed file contents or chunk.

The handler function is called for each file that passes through
the stream (unless a [`fileFilter`](../../Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
has been specified).

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](Contents.md) = [`Contents`](Contents.md)

The [Contents](Contents.md) type being used to represent the contents
                         of the current `file` from the Gulp stream being transformed.

## Parameters

### contents

`ContentsT`

### file

[`Vinyl`](https://gulpjs.com/docs/en/api/vinyl)

### chunk?

[`ChunkDetails`](../classes/ChunkDetails.md)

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

                         Returning a falsy value (such as `false`, an empty `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer),
                         or not returning anything at all) will prevent the contents of the current file
                         or chunk from being transformed. This can be useful for conditionally applying
                         transformations and filtering out specific files from being modified. However,
                         you can also use the [`fileFilter`](../../Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter) option
                         to achieve the same effect.

                         The handler function can also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
                         asynchronous work, in which case, the handler function will
                         automatically be `await`ed.

## See

 - [InjectedContentsHandler](InjectedContentsHandler.md)
 - [InsertedContentsHandler](InsertedContentsHandler.md)
 - [ReplacedContentsHandler](ReplacedContentsHandler.md)
