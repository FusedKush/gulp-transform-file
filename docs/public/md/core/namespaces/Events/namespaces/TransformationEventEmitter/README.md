[**gulp-transform-file v0.0.1**](../../../../../README.md)

***

[gulp-transform-file](../../../../../modules.md) / [core](../../../../README.md) / [Events](../../README.md) / TransformationEventEmitter

# TransformationEventEmitter

A *[Transformation Event](../../enumerations/TransformationEvent.md) Emitter* capable
of [emitting events](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/5e16e2c79558b7a3e0624bac842666bf2528198e/types/node/events.d.ts#L102) at various stages of
the process of performing a transformation on the contents 
of a file passing through a Gulp stream.

As with the base [EventEmitter](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/5e16e2c79558b7a3e0624bac842666bf2528198e/types/node/events.d.ts#L102), the `TransformationEventEmitter`
can be used as both an interface and as class.

> [!IMPORTANT]
> When using the `TransformationEventEmitter` *class*,
> all events emitted using the emit \`emit()\` method 
> will *also* be emitted on the [Plugin Event Emitter](../../variables/pluginEvents.md).

## Interfaces

- [EventEmitterOptions](interfaces/EventEmitterOptions.md)
