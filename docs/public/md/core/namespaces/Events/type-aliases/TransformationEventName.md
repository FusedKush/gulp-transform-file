[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Events](../README.md) / TransformationEventName

# Type Alias: TransformationEventName

```ts
type TransformationEventName = 
  | TransformationEvent
  | `${TransformationEvent}`;
```

Defined in: common/public-dependent.ts:5787

A union of the different [Transformation Events](../enumerations/TransformationEvent.md)
that can occur, along with their `string` names.

In other words, `TransformationEventName` accepts both the
[TransformationEvent](../enumerations/TransformationEvent.md) enumeration constants,
as well as the `string` values they correspond to.

## See

[TransformationEvent](../enumerations/TransformationEvent.md)
