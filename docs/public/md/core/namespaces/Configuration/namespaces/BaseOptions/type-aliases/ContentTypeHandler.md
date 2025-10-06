[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [BaseOptions](../README.md) / ContentTypeHandler

# Type Alias: ContentTypeHandler()

```ts
type ContentTypeHandler = (file) => Result;
```

Defined in: common/public-dependent.ts:3252

A handler function responsible for determining whether to use
a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents
of each file from a Gulp stream being transformed.

If you only need to map [File Extensions](https://gulpjs.com/docs/en/api/vinyl)
to specific [Content Types](../../../../Types/type-aliases/ContentType.md),
see [FileExtensionContentTypeMap](FileExtensionContentTypeMap.md)s instead.

Functions of this type are primarily intended to be passed to the
[`contentTypeHandler`](../namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler) option.

## Parameters

### file

[`Vinyl`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the current file
   in the Gulp stream being processed.

## Returns

[`Result`](../namespaces/ContentTypeHandler/type-aliases/Result.md)

The handler function should return `'string'` to indicate
   that a `string` is to be used to represent the contents
   of `file` or `'buffer'` to indicate that a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
   should be used.

   Returning `undefined` or nothing at all indicates that the
   default [Contents](../../../../Types/type-aliases/Contents.md) should be used, which is determined
   by the file extension of the `file`.

   The handler function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the handler function will
   automatically be `await`ed.
