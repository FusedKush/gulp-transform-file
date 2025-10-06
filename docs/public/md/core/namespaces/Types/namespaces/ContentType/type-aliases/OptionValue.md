[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [ContentType](../README.md) / OptionValue

# Type Alias: OptionValue

```ts
type OptionValue = ContentType | "auto";
```

Defined in: common/public-standalone.ts:137

A union type comprised of string values used to indicate
whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent
the contents of the files passing through the Gulp stream.
