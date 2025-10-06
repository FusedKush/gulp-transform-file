[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [BaseOptions](../../../README.md) / [ContentTypeHandler](../README.md) / MethodInterface

# Interface: MethodInterface

Defined in: common/public-dependent.ts:3275

An interface containing an optional [ContentTypeHandler](../../../type-aliases/ContentTypeHandler.md).

Interfaces of this type are used to ensure that TypeScript
displays the proper signature for the [`contentTypeHandler`](#contenttypehandler) option

## Extended by

- [`AutomaticContentTypeOptions`](../../../interfaces/AutomaticContentTypeOptions.md)

## Methods

### contentTypeHandler()?

```ts
optional contentTypeHandler(file): Result;
```

Defined in: common/public-dependent.ts:3306

A [function](../../../type-aliases/ContentTypeHandler.md) that will be used to determine whether
to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents of each file
from a Gulp stream being transformed.

#### Parameters

##### file

[`File`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the current file
   in the Gulp stream being processed.

#### Returns

[`Result`](../type-aliases/Result.md)

The handler function should return `'string'` to indicate that a
   `string` is to be used to represent the contents of `file` or
   `'buffer'` to indicate that a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) should be used.

   Returning `undefined` or nothing at all indicates that the
   default [Contents](../../../../../../Types/type-aliases/Contents.md) should be used, which is determined
   by the file extension of the `file`.

   If you only need to map [File Extensions](https://gulpjs.com/docs/en/api/vinyl)
   to specific [Content Types](../../../../../../Types/type-aliases/ContentType.md),
   see fileExtensionContentTypes \`fileExtensionContentTypes\`.

   The handler function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the handler function will
   automatically be `await`ed.

#### See

 - [ContentTypeHandler](../../../type-aliases/ContentTypeHandler.md)
 - [`fileExtensionContentTypes`](../../../interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
