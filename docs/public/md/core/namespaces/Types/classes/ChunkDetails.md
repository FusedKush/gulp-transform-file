[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / ChunkDetails

# Class: ChunkDetails

Defined in: common/public-standalone.ts:644

Contains details about a single chunk containing
some or all of the contents of a file passing
through the Gulp Stream.

## Constructors

### Constructor

```ts
new ChunkDetails(
   size, 
   offset, 
   chunkNum, 
   totalChunks, 
   chunksRemaining): ChunkDetails;
```

Defined in: common/public-standalone.ts:830

Construct a new `ChunkDetails` object
with the specified properties.

#### Parameters

##### size

`number`

The size of the chunk in **bytes**.

##### offset

`number`

The offset of the chunk relative to
                         its position in the contents of the file
                         in **bytes**.

##### chunkNum

`number`

The number of the chunk within the contents
                         of the associated file starting at
                         [`FIRST\_CHUNK\_NUM`](#first_chunk_num).

##### totalChunks

`number`

The *estimated* total number of chunks comprising
                         the contents of the associated file.

##### chunksRemaining

`number`

The *estimated* number of chunks remaining
                         within the contents of the associated file.

#### Returns

`ChunkDetails`

### Constructor

```ts
new ChunkDetails(objToClone): ChunkDetails;
```

Defined in: common/public-standalone.ts:844

Construct a clone of the designated `ChunkDetails` object.

#### Parameters

##### objToClone

`ChunkDetails`

The `ChunkDetails` object being cloned.

#### Returns

`ChunkDetails`

## Class Configuration

Class constants used to configure the `ChunkDetails` class.

### FIRST\_CHUNK\_NUM

```ts
readonly static FIRST_CHUNK_NUM: 1;
```

Defined in: common/public-standalone.ts:657

The number used for the first chunk of a file.

This value indicates whether the chunks are numbered
using 0-based numbering (0, 1, 2, ...)
or 1-based numbering (1, 2, 3, ...).

## Chunk Dimensions

Details about the size of the chunks making up
the contents of a given file.

### size

```ts
readonly size: number;
```

Defined in: common/public-standalone.ts:672

The size of the chunk in **bytes**.

This value corresponds with the size
of the [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) or `string` containing
the contents of the chunk.

#### See

[offset](#offset)

***

### totalChunks

```ts
readonly totalChunks: number;
```

Defined in: common/public-standalone.ts:702

The *estimated* total number of chunks comprising
the contents of the associated file.

> [!WARNING]
> Because the size of chunks can vary greatly
> based on the specified options and the very
> nature of the streams themselves, **this value
> is generally only a _best guess_ of how many chunks
> it will take to represent the complete contents
> of the associated file.**
> 
> The two exceptions to this rule are:
> 1.   When the chunk is the [*last* chunk](#islastchunk)
>      within a file, in which case, this value will be
>      an accurate count of the number of chunks it took
>      to represent the complete contents of the associated file.
> 
> 2.   When the chunk is the [*only* chunk](#isonlychunk)
>      within a file, in which case, this value will always be
>      equal to `1`.

#### See

 - [chunkNum](#chunknum)
 - [chunksRemaining](#chunksremaining)
 - [isLastChunk](#islastchunk)
 - [isOnlyChunk](#isonlychunk)

***

### chunksRemaining

```ts
readonly chunksRemaining: number;
```

Defined in: common/public-standalone.ts:727

The *estimated* number of chunks remaining
within the contents of the associated file.

> [!WARNING]
> Because the size of chunks can vary greatly
> based on the specified options and the very
> nature of the streams themselves, **this value
> is generally only a *best guess* of how many more chunks
> it will take to represent the complete contents
> of the associated file.**
> 
> The exception to this rule is when the chunk is the
> [*last*](#islastchunk) or [*only* chunk](#isonlychunk)
> within a file, in which case, this value will always
> be equal to `0`.

#### See

 - [chunkNum](#chunknum)
 - [totalChunks](#totalchunks)
 - [isLastChunk](#islastchunk)
 - [isOnlyChunk](#isonlychunk)

## Chunk Position

Details about the position of a given chunk within
the contents of the file it belongs to.

### offset

```ts
readonly offset: number;
```

Defined in: common/public-standalone.ts:741

The offset of the chunk relative to
its position in the contents of the file in **bytes**.

E.g., `0` indicates that the chunk is located at
the very beginning of the file, while `1024` indicates
that the first byte in the chunk is located after
`1023` bytes in the contents of the file.

#### See

[size](#size)

***

### chunkNum

```ts
readonly chunkNum: number;
```

Defined in: common/public-standalone.ts:763

The number of the chunk within the contents
of the associated file.

This value starts at [`FIRST\_CHUNK\_NUM`](#first_chunk_num)
and is incremented by one for each successive chunk within a file.

When the chunk is the [*first* chunk](#isfirstchunk) within a file,
this value will be equal to [`FIRST\_CHUNK\_NUM`](#first_chunk_num).

When the chunk is the [*last* chunk](#islastchunk) within a file,
This value will be equal to [totalChunks](#totalchunks).

#### See

 - [`FIRST\_CHUNK\_NUM`](#first_chunk_num)
 - [totalChunks](#totalchunks)
 - [chunksRemaining](#chunksremaining)
 - [isFirstChunk](#isfirstchunk)
 - [isLastChunk](#islastchunk)

## Chunk Attributes

`boolean` attributes about a given chunk relative to the
rest of the contents of the file it belongs to.

### isFirstChunk

```ts
readonly isFirstChunk: boolean;
```

Defined in: common/public-standalone.ts:777

Indicates if the chunk is the *first* chunk
within the contents of the associated file.

#### See

 - [isLastChunk](#islastchunk)
 - [isOnlyChunk](#isonlychunk)
 - [chunkNum](#chunknum)
 - [totalChunks](#totalchunks)
 - [chunksRemaining](#chunksremaining)

***

### isLastChunk

```ts
readonly isLastChunk: boolean;
```

Defined in: common/public-standalone.ts:790

Indicates if the chunk is the *last* chunk
within the contents of the associated file.

#### See

 - [isFirstChunk](#isfirstchunk)
 - [isOnlyChunk](#isonlychunk)
 - [chunkNum](#chunknum)
 - [totalChunks](#totalchunks)
 - [chunksRemaining](#chunksremaining)

***

### isOnlyChunk

```ts
readonly isOnlyChunk: boolean;
```

Defined in: common/public-standalone.ts:803

Indicates if the chunk is the *only* chunk
within the contents of the associated file.

#### See

 - [isFirstChunk](#isfirstchunk)
 - [isLastChunk](#islastchunk)
 - [chunkNum](#chunknum)
 - [totalChunks](#totalchunks)
 - [chunksRemaining](#chunksremaining)
