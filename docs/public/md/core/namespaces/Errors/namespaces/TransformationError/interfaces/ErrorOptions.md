[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Errors](../../../README.md) / [TransformationError](../README.md) / ErrorOptions

# Interface: ErrorOptions\<ApiT\>

Defined in: common/public-dependent.ts:786

Options that can be passed to the
[TransformationError](../../../classes/TransformationError.md) class constructor.

For the interface defining the shared properties exposed by
[TransformationError](../../../classes/TransformationError.md) objects and accepted
via the `options` parameter of the class constructor,
see [ErrorDetails](../type-aliases/ErrorDetails.md).

## See

[ErrorDetails](../type-aliases/ErrorDetails.md)

## Extends

- `ErrorOptions`.[`ErrorDetails`](../type-aliases/ErrorDetails.md)\<
  \| `any`[]
  \| [`IArguments`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/arguments), `ApiT`\>

## Type Parameters

### ApiT

`ApiT` *extends* [`TransformationApi`](../../../../Types/enumerations/TransformationApi.md) = [`TransformationApi`](../../../../Types/enumerations/TransformationApi.md)

## Properties

### transformation?

```ts
optional transformation: TransformationFunction<TransformationName<ApiT>>;
```

Defined in: common/public-dependent.ts:298

#### Inherited from

```ts
ErrorDetails.transformation
```

***

### transformationApi?

```ts
optional transformationApi: ApiT;
```

Defined in: common/public-dependent.ts:314

The [Transformation API](../../../../Types/enumerations/TransformationApi.md)
that caused the error.

#### See

[transformation](#transformation)

#### Inherited from

```ts
ErrorDetails.transformationApi
```

***

### transformationArgs?

```ts
optional transformationArgs: 
  | IArguments
  | any[];
```

Defined in: common/public-dependent.ts:797

An array containing the arguments that were
originally passed to the designated [transformation](#transformation).

Can be a standard array or the [arguments](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/arguments)
array-like object accessible within the transformation function.

#### Overrides

```ts
ErrorDetails.transformationArgs
```

***

### cause?

```ts
optional cause: unknown;
```

Defined in: ../node\_modules/typescript/lib/lib.es2022.error.d.ts:22

#### Inherited from

```ts
globalThis.ErrorOptions.cause
```
