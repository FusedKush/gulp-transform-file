[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [BaseOptions](../../../README.md) / [OptionOverridesHandler](../README.md) / Result

# Type Alias: Result\<OptionsT\>

```ts
type Result<OptionsT> = 
  | SyncResult<OptionsT>
| AsyncResult<OptionsT>;
```

Defined in: common/public-dependent.ts:3675

A union type comprised of the types that can be
returned as the result of an _option overrides handler function_.

The handler function should return an object containing
the [transformation options](../../../type-aliases/OverriddenOptions.md) to
use for the current `file` being transformed only.

Any options not specified in the returned object will use the
values passed to the transformation function or fall
back to the default values.

Returning `null`, `undefined`, or nothing at all indicates that the
transformation options passed to the transformation function
should be used for the current `file` being transformed.

The handler function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
asynchronous work, in which case, the handler function will
automatically be `await`ed.

The synchronous and asynchronous-specific subsets of this type
are [SyncResult](SyncResult.md) and [AsyncResult](AsyncResult.md), respectively.

## Type Parameters

### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../../../../../interfaces/AllTransformationOptions.md) = [`AllTransformationOptions`](../../../../../interfaces/AllTransformationOptions.md)

The [transformation options](../../../../../interfaces/AllTransformationOptions.md) available to
   the transformation being performed.

   The eligible transformation options that can be overridden
   will be derived from this type.

## See

 - [SyncResult](SyncResult.md)
 - [AsyncResult](AsyncResult.md)
