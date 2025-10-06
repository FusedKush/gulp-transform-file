[**gulp-transform-file v0.0.1**](../../../../../README.md)

***

[gulp-transform-file](../../../../../modules.md) / [core](../../../../README.md) / [Configuration](../../README.md) / TransformationOptionManager

# TransformationOptionManager

A class capable of managing the [transformation options](../../interfaces/AllTransformationOptions.md)
used when performing file transformations.

As opposed to just using a regular `object`, a `TransformationOptionManager` validates all
options anytime they are modified, allows for specific options to be marked as *unsupported*, and
prevents the addition or removal of any of the designated transformation options.

> [!WARNING]
> `TransformationOptionManager` objects should not be constructed directly using the `new` operator.
> Instead, use the static [`newManager()`](../../classes/TransformationOptionManager.md#newmanager) method to create new `TransformationOptionManager` objects.

## Classes

- [DefaultOptionManager](classes/DefaultOptionManager.md)

## Type Aliases

- [SupportedOptions](type-aliases/SupportedOptions.md)
- [AssertedManagerOption](type-aliases/AssertedManagerOption.md)
- [LimitedManager](type-aliases/LimitedManager.md)
- [RawObjectType](type-aliases/RawObjectType.md)
