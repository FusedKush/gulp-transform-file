[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [StreamingOptions](../README.md) / ChunkBehavior

# Enumeration: ChunkBehavior

Defined in: common/public-dependent.ts:4563

An enumeration type defining the different options
for producing the chunks of data when working 
with SrcOptions.buffer file streams.

## Enumeration Members

### DEFAULT

```ts
DEFAULT: "default";
```

Defined in: common/public-dependent.ts:4570

The default chunking behavior employed by Node,
which produces chunks of a fixed size
(except for the final chunk).

***

### REQUIRE\_SIZE

```ts
REQUIRE_SIZE: "require-size";
```

Defined in: common/public-dependent.ts:4578

Produces chunks whose size fits within the
[specified range](../interfaces/LengthOptions.md).

#### See

[LengthOptions](../interfaces/LengthOptions.md)

***

### REQUIRE\_CONTENTS

```ts
REQUIRE_CONTENTS: "require-contents";
```

Defined in: common/public-dependent.ts:4586

Produces chunks containing the
[specified contents](../interfaces/ContentOptions.md).

#### See

[ContentOptions](../interfaces/ContentOptions.md)

***

### USE\_HANDLER

```ts
USE_HANDLER: "use-handler";
```

Defined in: common/public-dependent.ts:4594

Produces chunks using the
[specified handler function](../interfaces/HandlerOptions.md#chunkhandler).

[HandlerOptions](../interfaces/HandlerOptions.md)

***

### BUFFER\_CONTENTS

```ts
BUFFER_CONTENTS: "buffer-contents";
```

Defined in: common/public-dependent.ts:4610

Buffer all of the chunks produced by the Gulp stream
into memory, allowing the full file contents to
be processed all at once.

Note that in most cases, it usually makes more
sense to use SrcOptions.buffer \*Buffer Mode\*
rather than use this option.

If needed, the [`maxChunkBufferSize`](../interfaces/BufferingOptions.md#maxchunkbuffersize)
option can be used to limit the total size of the buffered chunks.

[BufferingOptions](../interfaces/BufferingOptions.md)
