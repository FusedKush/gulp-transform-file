[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [MatchDetails](../README.md) / RegexDetails

# Interface: RegexDetails\<ContentsT\>

Defined in: common/public-dependent.ts:2566

An interface defining the details about a
a sequence of characters or bytes matching
a [regular expression pattern](../../MatchTarget/type-aliases/PatternTarget.md)
within the contents of a file passing through
the Gulp stream.

For the interface defining the basic details about a
sequence of characters or bytes matching any
type of [MatchTarget](../../../type-aliases/MatchTarget.md), see [BasicDetails](BasicDetails.md).

## See

[BasicDetails](BasicDetails.md)

## Extends

- [`BasicDetails`](BasicDetails.md)\<`ContentsT`\>

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../../../type-aliases/Contents.md) = [`Contents`](../../../type-aliases/Contents.md)

The [Contents](../../../type-aliases/Contents.md) type of the [matching segment](#match).

## Properties

### match

```ts
match: ContentsT;
```

Defined in: common/public-dependent.ts:2498

The matching sequence of characters or bytes.
within the contents of the associated file being transformed.

#### Inherited from

[`BasicDetails`](BasicDetails.md).[`match`](BasicDetails.md#match)

***

### index

```ts
index: number;
```

Defined in: common/public-dependent.ts:2522

The index of the match within the contents or
current chunk of the associated file being transformed.

When the contents of the file are being represented with a `string`,
this value will be based on the number of *characters*
[code units](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/length)
in the `string`. When the contents of the file are being represented
with a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer), this value will be based on the number of *bytes*
in the `Buffer`.

For the index of the match relative to the
*entire* contents of the file, see [fileIndex](BasicDetails.md#fileindex).

This value will be equal to the [fileIndex](BasicDetails.md#fileindex)
in all of the following situations:
- The entire contents of the file were processed at once.
- The chunk contains the entire contents of the file.
- The chunk is the first chunk of the file.

#### See

[fileIndex](BasicDetails.md#fileindex)

#### Inherited from

[`BasicDetails`](BasicDetails.md).[`index`](BasicDetails.md#index)

***

### fileIndex

```ts
fileIndex: number;
```

Defined in: common/public-dependent.ts:2547

The index of the match within the contents of
the associated file being transformed.

When the contents of the file are being represented with a `string`,
this value will be based on the number of *characters*
[code units](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/length)
in the `string`. When the contents of the file are being represented
with a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer), this value will be based on the number of *bytes*
in the `Buffer`.

For the index of the match relative to the
contents of the file *or* the current chunk being
transformed, see [index](BasicDetails.md#index).

This value will be equal to the [index](BasicDetails.md#index)
in all of the following situations:
- The entire contents of the file were processed at once.
- The chunk contains the entire contents of the file.
- The chunk is the first chunk of the file.

#### See

[index](BasicDetails.md#index)

#### Inherited from

[`BasicDetails`](BasicDetails.md).[`fileIndex`](BasicDetails.md#fileindex)

***

### groups

```ts
groups: (undefined | ContentsT)[];
```

Defined in: common/public-dependent.ts:2580

An array containing any [*Capture Groups*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Regular_expressions/Capturing_group)
defined in the regular expression pattern.

See [namedGroups](#namedgroups) for an object containing any
[*Named Captured Groups*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Regular_expressions/Named_capturing_group)
defined in the regular expression pattern.

#### See

[namedGroups](#namedgroups)

***

### namedGroups

```ts
namedGroups: Record<string, ContentsT | undefined>;
```

Defined in: common/public-dependent.ts:2590

An object containing any [*Named Captured Groups*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Regular_expressions/Named_capturing_group)
defined in the regular expression pattern.

See [groups](#groups) for an array containing any
[*Capture Groups*](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Regular_expressions/Capturing_group)
defined in the regular expression pattern.
