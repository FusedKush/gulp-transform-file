[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [TransformationOptionManager](../README.md) / LimitedManager

# Type Alias: LimitedManager\<UnsupportedOptionsT\>

```ts
type LimitedManager<UnsupportedOptionsT> = Omit<TransformationOptionManager<UnsupportedOptionsT>, UnsupportedOptionsT>;
```

Defined in: common/common-dependent.ts:1168

A type representing a [TransformationOptionManager](../../../classes/TransformationOptionManager.md)
object that does not contain any [transformation options](../../../interfaces/AllTransformationOptions.md)
considered to be *unsupported*.

## Type Parameters

### UnsupportedOptionsT

`UnsupportedOptionsT` *extends* keyof [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md) = `never`

The names of the [transformation options](../../../interfaces/AllTransformationOptions.md)
                                 to be marked as *unsupported*.
