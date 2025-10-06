[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [BaseOptions](../../../README.md) / [OptionOverridesHandler](../README.md) / AsyncResult

# Type Alias: AsyncResult\<OptionsT\>

```ts
type AsyncResult<OptionsT> = Promise<SyncResult<OptionsT>>;
```

Defined in: common/public-dependent.ts:3638

A union type comprised of the types that can be
returned as the result of an _**asynchronous** option overrides handler function_.

The handler function should return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) that resolves to
an object containing the [transformation options](../../../type-aliases/OverriddenOptions.md) to
use for the current `file` being transformed only.

Any options not specified in the returned object will use the
values passed to the transformation function or fall
back to the default values.

Returning a promise that resolves to `null`, `undefined`, or nothing at all
indicates that the transformation options passed to the transformation function
should be used for the current `file` being transformed.

[SyncResult](SyncResult.md) is the synchronous counterpart of this type
whose union with this type forms [Result](Result.md).

## Type Parameters

### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../../../../../interfaces/AllTransformationOptions.md) = [`AllTransformationOptions`](../../../../../interfaces/AllTransformationOptions.md)

The [transformation options](../../../../../interfaces/AllTransformationOptions.md) available to
   the transformation being performed.

   The eligible transformation options that can be overridden
   will be derived from this type.

## See

 - [SyncResult](SyncResult.md)
 - [Result](Result.md)
