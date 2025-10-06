[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [FilterResult](../README.md) / AsyncResult

# Type Alias: AsyncResult

```ts
type AsyncResult = Promise<SyncResult>;
```

Defined in: common/public-dependent.ts:119

A union type comprised of the types that can be
returned as the result of an _**asynchronous** filtering function_.

For any function with this type as the return type,
the function may return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) that resolves
to `true`, `undefined`, or nothing at all to *accept*
the item being filtered. Returning a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) that
resolves to `false` will *reject* the item and cause it
to be filtered out of the collection.

All such filter functions with any of the specified
return types will automatically be `await`ed when called.

The synchronous counterpart of this type whose union with
this type forms [FilterResult](../../../type-aliases/FilterResult.md) is [SyncResult](SyncResult.md).

## See

[SyncResult](SyncResult.md)
