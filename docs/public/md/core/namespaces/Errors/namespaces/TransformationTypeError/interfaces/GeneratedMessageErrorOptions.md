[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Errors](../../../README.md) / [TransformationTypeError](../README.md) / GeneratedMessageErrorOptions

# Interface: GeneratedMessageErrorOptions

Defined in: common/public-dependent.ts:1240

Options that can be passed to the `options`-only overload
of the [TransformationError](../../../classes/TransformationError.md) class constructor.

For the options that can be passed to any `options`-only
overload of the [TransformationError](../../../classes/TransformationError.md) class constructor,
see [BasicErrorOptions](BasicErrorOptions.md).

## See

 - [ErrorDetails](ErrorDetails.md)
 - [BasicErrorOptions](BasicErrorOptions.md)

## Extends

- [`BasicErrorOptions`](BasicErrorOptions.md)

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

[`BasicErrorOptions`](BasicErrorOptions.md).[`expectedType`](BasicErrorOptions.md#expectedtype)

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

[`BasicErrorOptions`](BasicErrorOptions.md).[`actualType`](BasicErrorOptions.md#actualtype)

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

[`BasicErrorOptions`](BasicErrorOptions.md).[`actualValue`](BasicErrorOptions.md#actualvalue)

***

### dataDescription?

```ts
optional dataDescription: string;
```

Defined in: common/public-dependent.ts:1260

A description of the data that caused the error
to be used when generating the error message.

Appears in the error message in the format:
`Expected ${actualType} ${dataDescription} but received ${expectedType}`.

#### Example

The following description:
```ts
{ dataDescription: "for the 'foobar' option" }
```

...results in the error message:
```txt
Expected string or number for the 'foobar' option but received 'Buffer'.
```

***

### cause?

```ts
optional cause: unknown;
```

Defined in: ../node\_modules/typescript/lib/lib.es2022.error.d.ts:22

#### Inherited from

[`BasicErrorOptions`](BasicErrorOptions.md).[`cause`](BasicErrorOptions.md#cause)
