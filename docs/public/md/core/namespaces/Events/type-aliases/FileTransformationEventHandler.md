[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Events](../README.md) / FileTransformationEventHandler

# Type Alias: FileTransformationEventHandler()\<TransformationT\>

```ts
type FileTransformationEventHandler<TransformationT> = (transformation, file, contents, chunk?) => void;
```

Defined in: common/public-dependent.ts:5851

A handler function that can be used to listen for and
respond to [BEFORE_FILE_TRANSFORMATION](../enumerations/TransformationEvent.md#before_file_transformation)
and [AFTER_FILE_TRANSFORMATION](../enumerations/TransformationEvent.md#after_file_transformation) events.

## Type Parameters

### TransformationT

`TransformationT` *extends* [`TransformationName`](../../Types/type-aliases/TransformationName.md) = [`TransformationName`](../../Types/type-aliases/TransformationName.md)

The type of the `transformation` argument.

## Parameters

### transformation

`TransformationT`

The [name](../../Types/type-aliases/TransformationName.md) of the transformation
                             currently being performed.

### file

[`Vinyl`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the file
                             in the Gulp stream currently being transformed.

### contents

[`Contents`](../../Types/type-aliases/Contents.md)

The [contents](../../Types/type-aliases/Contents.md) of the current `file`
                             being transformed.

### chunk?

[`ChunkDetails`](../../Types/classes/ChunkDetails.md)

[Details](../../Types/classes/ChunkDetails.md) about the current chunk
                             from `file` being processed, if applicable.

## Returns

`void`

## See

 - [TransformationTransformationEventHandler](TransformationTransformationEventHandler.md)
 - [MatchTransformationEventHandler](MatchTransformationEventHandler.md)
