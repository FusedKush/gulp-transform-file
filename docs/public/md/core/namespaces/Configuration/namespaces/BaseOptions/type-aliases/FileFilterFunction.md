[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [BaseOptions](../README.md) / FileFilterFunction

# Type Alias: FileFilterFunction()

```ts
type FileFilterFunction = (file) => FilterResult;
```

Defined in: common/public-dependent.ts:3164

A function responsible for filtering out files passing
through a Gulp stream and conditionally apply transformations.

> [!IMPORTANT]
> Filtering out a file will cause it to be passed
> along through the stream *unmodified*, and it does **not**
> completely discard the file or cause it to be missing from the output.

Functions of this type are primarily intended to be passed to the
[`fileFilter`](../namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter) option.

## Parameters

### file

[`Vinyl`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the current file
   in the Gulp stream being processed.

## Returns

[`FilterResult`](../../../../Types/type-aliases/FilterResult.md)

The filter function should return `true` to indicate
   that `file` should be transformed or return `false`
   to indicate that it should not.

   Returning `undefined` or nothing at all has the same
   effect as returning `true`.

   The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the filter function will
   automatically be `await`ed.

## See

 - [ContentTypeHandler](ContentTypeHandler.md)
 - [OptionOverridesHandler](OptionOverridesHandler.md)
