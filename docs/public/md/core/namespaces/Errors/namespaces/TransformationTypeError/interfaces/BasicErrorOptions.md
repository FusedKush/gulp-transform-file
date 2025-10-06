[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Errors](../../../README.md) / [TransformationTypeError](../README.md) / BasicErrorOptions

# Interface: BasicErrorOptions

Defined in: common/public-dependent.ts:1227

Basic options that can be passed to any
overload of the [TransformationError](../../../classes/TransformationError.md)
class constructor.

For the options that can only be passed to the
`options`-only overload of the [TransformationError](../../../classes/TransformationError.md)
class constructor, see [GeneratedMessageErrorOptions](GeneratedMessageErrorOptions.md).

For the interface defining the shared properties exposed by
[TransformationError](../../../classes/TransformationError.md) objects and accepted via the `options`
parameter of the class constructor, see [ErrorDetails](ErrorDetails.md).

## See

 - [ErrorDetails](ErrorDetails.md)
 - [GeneratedMessageErrorOptions](GeneratedMessageErrorOptions.md)

## Extends

- `ErrorOptions`.[`ErrorDetails`](ErrorDetails.md)

## Extended by

- [`GeneratedMessageErrorOptions`](GeneratedMessageErrorOptions.md)

## Properties

### expectedType?

```ts
optional expectedType: 
  | DataType
  | DataType[];
```

Defined in: common/public-dependent.ts:1187

The [type](../../../../Types/type-aliases/DataType.md) or types that were expected.

Can be one of the
[`string` values returned by the `typeof` operator](../../../../Types/namespaces/DataType/type-aliases/TypeofOperatorResult.md),
`null`, or the [name of a class surrounded with *single quotes* (`'`)](../../../../Types/namespaces/DataType/type-aliases/ClassType.md).

#### See

 - [actualType](ErrorDetails.md#actualtype)
 - [actualValue](ErrorDetails.md#actualvalue)

#### Inherited from

[`ErrorDetails`](ErrorDetails.md).[`expectedType`](ErrorDetails.md#expectedtype)

***

### actualType?

```ts
optional actualType: DataType;
```

Defined in: common/public-dependent.ts:1199

The erroneous [type](../../../../Types/type-aliases/DataType.md) that was provided.

Can be one of the
[`string` values returned by the `typeof` operator](../../../../Types/namespaces/DataType/type-aliases/TypeofOperatorResult.md),
`null`, or the [name of a class surrounded with *single quotes* (`'`)](../../../../Types/namespaces/DataType/type-aliases/ClassType.md).

#### See

 - [expectedType](ErrorDetails.md#expectedtype)
 - [actualValue](ErrorDetails.md#actualvalue)

#### Inherited from

[`ErrorDetails`](ErrorDetails.md).[`actualType`](ErrorDetails.md#actualtype)

***

### actualValue?

```ts
optional actualValue: any;
```

Defined in: common/public-dependent.ts:1207

The erroneous value that was provided.

#### See

 - [expectedType](ErrorDetails.md#expectedtype)
 - [actualType](ErrorDetails.md#actualtype)

#### Inherited from

[`ErrorDetails`](ErrorDetails.md).[`actualValue`](ErrorDetails.md#actualvalue)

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
