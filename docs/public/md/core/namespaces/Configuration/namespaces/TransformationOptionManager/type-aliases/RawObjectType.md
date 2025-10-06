[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [TransformationOptionManager](../README.md) / RawObjectType

# Type Alias: RawObjectType\<UnsupportedOptionsT, FrozenT\>

```ts
type RawObjectType<UnsupportedOptionsT, FrozenT> = FrozenT extends true ? Readonly<Omit<AllTransformationOptions, UnsupportedOptionsT>> : Omit<AllTransformationOptions, UnsupportedOptionsT>;
```

Defined in: common/common-dependent.ts:1186

A raw `object` type containing any [transformation options](../../../interfaces/AllTransformationOptions.md)
that were set in an [TransformationOptionManager](../../../classes/TransformationOptionManager.md) object.

Any [transformation options](../../../interfaces/AllTransformationOptions.md) considered
to be *unsupported* will **not** be present in the raw `object`.

## Type Parameters

### UnsupportedOptionsT

`UnsupportedOptionsT` *extends* keyof [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md) = `never`

The names of the [transformation options](../../../interfaces/AllTransformationOptions.md)
                                 to be marked as *unsupported*.

### FrozenT

`FrozenT` *extends* `boolean` = `false`

Indicates whether or not the raw `object`
                                 has been [frozen](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze).
