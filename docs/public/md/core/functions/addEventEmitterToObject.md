[**gulp-transform-file v0.0.1**](../../README.md)

***

[gulp-transform-file](../../modules.md) / [core](../README.md) / addEventEmitterToObject

# Function: addEventEmitterToObject()

```ts
function addEventEmitterToObject<ObjectT, EmitterT, PatchedObjectT>(obj, emitter): PatchedObjectT;
```

Defined in: core/index.ts:188

## Type Parameters

### ObjectT

`ObjectT` *extends* `object`

### EmitterT

`EmitterT` *extends* [`TransformationEventEmitter`](../namespaces/Events/classes/TransformationEventEmitter.md)\<
  \| `"prepend"`
  \| `"append"`
  \| `"wrapContents"`
  \| `"insertBefore"`
  \| `"insertAfter"`
  \| `"wrapSelection"`
  \| `"replace"`
  \| `"transform"`\>

### PatchedObjectT

`PatchedObjectT` *extends* `object` = `ObjectT` & `EmitterT`

## Parameters

### obj

`ObjectT`

### emitter

`EmitterT` = `...`

## Returns

`PatchedObjectT`
