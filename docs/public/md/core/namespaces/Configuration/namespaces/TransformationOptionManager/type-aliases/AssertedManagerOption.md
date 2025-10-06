[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [TransformationOptionManager](../README.md) / AssertedManagerOption

# Type Alias: AssertedManagerOption\<T\>

```ts
type AssertedManagerOption<T> = TransformationOptionManager & { [K in T]: Required<AllTransformationOptions>[K] };
```

Defined in: common/common-dependent.ts:1155

## Type Parameters

### T

`T` *extends* [`SupportedOptions`](SupportedOptions.md)
