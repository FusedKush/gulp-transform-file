[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / InjectedContents

# Type Alias: InjectedContents\<ContentsT\>

```ts
type InjectedContents<ContentsT> = 
  | ContentsT
| InjectedContentsHandler<ContentsT>;
```

Defined in: common/public-dependent.ts:2944

The data being injected into one or more files passing through
a Gulp stream or a [handler function](InjectedContentsHandler.md)
responsible for returning the data to be injected into the files.

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](Contents.md) = [`Contents`](Contents.md)

The [Contents](Contents.md) type being used to represent the contents
                     of the current `file` from the Gulp stream being transformed.

## See

 - [InsertedContents](InsertedContents.md)
 - [ReplacedContents](ReplacedContents.md)
