[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Types](../../../../../README.md) / [DataType](../../../README.md) / [TypeofOperatorResult](../README.md) / PrefixedResultString

# Type Alias: PrefixedResultString

```ts
type PrefixedResultString = 
  | "undefined"
  | "an object"
  | `a ${Exclude<TypeofOperatorResult, "object" | "undefined">}`;
```

Defined in: common/public-standalone.ts:580

A union of `string` values representing 
the *Prefixed* [TypeofOperatorResult](../../../type-aliases/TypeofOperatorResult.md)s
returned by the `typeof` operator.

## See

[TypeofOperatorResult](../../../type-aliases/TypeofOperatorResult.md)
