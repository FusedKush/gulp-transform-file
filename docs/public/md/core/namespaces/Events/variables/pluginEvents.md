[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Events](../README.md) / pluginEvents

# Variable: pluginEvents

```ts
const pluginEvents: TransformationEventEmitter<
  | "prepend"
  | "append"
  | "wrapContents"
  | "insertBefore"
  | "insertAfter"
  | "wrapSelection"
  | "replace"
| "transform">;
```

Defined in: common/public-dependent.ts:6097

The [TransformationEventEmitter](../classes/TransformationEventEmitter.md) responsible for
emitting events for the entire plugin.

> [!IMPORTANT]
> In general, you should not have to emit events
> on this object directly, as any call to the 
> [`emit()`](../classes/TransformationEventEmitter.md#emit) method on
> any other `TrasformationEventEmitter` will automatically emit
> the event on this object as well.
