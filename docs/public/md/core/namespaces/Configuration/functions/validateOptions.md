[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Configuration](../README.md) / validateOptions

# Function: validateOptions()

## Call Signature

```ts
function validateOptions<OptionsT>(options, validationOptions?): asserts options is OptionsT;
```

Defined in: common/common-dependent.ts:1435

Validate the provided [transformation options object](../type-aliases/TransformationOptions.md),
throwing an error if any of the specified properties are invalid.

To test if an object contains valid options without throwing,
use the [`throwCause`](../namespaces/validateOptions/interfaces/ValidationOptions.md#throwcause)
validation option.

### Type Parameters

#### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../interfaces/AllTransformationOptions.md) = [`AllTransformationOptions`](../interfaces/AllTransformationOptions.md)

The type of the [options object](../type-aliases/TransformationOptions.md) being asserted.

### Parameters

#### options

`unknown`

The [transformation options](../interfaces/AllTransformationOptions.md) being validated.

#### validationOptions?

[`ValidationOptions`](../namespaces/validateOptions/interfaces/ValidationOptions.md)

### Returns

`asserts options is OptionsT`

### Throws

An [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if any of the specified `options` are invalid.

## Call Signature

```ts
function validateOptions<OptionsT>(options, validationOptions?): options is OptionsT;
```

Defined in: common/common-dependent.ts:1442

### Type Parameters

#### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../interfaces/AllTransformationOptions.md) = [`AllTransformationOptions`](../interfaces/AllTransformationOptions.md)

### Parameters

#### options

`unknown`

#### validationOptions?

[`ValidationOptions`](../namespaces/validateOptions/interfaces/ValidationOptions.md) & `object`

### Returns

`options is OptionsT`
