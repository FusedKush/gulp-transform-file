[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Events](../README.md) / TransformationTransformationEventHandler

# Type Alias: TransformationTransformationEventHandler()\<TransformationT\>

```ts
type TransformationTransformationEventHandler<TransformationT> = (transformation) => void;
```

Defined in: common/public-dependent.ts:5819

A handler function that can be used to listen for and
respond to [TRANSFORMATION\_START](../enumerations/TransformationEvent.md#transformation_start)
and [TRANSFORMATION\_END](../enumerations/TransformationEvent.md#transformation_end) events.

## Type Parameters

### TransformationT

`TransformationT` *extends* [`TransformationName`](../../Types/type-aliases/TransformationName.md) = [`TransformationName`](../../Types/type-aliases/TransformationName.md)

The type of the `transformation` argument.

## Parameters

### transformation

`TransformationT`

The [name](../../Types/type-aliases/TransformationName.md) of the transformation
                             that is starting or ending.

## Returns

`void`

## See

 - [FileTransformationEventHandler](FileTransformationEventHandler.md)
 - [MatchTransformationEventHandler](MatchTransformationEventHandler.md)
