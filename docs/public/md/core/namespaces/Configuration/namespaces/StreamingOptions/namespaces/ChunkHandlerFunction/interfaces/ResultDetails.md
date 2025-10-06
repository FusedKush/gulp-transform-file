[**gulp-transform-file v0.0.1**](../../../../../../../../README.md)

***

[gulp-transform-file](../../../../../../../../modules.md) / [core](../../../../../../../README.md) / [Configuration](../../../../../README.md) / [StreamingOptions](../../../README.md) / [ChunkHandlerFunction](../README.md) / ResultDetails

# Interface: ResultDetails

Defined in: common/public-dependent.ts:4809

An interface specifying how a chunk to be transformed
should be produced from a raw chunk.

Any of the bytes in the raw chunk that were not specified to be transformed
will be *skipped* and passed along through the rest of the stream,
maintaining the order from the stream with the transformed chunk.

## Properties

### start?

```ts
optional start: number;
```

Defined in: common/public-dependent.ts:4829

The index of the *first byte* (inclusive)
of the chunk to be transformed.

Any of the bytes of the raw chunk up to `start`
will either be *buffered* for future chunks or *skipped*
and passed along through the rest of the stream,
depending on the value of [bufferBeforeStart](#bufferbeforestart).

Defaults to `0`, meaning the transformed chunk will
start at the beginning of the raw chunk received
from the stream.

#### Default

```ts
0
```

#### See

 - [end](#end)
 - [bufferBeforeStart](#bufferbeforestart)

***

### bufferBeforeStart?

```ts
optional bufferBeforeStart: boolean;
```

Defined in: common/public-dependent.ts:4842

Indicates if any bytes up to (but not including) `start`
should be *buffered* for use in future chunks.

When `false`, all of the bytes up to `start` will
be *skipped* and passed along through the rest of the stream.

#### Default

```ts
false
```

#### See

 - [start](#start)
 - [bufferAfterEnd](#bufferafterend)

***

### end?

```ts
optional end: number;
```

Defined in: common/public-dependent.ts:4860

The index of the *last byte* (inclusive)
of the chunk to be transformed.

Any of the bytes of the raw chunk after `end`
will either be *buffered* for future chunks or *skipped*
and passed along through the rest of the stream,
depending on the value of [bufferAfterEnd](#bufferafterend).

Defaults to one less than the length of the chunk, meaning
that the transformed chunk will end at the
end of the raw chunk received from the stream.

#### See

 - [start](#start)
 - [bufferAfterEnd](#bufferafterend)

***

### bufferAfterEnd?

```ts
optional bufferAfterEnd: boolean;
```

Defined in: common/public-dependent.ts:4873

Indicates if any bytes after (and including) `end`
should be *buffered* for use in future chunks.

When `false`, all of the bytes after `end` will
be *skipped* and passed along through the rest of the stream.

#### Default

```ts
false
```

#### See

 - [end](#end)
 - [bufferBeforeStart](#bufferbeforestart)
