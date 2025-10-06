[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [BaseOptions](../../../README.md) / [OptionOverridesHandler](../README.md) / SyncResult

# Type Alias: SyncResult\<OptionsT\>

```ts
type SyncResult<OptionsT> = 
  | OverriddenOptions<OptionsT>
  | null
  | EmptyFunctionResult;
```

Defined in: common/public-dependent.ts:3587

A union type comprised of the types that can be
returned as the result of a _**synchronous** option overrides handler function_.

The handler function should return an object containing
the [transformation options](../../../type-aliases/OverriddenOptions.md) to
use for the current `file` being transformed only.

Any options not specified in the returned object will use the
values passed to the transformation function or fall
back to the default values.

Returning `null`, `undefined`, or nothing at all indicates that the
transformation options passed to the transformation function
should be used for the current `file` being transformed.

[AsyncResult](AsyncResult.md) is the asynchronous counterpart of this type
whose union with this type forms [Result](Result.md).

## Type Parameters

### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../../../../../interfaces/AllTransformationOptions.md) = [`AllTransformationOptions`](../../../../../interfaces/AllTransformationOptions.md)

The [transformation options](../../../../../interfaces/AllTransformationOptions.md) available to
   the transformation being performed.

   The eligible transformation options that can be overridden
   will be derived from this type.

## See

 - [AsyncResult](AsyncResult.md)
 - [Result](Result.md)
