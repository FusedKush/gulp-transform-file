[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [DataType](../README.md) / TypeofOperatorResult

# Type Alias: TypeofOperatorResult\<T\>

```ts
type TypeofOperatorResult<T> = keyof { [K in keyof TypeofOperatorMap as T extends TypeofOperatorMap[K] ? K : never]: TypeofOperatorMap[K] };
```

Defined in: common/public-standalone.ts:566

A union type comprised of the `string` values
returned by the `typeof` operator.

For the corresponding types for each of
the `TypeofOperatorResult`s, see [TypeofOperatorType](TypeofOperatorType.md).

## Type Parameters

### T

`T` = `any`

The type whose [TypeofOperatorType](TypeofOperatorType.md)
             is being determined.

             Defaults to `any`, which returns a union
             of all of the potential string values.

## See

[TypeofOperatorType](TypeofOperatorType.md)
