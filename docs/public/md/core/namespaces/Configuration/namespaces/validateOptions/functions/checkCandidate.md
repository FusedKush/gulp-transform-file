[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [validateOptions](../README.md) / checkCandidate

# Function: checkCandidate()

## Call Signature

```ts
function checkCandidate<OptionsT, OptionNameT, OptionValueT>(
   options, 
   optionName, 
   newValue, 
   validationOptions?): asserts options is OptionsT & Record<OptionNameT, OptionValueT>;
```

Defined in: common/common-dependent.ts:1874

### Type Parameters

#### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)

#### OptionNameT

`OptionNameT` *extends* `string` \| `number` \| `symbol`

#### OptionValueT

`OptionValueT`

### Parameters

#### options

[`Readonly`](https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype)\<`OptionsT`\>

#### optionName

`OptionNameT`

#### newValue

`OptionValueT`

#### validationOptions?

[`SingleOptionValidationOptions`](../type-aliases/SingleOptionValidationOptions.md)

### Returns

`asserts options is OptionsT & Record<OptionNameT, OptionValueT>`

## Call Signature

```ts
function checkCandidate<OptionsT, OptionNameT, OptionValueT>(
   options, 
   optionName, 
   newValue, 
   validationOptions?): options is OptionsT & Record<OptionNameT, OptionValueT>;
```

Defined in: common/common-dependent.ts:1884

### Type Parameters

#### OptionsT

`OptionsT` *extends* [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)

#### OptionNameT

`OptionNameT` *extends* `string` \| `number` \| `symbol`

#### OptionValueT

`OptionValueT`

### Parameters

#### options

[`Readonly`](https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype)\<`OptionsT`\>

#### optionName

`OptionNameT`

#### newValue

`OptionValueT`

#### validationOptions?

[`SingleOptionValidationOptions`](../type-aliases/SingleOptionValidationOptions.md)

### Returns

`options is OptionsT & Record<OptionNameT, OptionValueT>`
