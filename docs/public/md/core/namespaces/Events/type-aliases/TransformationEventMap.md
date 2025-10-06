[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Events](../README.md) / TransformationEventMap

# Type Alias: TransformationEventMap\<TransformationT\>

```ts
type TransformationEventMap<TransformationT> = { [E in TransformationEventName]: E extends TRANSFORMATION_START | TRANSFORMATION_END | `${TRANSFORMATION_START | TRANSFORMATION_END}` ? Parameters<TransformationTransformationEventHandler<TransformationT>> : E extends BEFORE_FILE_TRANSFORMATION | AFTER_FILE_TRANSFORMATION | `${BEFORE_FILE_TRANSFORMATION | AFTER_FILE_TRANSFORMATION}` ? Parameters<FileTransformationEventHandler<TransformationT>> : E extends BEFORE_MATCH_TRANSFORMATION | AFTER_MATCH_TRANSFORMATION | `${BEFORE_MATCH_TRANSFORMATION | AFTER_MATCH_TRANSFORMATION}` ? Parameters<MatchTransformationEventHandler<TransformationT>> : never };
```

Defined in: common/public-dependent.ts:5953

An Event Map of [Transformation Events](../enumerations/TransformationEvent.md)
to an array containing the arguments of the
corresponding event handler function.

## Type Parameters

### TransformationT

`TransformationT` *extends* [`TransformationName`](../../Types/type-aliases/TransformationName.md) = [`TransformationName`](../../Types/type-aliases/TransformationName.md)

## See

 - [TransformationEvent](../enumerations/TransformationEvent.md)
 - [TransformationEventName](TransformationEventName.md)
 - [TransformationTransformationEventHandler](TransformationTransformationEventHandler.md)
 - [FileTransformationEventHandler](FileTransformationEventHandler.md)
 - [MatchTransformationEventHandler](MatchTransformationEventHandler.md)
