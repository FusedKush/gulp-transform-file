[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [DataType](../README.md) / TypeofOperatorType

# Type Alias: TypeofOperatorType\<T\>

```ts
type TypeofOperatorType<T> = Pick<TypeofOperatorMap, T>[keyof Pick<TypeofOperatorMap, T>];
```

Defined in: common/public-standalone.ts:547

A union type comprised of the types corresponding to
each of the [TypeofOperatorResult](TypeofOperatorResult.md)s returned
by the `typeof` operator.

For the `string` values returned by the
`typeof` operator themselves, see [TypeofOperatorResult](TypeofOperatorResult.md).

## Type Parameters

### T

`T` *extends* [`TypeofOperatorResult`](TypeofOperatorResult.md) = [`TypeofOperatorResult`](TypeofOperatorResult.md)

The [TypeofOperatorResult](TypeofOperatorResult.md) whose
             corresponding type is being determined.

             Defaults to all of the [TypeofOperatorResult](TypeofOperatorResult.md)s,
             which returns a union of all of the corresponding types.

## See

[TypeofOperatorResult](TypeofOperatorResult.md)
