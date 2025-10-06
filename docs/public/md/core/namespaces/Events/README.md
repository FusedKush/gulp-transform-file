[**gulp-transform-file v0.0.1**](../../../README.md)

***

[gulp-transform-file](../../../modules.md) / [core](../../README.md) / Events

# Events

The core interfaces and types used to listen for
[events](enumerations/TransformationEvent.md) emitted by transformation functions.

To listen for events, event listeners are attached to the 
transformation function you want to listen to:
```ts
import gulp from "gulp";
import { pipeline } from "node:stream/promises";
import { replace, Events } from "gulp-transform-file";

export default () => pipeline(
    gulp.src("src/*"),
    replace.on(
         Events.TransformationEvent.TRANSFORMATION_START,
        (transformation) => console.log(`Transformation '${transformation}' starting!`)
    )("foo", "bar"),
    gulp.dest("dist")
);
```

To listen for events emitted by *any* transformation function,
the event listeners are attached to the [pluginEvents](variables/pluginEvents.md) 
variable exported by the `Events` namespace:
```ts
import { Events } from "gulp-transform-file";

// Listen for events emitted by *any* transformation
Events.pluginEvents
    .on(
       'beforeFileTransformation',
       (transformation, file, contents, chunk) => console.log(`Transforming File '${file.basename}'`)
   ).on(
       'afterFileTransformation',
       (transformation, file, contents, chunk) => console.log(`Finished Transforming File '${file.basename}'`)
   );
```

## Transformation Events

- [TransformationEvent](enumerations/TransformationEvent.md)
- [TransformationEventName](type-aliases/TransformationEventName.md)

## Transformation Event Handlers

- [TransformationTransformationEventHandler](type-aliases/TransformationTransformationEventHandler.md)
- [FileTransformationEventHandler](type-aliases/FileTransformationEventHandler.md)
- [MatchTransformationEventHandler](type-aliases/MatchTransformationEventHandler.md)
- [TransformationEventMap](type-aliases/TransformationEventMap.md)

## Transformation Event Emitters

- [TransformationEventEmitter](classes/TransformationEventEmitter.md)
- [TransformationEventEmitter](namespaces/TransformationEventEmitter/README.md)
- [pluginEvents](variables/pluginEvents.md)
