[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [FilterResult](../README.md) / SyncResult

# Type Alias: SyncResult

```ts
type SyncResult = 
  | boolean
  | EmptyFunctionResult;
```

Defined in: common/public-dependent.ts:98

A union type comprised of the types that can be
returned as the result of a _**synchronous** filtering function_.

For any function with this type as the return type,
the function may return `true`, `undefined`, or nothing
at all to *accept* the item being filtered. Returning
`false` will *reject* the item and cause it to be filtered
out of the collection.

The asynchronous counterpart of this type whose union with
this type forms [FilterResult](../../../type-aliases/FilterResult.md) is [AsyncResult](AsyncResult.md).

## See

[AsyncResult](AsyncResult.md)
