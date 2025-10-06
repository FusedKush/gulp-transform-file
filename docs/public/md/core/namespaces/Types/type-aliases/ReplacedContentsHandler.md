[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / ReplacedContentsHandler

# Type Alias: ReplacedContentsHandler\<ContentsT, TargetT\>

```ts
type ReplacedContentsHandler<ContentsT, TargetT> = ContentMatcherFunction<ContentsT, TargetT>;
```

Defined in: common/public-dependent.ts:2855

A handler function called for each applicable file
passing through a Gulp stream responsible for returning
the data one or more matching segments are to be replaced with.

The handler function is called for every applicable match within the
contents of each file that passes through the stream
(unless a [`fileFilter`](../../Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter) and/or
InsertionOptions.matchFilter \`matchFilter\` has been specified).

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](Contents.md) = [`Contents`](Contents.md)

The [Contents](Contents.md) type used to represent the contents
                     of the current `file` in the Gulp stream being transformed.

### TargetT

`TargetT` *extends* [`MatchTarget`](MatchTarget.md) = [`MatchTarget`](MatchTarget.md)\<`ContentsT`\>

The type of the [MatchTarget](MatchTarget.md) that was used
                     to match the [matching segment](MatchDetails.md).

## Returns

The handler function should return a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) containing
                     the data one or more matching segments from the current `file` from the Gulp stream
                     are to be replaced with.

                     The type of data that has to be returned by the handler function
                     is determined by the InjectionOptions.contentType \`contentType\` option
                     and (if set to `'auto'`), the
                     [`contentTypeHandler`](../../Configuration/namespaces/BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
                     and [`fileExtensionContentTypes`](../../Configuration/namespaces/BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
                     options.

                     Returning any of the following values will prevent any data from being replaced
                     in the contents of the current file from the Gulp stream being processed:
                     - An empty `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
                     - `null`
                     - An [empty function result](EmptyFunctionResult.md)

                     This can be useful for conditionally applying transformations and
                     filtering out specific files and/or matches from being modified.
                     However, you can also use the [`fileFilter`](../../Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
                     and InsertionOptions.matchFilter \`matchFilter\` options
                     to achieve the same effect.

                     The handler function can also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
                     asynchronous work, in which case, the handler function will
                     automatically be `await`ed.

## See

 - [InjectedContentsHandler](InjectedContentsHandler.md)
 - [InsertedContentsHandler](InsertedContentsHandler.md)
 - [TransformerHandlerFunction](TransformerHandlerFunction.md)
