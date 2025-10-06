[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Events](../README.md) / TransformationEvent

# Enumeration: TransformationEvent

Defined in: common/public-dependent.ts:5624

An enumeration defining the [names](../type-aliases/TransformationEventName.md)
of all of the *Transformation Events* that can be emitted
by transformation functions.

In general, Transformation Events will always be emitted
in the following order:

1. [TRANSFORMATION\_START](#transformation_start)
2. [BEFORE_FILE_TRANSFORMATION](#before_file_transformation)
3. [BEFORE_MATCH_TRANSFORMATION](#before_match_transformation)
4. [AFTER_MATCH_TRANSFORMATION](#after_match_transformation)
5. [AFTER_FILE_TRANSFORMATION](#after_file_transformation)
6. [TRANSFORMATION\_END](#transformation_end)

> [!IMPORTANT]
> Only the [TRANSFORMATION\_START](#transformation_start) event is guaranteed to be emitted
> for a given transformation function. All other events may or may
> not be emitted depending on the specified options and files passing
> through the Gulp stream.

## See

[TransformationEventName](../type-aliases/TransformationEventName.md)

## Sort Strategy

source-order

## Events

### TRANSFORMATION\_START

```ts
TRANSFORMATION_START: "transformationStart";
```

Defined in: common/public-dependent.ts:5637

An event emitted before a transformation function first
begins operating on a Gulp stream.

The [event handler](../type-aliases/TransformationTransformationEventHandler.md)
is passed the [name](../../Types/type-aliases/TransformationName.md)
of the transformation function that is starting.

#### See

[TRANSFORMATION\_END](#transformation_end)

***

### BEFORE\_FILE\_TRANSFORMATION

```ts
BEFORE_FILE_TRANSFORMATION: "beforeFileTransformation";
```

Defined in: common/public-dependent.ts:5662

An event emitted before a transformation function first
begins operating on a file from a Gulp stream.

The [event handler](../type-aliases/FileTransformationEventHandler.md) is passed several arguments, including:

- The [name](../../Types/type-aliases/TransformationName.md) of the transformation function.

- The file being transformed.

- The contents of the file or chunk being transformed, formatted according
  to the specified options.

- Details about the current [chunk](../../Types/classes/ChunkDetails.md) being transformed, if applicable.

> [!IMPORTANT]
> This event is emitted *after* any [`fileFilter`](../../Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
> has been run and only if the filter function specifies that the file can be transformed.

#### See

 - [AFTER_FILE_TRANSFORMATION](#after_file_transformation)
 - [BEFORE_MATCH_TRANSFORMATION](#before_match_transformation)

***

### BEFORE\_MATCH\_TRANSFORMATION

```ts
BEFORE_MATCH_TRANSFORMATION: "beforeMatchTransformation";
```

Defined in: common/public-dependent.ts:5694

An event emitted before a transformation function first
begins operating on a matching sequence of characters
or bytes in the contents of a file from a Gulp stream.

The [event handler](../type-aliases/MatchTransformationEventHandler.md) is passed several arguments, including:

- The [name](../../Types/type-aliases/TransformationName.md) of the transformation function.

- [Details](../../Types/type-aliases/MatchDetails.md) about the matching sequence of
  characters or bytes being transformed.

- The [match target](../../Types/type-aliases/MatchTarget.md) that matched the sequence
  of characters or bytes being transformed.

- The file containing the matching data being transformed.

- The contents of the file or chunk being transformed, formatted according
  to the specified options.

- Details about the current [chunk](../../Types/classes/ChunkDetails.md) being transformed, if applicable.

> [!IMPORTANT]
> This event is emitted *after* any [`matchFilter`](../../Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#matchfilter)
> has been run and only if the filter function specifies that the match can be transformed.

#### See

 - [AFTER_MATCH_TRANSFORMATION](#after_match_transformation)
 - [BEFORE_FILE_TRANSFORMATION](#before_file_transformation)

***

### AFTER\_MATCH\_TRANSFORMATION

```ts
AFTER_MATCH_TRANSFORMATION: "afterMatchTransformation";
```

Defined in: common/public-dependent.ts:5727

An event emitted after a transformation function
finishes operating on a matching sequence of characters
or bytes in the contents of a file from a Gulp stream.

The [event handler](../type-aliases/MatchTransformationEventHandler.md) is passed several arguments, including:

- The [name](../../Types/type-aliases/TransformationName.md) of the transformation function.

- [Details](../../Types/type-aliases/MatchDetails.md) about the matching sequence of
  characters or bytes that was transformed.

- The [match target](../../Types/type-aliases/MatchTarget.md) that matched the sequence
  of characters or bytes that was transformed.

- The file containing the transformed matching data.

- The contents of the file or chunk that was transformed,
  formatted according to the specified options.

- Details about the transformed [chunk](../../Types/classes/ChunkDetails.md), if applicable.

> [!IMPORTANT]
> If a [`matchFilter`](../../Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#matchfilter)
> has been specified that filters out a matching sequence of characters
> or bytes, this event will **not** be emitted for that match.

#### See

 - [BEFORE_MATCH_TRANSFORMATION](#before_match_transformation)
 - [AFTER_FILE_TRANSFORMATION](#after_file_transformation)

***

### AFTER\_FILE\_TRANSFORMATION

```ts
AFTER_FILE_TRANSFORMATION: "afterFileTransformation";
```

Defined in: common/public-dependent.ts:5754

An event emitted after a transformation function
finishes operating on a file from a Gulp stream.

The [event handler](../type-aliases/FileTransformationEventHandler.md) is passed several arguments, including:

- The [name](../../Types/type-aliases/TransformationName.md) of the transformation function.

- The file that was transformed.

- The transformed contents of the file, formatted according
  to the specified options.

- Details about the current [chunk](../../Types/classes/ChunkDetails.md) that
  was transformed, if applicable.

> [!IMPORTANT]
> If a [`fileFilter`](../../Configuration/namespaces/BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
> has been specified that filters out a file, this event
> will **not** be emitted for that file.

#### See

 - [BEFORE_FILE_TRANSFORMATION](#before_file_transformation)
 - [AFTER_MATCH_TRANSFORMATION](#after_match_transformation)

***

### TRANSFORMATION\_END

```ts
TRANSFORMATION_END: "transformationEnd";
```

Defined in: common/public-dependent.ts:5772

An event emitted after a transformation function
finishes operating on a Gulp stream.

The [event handler](../type-aliases/TransformationTransformationEventHandler.md)
is passed the [name](../../Types/type-aliases/TransformationName.md)
of the transformation function that has finished.

> [!IMPORTANT] This event is only emitted if the transformation function
> was *successful*.
>
> If an error is thrown, this event will **not** be emitted for the transformation.

#### See

[TRANSFORMATION\_START](#transformation_start)
