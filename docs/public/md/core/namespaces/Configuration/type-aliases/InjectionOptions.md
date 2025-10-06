[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Configuration](../README.md) / InjectionOptions

# Type Alias: InjectionOptions\<ContentTypeT, ContentsT\>

```ts
type InjectionOptions<ContentTypeT, ContentsT> = BaseOptions<BaseOptions & object>;
```

Defined in: common/public-dependent.ts:5390

Options that can be applied to transformations
that *inject* data into the contents of one or more
files passing through the Gulp stream.

These options can be applied to the following transformations:
- [`prepend()`](../../../interfaces/prepend.md)
- [`append()`](../../../interfaces/append.md)
- [`wrapContents()`](../../../interfaces/wrapContents.md)

See [InsertionOptions](InsertionOptions.md), [ReplacementOptions](ReplacementOptions.md),
and [TransformerOptions](TransformerOptions.md) for the options that can
be passed to the other transformation functions.

## Type Parameters

### ContentTypeT

`ContentTypeT` *extends* 
  \| [`OptionValue`](../../Types/namespaces/ContentType/type-aliases/OptionValue.md)
  \| `undefined` = `undefined`

The type of the InjectionOptions.contentType \`contentType\`
                         property.

                         The available options are determined by the value of this type parameter.

### ContentsT

`ContentsT` *extends* [`BaseContents`](../../Types/namespaces/Contents/type-aliases/BaseContents.md)\<[`Contents`](../../Types/type-aliases/Contents.md)\<`ContentTypeT`\>\> = [`BaseContents`](../../Types/namespaces/Contents/type-aliases/BaseContents.md)\<[`Contents`](../../Types/type-aliases/Contents.md)\<`ContentTypeT`\>\>

## See

 - [InsertionOptions](InsertionOptions.md)
 - [ReplacementOptions](ReplacementOptions.md)
 - [TransformerOptions](TransformerOptions.md)
