[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Events](../README.md) / MatchTransformationEventHandler

# Type Alias: MatchTransformationEventHandler()\<TransformationT, ContentsT\>

```ts
type MatchTransformationEventHandler<TransformationT, ContentsT> = (transformation, match, target, file, contents, chunk?) => void;
```

Defined in: common/public-dependent.ts:5904

A handler function that can be used to listen for and
respond to [BEFORE_MATCH_TRANSFORMATION](../enumerations/TransformationEvent.md#before_match_transformation)
and [AFTER_MATCH_TRANSFORMATION](../enumerations/TransformationEvent.md#after_match_transformation) events.

## Type Parameters

### TransformationT

`TransformationT` *extends* [`TransformationName`](../../Types/type-aliases/TransformationName.md) = [`TransformationName`](../../Types/type-aliases/TransformationName.md)

The type of the `transformation` argument.

### ContentsT

`ContentsT` *extends* [`Contents`](../../Types/type-aliases/Contents.md) = [`Contents`](../../Types/type-aliases/Contents.md)

## Parameters

### transformation

`TransformationT`

The [name](../../Types/type-aliases/TransformationName.md) of the transformation
                             currently being performed.

### match

[`MatchDetails`](../../Types/type-aliases/MatchDetails.md)\<`ContentsT`\>

[Details](../../Types/type-aliases/MatchDetails.md) about the matching sequence
                             of characters or bytes from the current `file` being transformed.

### target

[`MatchTarget`](../../Types/type-aliases/MatchTarget.md)\<`ContentsT`\>

The [match target](../../Types/type-aliases/MatchTarget.md) that matched the sequence
                             of characters or bytes in the current `file`.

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
 - [FileTransformationEventHandler](FileTransformationEventHandler.md)
