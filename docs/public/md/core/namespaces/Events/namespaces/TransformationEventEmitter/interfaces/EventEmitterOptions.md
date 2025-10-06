[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Events](../../../README.md) / [TransformationEventEmitter](../README.md) / EventEmitterOptions

# Interface: EventEmitterOptions

Defined in: common/public-dependent.ts:6070

Options that can be set during the construction of
[TransformationEventEmitter](../../../classes/TransformationEventEmitter.md) objects to customize their behavior.

This interface is effectively a copy of the non-exported `EventEmitterOptions`
from the [`node:events`](https://nodejs.org/api/events.html) module.

## Properties

### captureRejections?

```ts
optional captureRejections: boolean;
```

Defined in: common/public-dependent.ts:6078

Enables automatic capturing of promise rejection.

See the [Node Documentation](https://nodejs.org/api/events.html#capture-rejections-of-promises)
for more information.
