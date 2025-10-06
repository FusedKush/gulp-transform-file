[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [validateOptions](../README.md) / ValidationOptions

# Interface: ValidationOptions

Defined in: common/common-dependent.ts:1860

## Properties

### transformation?

```ts
optional transformation: 
  | "prepend"
  | "append"
  | "wrapContents"
  | "insertBefore"
  | "insertAfter"
  | "wrapSelection"
  | "replace"
  | "transform";
```

Defined in: common/common-dependent.ts:1862

***

### expectedContentType?

```ts
optional expectedContentType: ContentType;
```

Defined in: common/common-dependent.ts:1864

***

### optionsToCheck?

```ts
optional optionsToCheck: keyof AllTransformationOptions[];
```

Defined in: common/common-dependent.ts:1866

***

### throwCause?

```ts
optional throwCause: boolean;
```

Defined in: common/common-dependent.ts:1868
