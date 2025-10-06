[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Types](../../../README.md) / [MatchDetails](../README.md) / BasicDetails

# Interface: BasicDetails\<ContentsT\>

Defined in: common/public-dependent.ts:2492

An interface defining the basic details about a
matching sequence of characters or bytes within
the contents of a file passing through the Gulp stream.

For the interface defining the details about a
sequence of characters or bytes matching a
[regular expression pattern](../../MatchTarget/type-aliases/PatternTarget.md),
see [RegexDetails](RegexDetails.md).

## See

[RegexDetails](RegexDetails.md)

## Extended by

- [`RegexDetails`](RegexDetails.md)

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
*entire* contents of the file, see [fileIndex](#fileindex).

This value will be equal to the [fileIndex](#fileindex)
in all of the following situations:
- The entire contents of the file were processed at once.
- The chunk contains the entire contents of the file.
- The chunk is the first chunk of the file.

#### See

[fileIndex](#fileindex)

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
transformed, see [index](#index).

This value will be equal to the [index](#index)
in all of the following situations:
- The entire contents of the file were processed at once.
- The chunk contains the entire contents of the file.
- The chunk is the first chunk of the file.

#### See

[index](#index)
