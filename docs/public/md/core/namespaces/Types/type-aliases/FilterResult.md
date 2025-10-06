[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / FilterResult

# Type Alias: FilterResult

```ts
type FilterResult = 
  | SyncResult
  | AsyncResult;
```

Defined in: common/public-dependent.ts:78

A union type comprised of the types that can be
returned as the result of a *filtering function*.

For any function with this type as the return type,
the function may return `true`, `undefined`, or nothing
at all to *accept* the item being filtered. Returning
`false` will *reject* the item and cause it to be filtered
out of the collection.

The filter function can also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
asynchronous work, in which case, the filter function will
automatically be `await`ed.

For only the synchronous or asynchronous return types,
see [FilterResult.SyncResult](../namespaces/FilterResult/type-aliases/SyncResult.md) and [FilterResult.AsyncResult](../namespaces/FilterResult/type-aliases/AsyncResult.md).

## See

 - [FilterResult.SyncResult](../namespaces/FilterResult/type-aliases/SyncResult.md)
 - [FilterResult.AsyncResult](../namespaces/FilterResult/type-aliases/AsyncResult.md)
