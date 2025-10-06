[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [BaseOptions](../../../README.md) / [FileFilterFunction](../README.md) / MethodInterface

# Interface: MethodInterface

Defined in: common/public-dependent.ts:3183

An interface containing an optional [FileFilterFunction](../../../type-aliases/FileFilterFunction.md).

Interfaces of this type are used to ensure that TypeScript
displays the proper signature for the [`fileFilter`](#filefilter) option

## Extended by

- [`BasicOptions`](../../../interfaces/BasicOptions.md)

## Methods

### fileFilter()?

```ts
optional fileFilter(file): FilterResult;
```

Defined in: common/public-dependent.ts:3212

A [function](../../../type-aliases/FileFilterFunction.md) that will be used to filter out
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

[`FilterResult`](../../../../../../Types/type-aliases/FilterResult.md)

The filter function should return `true` to indicate
   that `file` should be transformed or return `false`
   to indicate that it should not.

   Returning `undefined` or nothing at all has the same
   effect as returning `true`.

   The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the filter function will
   automatically be `await`ed.

#### See

[FileFilterFunction](../../../type-aliases/FileFilterFunction.md)
