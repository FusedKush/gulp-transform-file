[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [BaseOptions](../../../README.md) / [OptionOverridesHandler](../README.md) / MethodInterface

# Interface: MethodInterface\<OptionsT\>

Defined in: common/public-dependent.ts:3509

An interface containing an optional [OptionOverridesHandler](../../../type-aliases/OptionOverridesHandler.md).

Interfaces of this type are used to ensure that TypeScript
displays the proper signature for the [`optionOverrides`](#optionoverrides) option.

## Extended by

- [`BasicOptions`](../../../interfaces/BasicOptions.md)
- [`AllOptions`](../../../../SearchOptions/interfaces/AllOptions.md)

## Type Parameters

### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../../../../../interfaces/AllTransformationOptions.md) = [`AllTransformationOptions`](../../../../../interfaces/AllTransformationOptions.md)

The [transformation options](../../../../../interfaces/AllTransformationOptions.md) available to
   the transformation being performed.

   The eligible transformation options that can be overridden
   will be derived from this type.

## Function Types

### optionOverrides()?

```ts
optional optionOverrides(file): Result<OptionsT>;
```

Defined in: common/public-dependent.ts:3547

A handler function responsible for overriding one
or more [transformation options](../../../type-aliases/OverriddenOptions.md)
for specific files from the Gulp stream being transformed.

While [most transformation options are supported](../../../type-aliases/OverriddenOptions.md),
the following options are *not* supported and cannot be overridden:
- [`contentType`](../../../interfaces/BasicOptions.md#contenttype)
- [`fileFilter`](../../FileFilterFunction/interfaces/MethodInterface.md#filefilter)
- [`contentTypeHandler`](../../ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
- [`fileExtensionContentTypes`](../../../interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
- `optionOverrides`

#### Parameters

##### file

[`File`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the current file
   in the Gulp stream being transformed.

#### Returns

[`Result`](../type-aliases/Result.md)\<`OptionsT`\>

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
