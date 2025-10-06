[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Errors](../../../README.md) / [TransformationTypeError](../README.md) / ErrorDetails

# Interface: ErrorDetails

Defined in: common/public-dependent.ts:1175

Details about the [TransformationTypeError](../../../classes/TransformationTypeError.md).

This interface defines the shared properties exposed by
[TransformationTypeError](../../../classes/TransformationTypeError.md) objects and accepted
via the `options` parameter of the class constructor.

For the actual options accepted by the class constructor,
see [BasicErrorOptions](BasicErrorOptions.md) and [GeneratedMessageErrorOptions](GeneratedMessageErrorOptions.md).

## See

 - [BasicErrorOptions](BasicErrorOptions.md)
 - [GeneratedMessageErrorOptions](GeneratedMessageErrorOptions.md)

## Extended by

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

 - [actualType](#actualtype)
 - [actualValue](#actualvalue)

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

 - [expectedType](#expectedtype)
 - [actualValue](#actualvalue)

***

### actualValue?

```ts
optional actualValue: any;
```

Defined in: common/public-dependent.ts:1207

The erroneous value that was provided.

#### See

 - [expectedType](#expectedtype)
 - [actualType](#actualtype)
