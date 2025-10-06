[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [SearchOptions](../README.md) / BasicOptions

# Interface: BasicOptions\<ContentsT, TargetT\>

Defined in: common/public-dependent.ts:4336

Options that can be applied to transformation functions involved
with tranforming one or more matching sequences of characters or
bytes within the contents of files passing through the Gulp stream,
regardless of its BaseOptions.contentType \`contentType\`.

## See

 - [BufferContentOptions](BufferContentOptions.md)
 - [StringContentOptions](StringContentOptions.md)
 - [AutomaticContentTypeOptions](AutomaticContentTypeOptions.md)
 - [AllOptions](AllOptions.md)

## Extends

- [`MethodInterface`](../namespaces/MatchFilterFunction/interfaces/MethodInterface.md)\<`ContentsT`, `TargetT`\>

## Extended by

- [`BufferContentOptions`](BufferContentOptions.md)
- [`StringContentOptions`](StringContentOptions.md)
- [`AutomaticContentTypeOptions`](AutomaticContentTypeOptions.md)
- [`AllOptions`](AllOptions.md)

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../../Types/type-aliases/Contents.md) = [`Contents`](../../../../Types/type-aliases/Contents.md)

The [Contents](../../../../Types/type-aliases/Contents.md) type being used to represent the contents
                         of the current `file` from the Gulp stream being transformed.

### TargetT

`TargetT` *extends* [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)\<`ContentsT`\> = [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)\<`ContentsT`\>

The type of the [MatchTarget](../../../../Types/type-aliases/MatchTarget.md) being used
                         to match segments within the contents of files.

## Methods

### matchFilter()?

```ts
optional matchFilter(
   match, 
   target, 
   file, 
   chunk?): FilterResult;
```

Defined in: common/public-dependent.ts:4277

A [function](../type-aliases/MatchFilterFunction.md) responsible for filtering
out matching segments from the contents of one or more files passing
through the Gulp stream and conditionally applying transformations.

Note that filtering out a match will cause it to be passed
along through the stream *unmodified*, and it does **not**
completely discard the match or cause it to be missing from the output.

#### Parameters

##### match

[`MatchDetails`](../../../../Types/type-aliases/MatchDetails.md)\<`ContentsT`, `TargetT`\>

The [matching segment](../../../../Types/type-aliases/MatchDetails.md) in the
contents of the current `file` from the Gulp Stream
being transformed.

The type of the MatchDetails.match matching segment itself is determined by the
InjectionOptions.contentType \`contentType\` option and (if set to `'auto'`), the
[`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
and [`fileExtensionContentTypes`](../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
options.

##### target

`TargetT`

The [MatchTarget](../../../../Types/type-aliases/MatchTarget.md) that produced the `match`.

##### file

[`File`](https://gulpjs.com/docs/en/api/vinyl)

A [Vinyl](https://gulpjs.com/docs/en/api/vinyl) object representing the
file whose contents the `match` was found in.

##### chunk?

[`ChunkDetails`](../../../../Types/classes/ChunkDetails.md)

Details about the current chunk from the current
`file` from the Gulp Stream being transformed, if applicable.

When the `file` is operating in SrcOptions.buffer \*Buffer Mode\*,
no value will be provided for this argument. However, when the `file` is
operating in SrcOptions.buffer \*Stream Mode\*, this argument will
instead contain a [details object](../../../../Types/classes/ChunkDetails.md) containing information
about the current chunk being transformed.

#### Returns

[`FilterResult`](../../../../Types/type-aliases/FilterResult.md)

The filter function should return `true` to indicate
             that `match` should be transformed or return `false`
             to indicate that it should not.
             
             Returning `undefined` or nothing at all has the same
             effect as returning `true`.
             
             The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
             asynchronous work, in which case, the filter function will
             automatically be `await`ed.

#### Inherited from

[`MethodInterface`](../namespaces/MatchFilterFunction/interfaces/MethodInterface.md).[`matchFilter`](../namespaces/MatchFilterFunction/interfaces/MethodInterface.md#matchfilter)

## Properties

### limit?

```ts
optional limit: Limit;
```

Defined in: common/public-dependent.ts:4365

Restricts the number of matches the given transformation
can make using the specfied [MatchTarget](../../../../Types/type-aliases/MatchTarget.md)
against the contents of a particular file
passing through the Gulp stream.

For example, specifying `2` indicates that *up to* **two**
matches can be made in each eligible file passing through
the Gulp stream.

To indicate that the transformation should have [no limit](../../../../Types/type-aliases/NoLimit.md)
to the number of matches that it can make in each file,
any of the following can be used:
- A negative `number` or `0`.
- `Infinity` or `NaN`
- `false`
- `null`
- `undefined`

Note that unlike most transformation options, omitting this option
and explicitly specifying `undefined` does **not** have the same behavior.

#### Default

```ts
1
```

***

### searchFromEnd?

```ts
optional searchFromEnd: boolean;
```

Defined in: common/public-dependent.ts:4374

Indicates if the transformation should search for
matching sequences of characters or bytes starting from the *end* of
the contents of the file, rather than starting from the *front*.

#### Default

```ts
false
```
