[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Errors](../../../README.md) / [TransformationError](../README.md) / ErrorDetails

# Type Alias: ErrorDetails\<ArgsT, ApiT\>

```ts
type ErrorDetails<ArgsT, ApiT> = Partial<Omit<TransformationDetails.DetailsObject<ArgsT, ApiT>, "transformationEvents">>;
```

Defined in: common/public-dependent.ts:770

Details about the [TransformationError](../../../classes/TransformationError.md).

This interface defines the shared properties exposed by
[TransformationError](../../../classes/TransformationError.md) objects and accepted
via the `options` parameter of the class constructor.

For the actual options accepted by the class constructor,
see [ErrorOptions](../interfaces/ErrorOptions.md).

## Type Parameters

### ArgsT

`ArgsT` *extends* 
  \| `any`[]
  \| [`IArguments`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/arguments) = 
  \| `any`[]
  \| [`IArguments`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/arguments)

The type of the transformationArgs property.

### ApiT

`ApiT` *extends* [`TransformationApi`](../../../../Types/enumerations/TransformationApi.md) = [`TransformationApi`](../../../../Types/enumerations/TransformationApi.md)

The type of the transformationApi property.

## See

[ErrorOptions](../interfaces/ErrorOptions.md)
