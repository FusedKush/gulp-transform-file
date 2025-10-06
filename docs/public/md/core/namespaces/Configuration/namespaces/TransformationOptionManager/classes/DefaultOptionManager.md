[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [TransformationOptionManager](../README.md) / DefaultOptionManager

# Class: DefaultOptionManager

Defined in: common/common-dependent.ts:1225

A class capable of managing the
used when performing file transformations.

As opposed to just using a regular `object`, a `DefaultOptionManager` validates all
options anytime they are modified, as well as preventing the addition or removal
of any of the supported options.

Unlike the base [TransformationOptionManager](../../../classes/TransformationOptionManager.md), `DefaultOptionManager` objects
can and should be constructed directly using the `new` operator.

## See

[TransformationOptionManager](../../../classes/TransformationOptionManager.md)

## Extends

- [`TransformationOptionManager`](../../../classes/TransformationOptionManager.md)\<[`UnsupportedOptions`](../../PluginConfiguration/namespaces/DefaultTransformationOptions/type-aliases/UnsupportedOptions.md)\>

## Constructors

### Constructor

```ts
new DefaultOptionManager(): DefaultOptionManager;
```

Defined in: common/common-dependent.ts:1234

Construct a new, empty `DefaultOptionManager` object.

#### Returns

`DefaultOptionManager`

#### Overrides

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`constructor`](../../../classes/TransformationOptionManager.md#constructor)

### Constructor

```ts
new DefaultOptionManager(manager?): DefaultOptionManager;
```

Defined in: common/common-dependent.ts:1265

Construct a new `DefaultOptionManager` object,
optionally by cloning the specified `manager` object.

#### Parameters

##### manager?

`DefaultOptionManager`

The `TransformationOptionManager` object being cloned.

                 The object is cloned using the [`copyFrom()`](#copyfrom) method.

#### Returns

`DefaultOptionManager`

#### Overrides

```ts
TransformationOptionManager<PluginConfiguration.DefaultTransformationOptions.UnsupportedOptions>.constructor
```

### Constructor

```ts
new DefaultOptionManager(options?, validated?): DefaultOptionManager;
```

Defined in: common/common-dependent.ts:1269

#### Parameters

##### options?

`null` | [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)

##### validated?

`boolean`

#### Returns

`DefaultOptionManager`

#### Overrides

```ts
TransformationOptionManager<PluginConfiguration.DefaultTransformationOptions.UnsupportedOptions>.constructor
```

## Class Construction

Functions used to construct new instances
of the `DefaultOptionManager` class.

### newManager()

#### Call Signature

```ts
static newManager(): DefaultOptionManager;
```

Defined in: common/common-dependent.ts:1309

Create a new, empty `TransformationOptionManager` object.

This method should **always** be used over directly
invoking the class constructor using the `new` operator.

##### Returns

`DefaultOptionManager`

A new `TransformationOptionManager` object,
   optionally containing the specified `options` and
   without any of the specified `unsupportedOptions`.

##### Throws

An [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if any of the specified `options` are invalid.

##### Overrides

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`newManager`](../../../classes/TransformationOptionManager.md#newmanager)

#### Call Signature

```ts
static newManager(options?, validated?): DefaultOptionManager;
```

Defined in: common/common-dependent.ts:1354

Create a new `TransformationOptionManager` object,
optionally with the specified `options`.

This method should **always** be used over directly
invoking the class constructor using the `new` operator.

##### Parameters

###### options?

Optional initial values for the transformation options.

   The values of the transformation options are copied
   to the new object using the [`copyFrom()`](#copyfrom) method.

`null` | [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)

###### validated?

`boolean`

Indicates if the specified `options` have already
   been [validated](../../../functions/validateOptions.md).

   When `true`, the specified `options` will not be passed to
   [`validateOptions()`](../../../functions/validateOptions.md) before being
   set in the `TransformationOptionManager` object.

   Defaults to `false`.

##### Returns

`DefaultOptionManager`

A new `TransformationOptionManager` object,
   optionally containing the specified `options` and
   without any of the specified `unsupportedOptions`.

##### Throws

An [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if any of the specified `options` are invalid.

##### Overrides

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`newManager`](../../../classes/TransformationOptionManager.md#newmanager)

#### Call Signature

```ts
static newManager(manager?): DefaultOptionManager;
```

Defined in: common/common-dependent.ts:1388

Create a new `TransformationOptionManager` object,
optionally by cloning the specified `manager` object.

This method should **always** be used over directly
invoking the class constructor using the `new` operator.

##### Parameters

###### manager?

The `TransformationOptionManager` object being cloned.

   The object is cloned using the [`copyFrom()`](#copyfrom) method.

`null` | [`TransformationOptionManager`](../../../classes/TransformationOptionManager.md)\<`never`\>

##### Returns

`DefaultOptionManager`

A new `TransformationOptionManager` object,
   optionally containing the specified `options` and
   without any of the specified `unsupportedOptions`.

##### Overrides

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`newManager`](../../../classes/TransformationOptionManager.md#newmanager)

## Option Testing

Methods used to test the existence or value of one
or more [Transformation Options](../../../interfaces/AllTransformationOptions.md)
within a `DefaultOptionManager` object.

### hasOptions()

#### Call Signature

```ts
hasOptions<T>(option): this is AssertedManagerOption<T>;
```

Defined in: common/common-dependent.ts:899

Check if this object contains the specified
[transformation `option`](../../../interfaces/AllTransformationOptions.md).

This method works the same as using the `in` operator
on the [underlying raw `object`](#rawobject).

##### Type Parameters

###### T

`T` *extends* [`SupportedOptions`](../type-aliases/SupportedOptions.md)\<`UnsupportedOptionsT`\>

The type of the `option` argument.

##### Parameters

###### option

`T`

The name of the [transformation option](../../../interfaces/AllTransformationOptions.md)
   to test for.

##### Returns

`this is AssertedManagerOption<T>`

`true` if this object contains the specified `option`.

   Otherwise, returns `false`.

##### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`hasOptions`](../../../classes/TransformationOptionManager.md#hasoptions)

#### Call Signature

```ts
hasOptions<T>(...options): this is AssertedManagerOption<T>;
```

Defined in: common/common-dependent.ts:923

Check if this object contains all of the specified
[transformation `options`](../../../interfaces/AllTransformationOptions.md).

This method works the same as using the `in` operator
on the [underlying raw `object`](#rawobject).

##### Type Parameters

###### T

`T` *extends* [`SupportedOptions`](../type-aliases/SupportedOptions.md)\<`UnsupportedOptionsT`\>

The type of the `options` argument.

##### Parameters

###### options

...`T`[]

The names of the [transformation options](../../../interfaces/AllTransformationOptions.md)
   to test for.

##### Returns

`this is AssertedManagerOption<T>`

`true` if this object contains all of the specified `options`.

   Otherwise, returns `false`.

##### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`hasOptions`](../../../classes/TransformationOptionManager.md#hasoptions)

***

### in()

#### Call Signature

```ts
in<T>(option): this is AssertedManagerOption<T>;
```

Defined in: common/common-dependent.ts:949

Check if this object contains the specified
[transformation `option`](../../../interfaces/AllTransformationOptions.md).

This method works the same as using the `in` operator
on the [underlying raw `object`](#rawobject).

##### Type Parameters

###### T

`T` *extends* [`SupportedOptions`](../type-aliases/SupportedOptions.md)\<`UnsupportedOptionsT`\>

The type of the `option` argument.

##### Parameters

###### option

`T`

The name of the [transformation option](../../../interfaces/AllTransformationOptions.md)
   to test for.

##### Returns

`this is AssertedManagerOption<T>`

`true` if this object contains the specified `option`.

   Otherwise, returns `false`.

##### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`in`](../../../classes/TransformationOptionManager.md#in)

#### Call Signature

```ts
in<T>(...options): this is AssertedManagerOption<T>;
```

Defined in: common/common-dependent.ts:968

Check if this object contains all of the specified
[transformation `options`](../../../interfaces/AllTransformationOptions.md).

This method works the same as using the `in` operator
on the [underlying raw `object`](#rawobject).

##### Type Parameters

###### T

`T` *extends* [`SupportedOptions`](../type-aliases/SupportedOptions.md)\<`UnsupportedOptionsT`\>

The type of the `options` argument.

##### Parameters

###### options

...`T`[]

The names of the [transformation options](../../../interfaces/AllTransformationOptions.md)
   to test for.

##### Returns

`this is AssertedManagerOption<T>`

`true` if this object contains all of the specified `options`.

   Otherwise, returns `false`.

##### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`in`](../../../classes/TransformationOptionManager.md#in)

***

### validate()

#### Call Signature

```ts
validate(validationOptions?): void;
```

Defined in: common/common-dependent.ts:996

[Validate](../../../functions/validateOptions.md) the
[transformation options](../../../interfaces/AllTransformationOptions.md)
currently set in this object.

> [!TIP]
> This method is generally more efficient than simply
> passing this object to [`validateOptions()`](../../../functions/validateOptions.md),
> as this method can bypass the getter methods entirely and validate
> all of the options at once.

##### Parameters

###### validationOptions?

[`ValidationOptions`](../../validateOptions/interfaces/ValidationOptions.md)

Optional [validation options](../../validateOptions/interfaces/ValidationOptions.md)
                             to use when [validating](../../../functions/validateOptions.md) this object.

##### Returns

`void`

##### See

[`validateOptions()`](../../../functions/validateOptions.md)

##### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`validate`](../../../classes/TransformationOptionManager.md#validate)

#### Call Signature

```ts
validate(validationOptions?): boolean;
```

Defined in: common/common-dependent.ts:1018

[Validate](../../../functions/validateOptions.md) the
[transformation options](../../../interfaces/AllTransformationOptions.md)
currently set in this object.

> [!TIP]
> This method is generally more efficient than simply
> passing this object to [`validateOptions()`](../../../functions/validateOptions.md),
> as this method can bypass the getter methods entirely and validate
> all of the options at once.

##### Parameters

###### validationOptions?

[`ValidationOptions`](../../validateOptions/interfaces/ValidationOptions.md) & `object`

Optional [validation options](../../validateOptions/interfaces/ValidationOptions.md)
                             to use when [validating](../../../functions/validateOptions.md) this object.

##### Returns

`boolean`

`true` if the [transformation options](../../../interfaces/AllTransformationOptions.md)
                             currently set in this object are considered to be [valid](../../../functions/validateOptions.md)
                             or `false` if they are not.

##### See

[`validateOptions()`](../../../functions/validateOptions.md)

##### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`validate`](../../../classes/TransformationOptionManager.md#validate)

## Option Management

Methods used to add, update, and remove [Transformation Options](../../../interfaces/AllTransformationOptions.md)
within a `DefaultOptionManager` object.

### clearOptions()

#### Call Signature

```ts
clearOptions(option, validateNewOptions?): this;
```

Defined in: common/common-dependent.ts:694

Remove the specified [transformation `option`](../../../interfaces/AllTransformationOptions.md)
from this object.

This method works the same as using the `delete` operator
on the [underlying raw `object`](#rawobject).

Note that this operation does **not** always have
the same effect as explicitly setting the value of
the transformation option to `undefined`.

##### Parameters

###### option

keyof [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)

The name of the
   [transformation option](../../../interfaces/AllTransformationOptions.md)
   being removed from this object.

###### validateNewOptions?

`boolean`

Indicates if the resulting [transformation options](../../../interfaces/AllTransformationOptions.md)
   still set in this object should be [validated](#validate).

   Defaults to `true`.

##### Returns

`this`

`this` object.

##### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`clearOptions`](../../../classes/TransformationOptionManager.md#clearoptions)

#### Call Signature

```ts
clearOptions(options, validateNewOptions?): this;
```

Defined in: common/common-dependent.ts:725

Remove all of the specified [transformation `options`](../../../interfaces/AllTransformationOptions.md)
from this object.

This method works the same as using the `delete` operator
on the [underlying raw `object`](#rawobject).

Note that this operation does **not** always have
the same effect as explicitly setting the value of
the transformation options to `undefined`.

##### Parameters

###### options

keyof [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)[]

###### validateNewOptions?

`boolean`

Indicates if the resulting [transformation options](../../../interfaces/AllTransformationOptions.md)
   still set in this object should be [validated](#validate).

   Defaults to `true`.

##### Returns

`this`

`this` object.

##### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`clearOptions`](../../../classes/TransformationOptionManager.md#clearoptions)

***

### delete()

#### Call Signature

```ts
delete(option, validateNewOptions?): this;
```

Defined in: common/common-dependent.ts:767

Remove the specified [transformation `option`](../../../interfaces/AllTransformationOptions.md)
from this object.

This method works the same as using the `delete` operator
on the [underlying raw `object`](#rawobject).

Note that this operation does **not** always have
the same effect as explicitly setting the value of
the transformation option to `undefined`.

##### Parameters

###### option

keyof [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)

The name of the
   [transformation option](../../../interfaces/AllTransformationOptions.md)
   being removed from this object.

###### validateNewOptions?

`boolean`

Indicates if the resulting [transformation options](../../../interfaces/AllTransformationOptions.md)
   still set in this object should be [validated](#validate).

   Defaults to `true`.

##### Returns

`this`

`this` object.

##### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`delete`](../../../classes/TransformationOptionManager.md#delete)

#### Call Signature

```ts
delete(options, validateNewOptions?): this;
```

Defined in: common/common-dependent.ts:789

Remove all of the specified [transformation `options`](../../../interfaces/AllTransformationOptions.md)
from this object.

This method works the same as using the `delete` operator
on the [underlying raw `object`](#rawobject).

Note that this operation does **not** always have
the same effect as explicitly setting the value of
the transformation options to `undefined`.

##### Parameters

###### options

keyof [`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)[]

###### validateNewOptions?

`boolean`

Indicates if the resulting [transformation options](../../../interfaces/AllTransformationOptions.md)
   still set in this object should be [validated](#validate).

   Defaults to `true`.

##### Returns

`this`

`this` object.

##### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`delete`](../../../classes/TransformationOptionManager.md#delete)

***

### copyFrom()

#### Call Signature

```ts
copyFrom(options, validated?): this;
```

Defined in: common/common-dependent.ts:829

Copy all of the valid properties from the specified
`options` object to this object.

The values of the [transformation options](../../../interfaces/AllTransformationOptions.md)
are copied using the [`structuredClone()`](https://developer.mozilla.org/docs/Web/API/Window/structuredClone) function.

##### Parameters

###### options

[`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)

The [transformation options](../../../interfaces/AllTransformationOptions.md)
   to be copied to this object.

###### validated?

`boolean`

Indicates if the specified `options` have already
   been [validated](../../../functions/validateOptions.md).

   When `true`, the specified `options` will not be passed to
   [`validateOptions()`](../../../functions/validateOptions.md) before being
   set in the `TransformationOptionManager` object.

   Defaults to `false`.

##### Returns

`this`

`this` object.

##### See

[`structuredClone()`](https://developer.mozilla.org/docs/Web/API/Window/structuredClone)

##### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`copyFrom`](../../../classes/TransformationOptionManager.md#copyfrom)

#### Call Signature

```ts
copyFrom(options): this;
```

Defined in: common/common-dependent.ts:846

Copy all of the valid properties from the specified
`options` object to this object.

The values of the [transformation options](../../../interfaces/AllTransformationOptions.md)
are copied using the [`structuredClone()`](https://developer.mozilla.org/docs/Web/API/Window/structuredClone) function.

##### Parameters

###### options

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md)

The [transformation options](../../../interfaces/AllTransformationOptions.md)
                     to be copied to this object.

##### Returns

`this`

`this` object.

##### See

[`structuredClone()`](https://developer.mozilla.org/docs/Web/API/Window/structuredClone)

##### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`copyFrom`](../../../classes/TransformationOptionManager.md#copyfrom)

***

### rawObject()

```ts
rawObject<FrozenT>(seal?, freeze?): RawObjectType<"contentType", FrozenT>;
```

Defined in: common/common-dependent.ts:1052

Get a new raw `object` containing the
[transformation options](../../../interfaces/AllTransformationOptions.md)
from this object.

#### Type Parameters

##### FrozenT

`FrozenT` *extends* `boolean` = `false`

The type of the `freeze` argument.

#### Parameters

##### seal?

`boolean`

Indicates whether or not the new `object`
   should be [sealed](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/seal).

   Defaults to `false`.

##### freeze?

`FrozenT`

Indicates whether or not the new `object`
   should be [frozen](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze).

   Defaults to `false`.

#### Returns

[`RawObjectType`](../type-aliases/RawObjectType.md)\<`"contentType"`, `FrozenT`\>

A new raw `object` containing all of the
   [transformation options](../../../interfaces/AllTransformationOptions.md)
   from this object.

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`rawObject`](../../../classes/TransformationOptionManager.md#rawobject)

## Transformation Options

The [Transformation Options](../../../interfaces/AllTransformationOptions.md)
maintained within a `DefaultOptionManager` object.

### anyFirstChunkStart

#### Get Signature

```ts
get anyFirstChunkStart(): undefined | boolean;
```

Defined in: common/common-dependent.ts:113

Indicates if the very first chunk to processed can have
a sequence of characters or bytes other than those specified by
[`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart).

##### Returns

`undefined` \| `boolean`

#### Set Signature

```ts
set anyFirstChunkStart(value): void;
```

Defined in: common/common-dependent.ts:118

Indicates if the very first chunk to processed can have
a sequence of characters or bytes other than those specified by
[`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart).

##### Default

```ts
false
```

##### See

 - [`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart)
 - [`anyLastChunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#anylastchunkend)

##### Parameters

###### value

`undefined` | `boolean`

##### Returns

`void`

Indicates if the very first chunk to processed can have
a sequence of characters or bytes other than those specified by
[`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart).

#### Default

```ts
false
```

#### See

 - [`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart)
 - [`anyLastChunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#anylastchunkend)

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`anyFirstChunkStart`](../../../classes/TransformationOptionManager.md#anyfirstchunkstart)

***

### anyLastChunkEnd

#### Get Signature

```ts
get anyLastChunkEnd(): undefined | boolean;
```

Defined in: common/common-dependent.ts:128

Indicates if the very last chunk to processed can have
a sequence of characters or bytes other than those specified by
[`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend).

##### Returns

`undefined` \| `boolean`

#### Set Signature

```ts
set anyLastChunkEnd(value): void;
```

Defined in: common/common-dependent.ts:133

Indicates if the very last chunk to processed can have
a sequence of characters or bytes other than those specified by
[`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend).

##### Default

```ts
false
```

##### See

 - [`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend)
 - [`anyFirstChunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#anyfirstchunkstart)

##### Parameters

###### value

`undefined` | `boolean`

##### Returns

`void`

Indicates if the very last chunk to processed can have
a sequence of characters or bytes other than those specified by
[`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend).

#### Default

```ts
false
```

#### See

 - [`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend)
 - [`anyFirstChunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#anyfirstchunkstart)

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`anyLastChunkEnd`](../../../classes/TransformationOptionManager.md#anylastchunkend)

***

### allowOnlyChunkStart

#### Get Signature

```ts
get allowOnlyChunkStart(): undefined | boolean;
```

Defined in: common/common-dependent.ts:143

##### Inherit Doc

##### Returns

`undefined` \| `boolean`

#### Set Signature

```ts
set allowOnlyChunkStart(value): void;
```

Defined in: common/common-dependent.ts:148

##### Parameters

###### value

`undefined` | `boolean`

##### Returns

`void`

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`allowOnlyChunkStart`](../../../classes/TransformationOptionManager.md#allowonlychunkstart)

***

### allowOnlyChunkEnd

#### Get Signature

```ts
get allowOnlyChunkEnd(): undefined | boolean;
```

Defined in: common/common-dependent.ts:158

##### Inherit Doc

##### Returns

`undefined` \| `boolean`

#### Set Signature

```ts
set allowOnlyChunkEnd(value): void;
```

Defined in: common/common-dependent.ts:163

##### Parameters

###### value

`undefined` | `boolean`

##### Returns

`void`

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`allowOnlyChunkEnd`](../../../classes/TransformationOptionManager.md#allowonlychunkend)

***

### caseInsensitive

#### Get Signature

```ts
get caseInsensitive(): undefined | boolean;
```

Defined in: common/common-dependent.ts:173

Indicates if the search should be performed *case-insensitively*.

This option applies to matches found using both
[direct match targets](../../../../Types/namespaces/MatchTarget/type-aliases/DirectTarget.md),
as well as [regular expression patterns](../../../../Types/namespaces/MatchTarget/type-aliases/PatternTarget.md).

Only applicable when the contents of the file being processed are being represented
using a `string`. That is, anytime the BaseOptions.contentType \`contentType\` option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

##### Returns

`undefined` \| `boolean`

#### Set Signature

```ts
set caseInsensitive(value): void;
```

Defined in: common/common-dependent.ts:178

Indicates if the search should be performed *case-insensitively*.

This option applies to matches found using both
[direct match targets](../../../../Types/namespaces/MatchTarget/type-aliases/DirectTarget.md),
as well as [regular expression patterns](../../../../Types/namespaces/MatchTarget/type-aliases/PatternTarget.md).

Only applicable when the contents of the file being processed are being represented
using a `string`. That is, anytime the BaseOptions.contentType \`contentType\` option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

##### Default

```ts
false
```

##### Parameters

###### value

`undefined` | `boolean`

##### Returns

`void`

Indicates if the search should be performed *case-insensitively*.

This option applies to matches found using both
[direct match targets](../../../../Types/namespaces/MatchTarget/type-aliases/DirectTarget.md),
as well as [regular expression patterns](../../../../Types/namespaces/MatchTarget/type-aliases/PatternTarget.md).

Only applicable when the contents of the file being processed are being represented
using a `string`. That is, anytime the BaseOptions.contentType \`contentType\` option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

#### Default

```ts
false
```

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`caseInsensitive`](../../../classes/TransformationOptionManager.md#caseinsensitive)

***

### chunkBehavior

#### Get Signature

```ts
get chunkBehavior(): 
  | undefined
  | ChunkBehavior;
```

Defined in: common/common-dependent.ts:188

Indicates how to produce the chunks of data
to be transformed when working with SrcOptions.buffer file streams.

##### Returns

  \| `undefined`
  \| [`ChunkBehavior`](../../StreamingOptions/enumerations/ChunkBehavior.md)

#### Set Signature

```ts
set chunkBehavior(value): void;
```

Defined in: common/common-dependent.ts:193

Indicates how to produce the chunks of data
to be transformed when working with SrcOptions.buffer file streams.

##### Default

```ts
ChunkBehavior.DEFAULT
```

##### Parameters

###### value

`undefined` | [`ChunkBehavior`](../../StreamingOptions/enumerations/ChunkBehavior.md)

##### Returns

`void`

Indicates how to produce the chunks of data
to be transformed when working with SrcOptions.buffer file streams.

#### Default

```ts
ChunkBehavior.DEFAULT
```

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`chunkBehavior`](../../../classes/TransformationOptionManager.md#chunkbehavior)

***

### chunkEnd

#### Get Signature

```ts
get chunkEnd(): 
  | undefined
  | MatchTarget;
```

Defined in: common/common-dependent.ts:203

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to the end of each chunk to be processed.

Can be combined with [`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart)
and/or [`requiredChunkContents`](../../StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents).

Whether or not the very last chunk to be processed
can have *any* ending sequence of bytes is
determined by the [`anyLastChunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#anylastchunkend) option.

##### Returns

  \| `undefined`
  \| [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)

#### Set Signature

```ts
set chunkEnd(value): void;
```

Defined in: common/common-dependent.ts:208

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to the end of each chunk to be processed.

Can be combined with [`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart)
and/or [`requiredChunkContents`](../../StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents).

Whether or not the very last chunk to be processed
can have *any* ending sequence of bytes is
determined by the [`anyLastChunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#anylastchunkend) option.

##### See

 - [`anyLastChunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#anylastchunkend)
 - [`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart)
 - [`requiredChunkContents`](../../StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents)

##### Parameters

###### value

`undefined` | [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)

##### Returns

`void`

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to the end of each chunk to be processed.

Can be combined with [`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart)
and/or [`requiredChunkContents`](../../StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents).

Whether or not the very last chunk to be processed
can have *any* ending sequence of bytes is
determined by the [`anyLastChunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#anylastchunkend) option.

#### See

 - [`anyLastChunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#anylastchunkend)
 - [`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart)
 - [`requiredChunkContents`](../../StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents)

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`chunkEnd`](../../../classes/TransformationOptionManager.md#chunkend)

***

### chunkFilter

#### Get Signature

```ts
get chunkFilter(): 
  | undefined
| ChunkFilterFunction<Contents>;
```

Defined in: common/common-dependent.ts:218

A function responsible for filtering out chunks
of the contents of one or more files passing through
the Gulp stream and conditionally applying transformations.

The filter function will only be invoked when working
in SrcOptions.buffer \*Streaming Mode\*.

Note that filtering out a chunk will cause it to be passed
along through the stream *unmodified*, and it does **not**
completely discard the chunk or cause it to be missing from
the output file.

For a handler function used to determine how to process incoming
chunks from the Gulp stream, see the
[`chunkHandler`](../../StreamingOptions/namespaces/ChunkHandlerFunction/interfaces/MethodInterface.md#chunkhandler) option.

##### Returns

  \| `undefined`
  \| [`ChunkFilterFunction`](../../StreamingOptions/type-aliases/ChunkFilterFunction.md)\<[`Contents`](../../../../Types/type-aliases/Contents.md)\>

The filter function should return `true` to indicate
                     that `chunk` should be transformed or return `false`
                     to indicate that it should not.

                     Returning `undefined` or nothing at all has the same
                     effect as returning `true`.

                     The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
                     asynchronous work, in which case, the filter function will
                     automatically be `await`ed.

#### Set Signature

```ts
set chunkFilter(value): void;
```

Defined in: common/common-dependent.ts:223

A function responsible for filtering out chunks
of the contents of one or more files passing through
the Gulp stream and conditionally applying transformations.

The filter function will only be invoked when working
in SrcOptions.buffer \*Streaming Mode\*.

Note that filtering out a chunk will cause it to be passed
along through the stream *unmodified*, and it does **not**
completely discard the chunk or cause it to be missing from
the output file.

For a handler function used to determine how to process incoming
chunks from the Gulp stream, see the
[`chunkHandler`](../../StreamingOptions/namespaces/ChunkHandlerFunction/interfaces/MethodInterface.md#chunkhandler) option.

##### See

[`chunkHandler`](../../StreamingOptions/namespaces/ChunkHandlerFunction/interfaces/MethodInterface.md#chunkhandler)

##### Parameters

###### value

`undefined` | [`ChunkFilterFunction`](../../StreamingOptions/type-aliases/ChunkFilterFunction.md)\<[`Contents`](../../../../Types/type-aliases/Contents.md)\>

##### Returns

`void`

The filter function should return `true` to indicate
                     that `chunk` should be transformed or return `false`
                     to indicate that it should not.

                     Returning `undefined` or nothing at all has the same
                     effect as returning `true`.

                     The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
                     asynchronous work, in which case, the filter function will
                     automatically be `await`ed.

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`chunkFilter`](../../../classes/TransformationOptionManager.md#chunkfilter)

***

### chunkHandler

#### Get Signature

```ts
get chunkHandler(): 
  | undefined
| ChunkHandlerFunction<Contents>;
```

Defined in: common/common-dependent.ts:233

A handler function responsible for producing the chunks of data
to be transformed when working in SrcOptions.buffer \*Streaming Mode\*.

The handler function will only be invoked when working
in SrcOptions.buffer \*Streaming Mode\* and will be
called for each raw chunk received from the Gulp stream being processed.

For a filter function used to filter out chunks from the Gulp stream
from being transformed, see the [`chunkFilter`](../../StreamingOptions/namespaces/ChunkFilterFunction/interfaces/MethodInterface.md#chunkfilter) option.

##### Returns

  \| `undefined`
  \| [`ChunkHandlerFunction`](../../StreamingOptions/type-aliases/ChunkHandlerFunction.md)\<[`Contents`](../../../../Types/type-aliases/Contents.md)\>

The handler function can return one of several types of values
             to determine how the chunk being tranformed should be produced:
             
             - A `boolean` where `true` indicates that the entire `chunk` should
               be transformed as-is, while `false` indicates that the entire `chunk`
               should be *skipped* and immediately passed along through the
               rest of the stream.

             - A `number` representing the number of **bytes** of the current `chunk`
               to be *transformed*. The remainder of the raw chunk will be *skipped* and
               and immediately passed along through the rest of the stream following
               the transformed chunk.

               If a negative `number` is provided, the absolute value of the
               number will be interpreted as the number of **bytes** of the
               current `chunk` starting from the *end* to be transformed.
               The contents of the raw chunk up to the transformed bytes
               will be *skipped* and passed along through the rest of the stream
               before the transformed chunk.

             - A [ResultDetails](../../StreamingOptions/namespaces/ChunkHandlerFunction/interfaces/ResultDetails.md) object specifying
               how the chunk to be transformed should be produced. Any of the 
               bytes in the raw chunk that were not specified to be transformed
               will be *skipped* and passed along through the rest of the stream,
               maintaining the order from the stream with the transformed chunk.

             Returning `undefined` or nothing at all has the same
             effect as returning `true`.

             The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
             asynchronous work, in which case, the handler function will
             automatically be `await`ed.

#### Set Signature

```ts
set chunkHandler(value): void;
```

Defined in: common/common-dependent.ts:238

A handler function responsible for producing the chunks of data
to be transformed when working in SrcOptions.buffer \*Streaming Mode\*.

The handler function will only be invoked when working
in SrcOptions.buffer \*Streaming Mode\* and will be
called for each raw chunk received from the Gulp stream being processed.

For a filter function used to filter out chunks from the Gulp stream
from being transformed, see the [`chunkFilter`](../../StreamingOptions/namespaces/ChunkFilterFunction/interfaces/MethodInterface.md#chunkfilter) option.

##### See

[`chunkFilter`](../../StreamingOptions/namespaces/ChunkFilterFunction/interfaces/MethodInterface.md#chunkfilter)

##### Parameters

###### value

`undefined` | [`ChunkHandlerFunction`](../../StreamingOptions/type-aliases/ChunkHandlerFunction.md)\<[`Contents`](../../../../Types/type-aliases/Contents.md)\>

##### Returns

`void`

The handler function can return one of several types of values
             to determine how the chunk being tranformed should be produced:
             
             - A `boolean` where `true` indicates that the entire `chunk` should
               be transformed as-is, while `false` indicates that the entire `chunk`
               should be *skipped* and immediately passed along through the
               rest of the stream.

             - A `number` representing the number of **bytes** of the current `chunk`
               to be *transformed*. The remainder of the raw chunk will be *skipped* and
               and immediately passed along through the rest of the stream following
               the transformed chunk.

               If a negative `number` is provided, the absolute value of the
               number will be interpreted as the number of **bytes** of the
               current `chunk` starting from the *end* to be transformed.
               The contents of the raw chunk up to the transformed bytes
               will be *skipped* and passed along through the rest of the stream
               before the transformed chunk.

             - A [ResultDetails](../../StreamingOptions/namespaces/ChunkHandlerFunction/interfaces/ResultDetails.md) object specifying
               how the chunk to be transformed should be produced. Any of the 
               bytes in the raw chunk that were not specified to be transformed
               will be *skipped* and passed along through the rest of the stream,
               maintaining the order from the stream with the transformed chunk.

             Returning `undefined` or nothing at all has the same
             effect as returning `true`.

             The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
             asynchronous work, in which case, the handler function will
             automatically be `await`ed.

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`chunkHandler`](../../../classes/TransformationOptionManager.md#chunkhandler)

***

### chunkStart

#### Get Signature

```ts
get chunkStart(): 
  | undefined
  | MatchTarget;
```

Defined in: common/common-dependent.ts:248

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to the beginning of each chunk to be processed.

Can be combined with [`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend)
and/or [`requiredChunkContents`](../../StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents).

Whether or not the very first chunk to be processed
can have *any* beginning sequence of characters or bytes is
determined by the [`anyFirstChunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#anyfirstchunkstart) option.

##### Returns

  \| `undefined`
  \| [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)

#### Set Signature

```ts
set chunkStart(value): void;
```

Defined in: common/common-dependent.ts:253

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to the beginning of each chunk to be processed.

Can be combined with [`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend)
and/or [`requiredChunkContents`](../../StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents).

Whether or not the very first chunk to be processed
can have *any* beginning sequence of characters or bytes is
determined by the [`anyFirstChunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#anyfirstchunkstart) option.

##### See

 - [`anyFirstChunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#anyfirstchunkstart)
 - [`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend)
 - [`requiredChunkContents`](../../StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents).

##### Parameters

###### value

`undefined` | [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)

##### Returns

`void`

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to the beginning of each chunk to be processed.

Can be combined with [`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend)
and/or [`requiredChunkContents`](../../StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents).

Whether or not the very first chunk to be processed
can have *any* beginning sequence of characters or bytes is
determined by the [`anyFirstChunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#anyfirstchunkstart) option.

#### See

 - [`anyFirstChunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#anyfirstchunkstart)
 - [`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend)
 - [`requiredChunkContents`](../../StreamingOptions/interfaces/ContentOptions.md#requiredchunkcontents).

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`chunkStart`](../../../classes/TransformationOptionManager.md#chunkstart)

***

### contentType

#### Get Signature

```ts
get contentType(): 
  | undefined
  | OptionValue;
```

Defined in: common/common-dependent.ts:263

Indicates whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
to represent the contents of the files passing through
the Gulp stream.

- `'string'`: Uses a `string` to represent the contents of each
  file passing through the Gulp stream.

  The character encoding used to convert between `string` and [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
  representations of the file contents is specified using the
  [`encoding`](../../BaseOptions/interfaces/StringContentOptions.md#encoding) option.

- `'buffer'`: Uses a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents of each
  file passing through the Gulp stream.

  Note that when working when binary data (e.g., data that has no meaning when converted to a `string`),
  the SrcOptions.encoding \`encoding\` option must typically be set to `false` when calling
  gulp.src \`gulp.src()\` at the beginning of the Gulp stream to ensure that the
  file contents are received and transformed in the proper format.

- `'auto'`: Automatically determines whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) for each
  individual file.

  By default, the [file extension](https://gulpjs.com/docs/en/api/vinyl) of the file is used to determine
  which [Content Type](../../../../Types/type-aliases/Contents.md) to use to represent its contents. If the file extension has
  a mapping in the [Default File Extension Content Type Map](../../BaseOptions/variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md),
  or if the file has no file extension, the Content Type defined in the map will be used for the file.

  [Custom File Extension Content Type Mappings](../../BaseOptions/type-aliases/FileExtensionContentTypeMap.md) can be provided
  using the [`fileExtensionContentTypes`](../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes) option,
  which will then be merged with the [Default File Extension Content Type Map](../../BaseOptions/variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md).

  A [File Extension Content Type Handler Function](../../BaseOptions/type-aliases/ContentTypeHandler.md) can also be specified
  using the [`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler) option,
  which can be used to individually determine the Content Type to used for each file passing through
  the Gulp stream.

  If a file has a file extension that is not matched by any of the Custom or Default File Extension
  Content Type Mappings and if no File Extension Content Type Handler Function is specified or the handler
  function does not specify a Content Type to use for the file, the contents of the file will be
  represented using a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer).

##### Returns

  \| `undefined`
  \| [`OptionValue`](../../../../Types/namespaces/ContentType/type-aliases/OptionValue.md)

#### Set Signature

```ts
set contentType(value): void;
```

Defined in: common/common-dependent.ts:268

Indicates whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
to represent the contents of the files passing through
the Gulp stream.

- `'string'`: Uses a `string` to represent the contents of each
  file passing through the Gulp stream.

  The character encoding used to convert between `string` and [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
  representations of the file contents is specified using the
  [`encoding`](../../BaseOptions/interfaces/StringContentOptions.md#encoding) option.

- `'buffer'`: Uses a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents of each
  file passing through the Gulp stream.

  Note that when working when binary data (e.g., data that has no meaning when converted to a `string`),
  the SrcOptions.encoding \`encoding\` option must typically be set to `false` when calling
  gulp.src \`gulp.src()\` at the beginning of the Gulp stream to ensure that the
  file contents are received and transformed in the proper format.

- `'auto'`: Automatically determines whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) for each
  individual file.

  By default, the [file extension](https://gulpjs.com/docs/en/api/vinyl) of the file is used to determine
  which [Content Type](../../../../Types/type-aliases/Contents.md) to use to represent its contents. If the file extension has
  a mapping in the [Default File Extension Content Type Map](../../BaseOptions/variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md),
  or if the file has no file extension, the Content Type defined in the map will be used for the file.

  [Custom File Extension Content Type Mappings](../../BaseOptions/type-aliases/FileExtensionContentTypeMap.md) can be provided
  using the [`fileExtensionContentTypes`](../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes) option,
  which will then be merged with the [Default File Extension Content Type Map](../../BaseOptions/variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md).

  A [File Extension Content Type Handler Function](../../BaseOptions/type-aliases/ContentTypeHandler.md) can also be specified
  using the [`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler) option,
  which can be used to individually determine the Content Type to used for each file passing through
  the Gulp stream.

  If a file has a file extension that is not matched by any of the Custom or Default File Extension
  Content Type Mappings and if no File Extension Content Type Handler Function is specified or the handler
  function does not specify a Content Type to use for the file, the contents of the file will be
  represented using a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer).

##### Default

```ts
'string'
```

##### See

[`encoding`](../../BaseOptions/interfaces/StringContentOptions.md#encoding)

##### Parameters

###### value

`undefined` | [`OptionValue`](../../../../Types/namespaces/ContentType/type-aliases/OptionValue.md)

##### Returns

`void`

Indicates whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
to represent the contents of the files passing through
the Gulp stream.

- `'string'`: Uses a `string` to represent the contents of each
  file passing through the Gulp stream.

  The character encoding used to convert between `string` and [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
  representations of the file contents is specified using the
  [`encoding`](../../BaseOptions/interfaces/StringContentOptions.md#encoding) option.

- `'buffer'`: Uses a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents of each
  file passing through the Gulp stream.

  Note that when working when binary data (e.g., data that has no meaning when converted to a `string`),
  the SrcOptions.encoding \`encoding\` option must typically be set to `false` when calling
  gulp.src \`gulp.src()\` at the beginning of the Gulp stream to ensure that the
  file contents are received and transformed in the proper format.

- `'auto'`: Automatically determines whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) for each
  individual file.

  By default, the [file extension](https://gulpjs.com/docs/en/api/vinyl) of the file is used to determine
  which [Content Type](../../../../Types/type-aliases/Contents.md) to use to represent its contents. If the file extension has
  a mapping in the [Default File Extension Content Type Map](../../BaseOptions/variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md),
  or if the file has no file extension, the Content Type defined in the map will be used for the file.

  [Custom File Extension Content Type Mappings](../../BaseOptions/type-aliases/FileExtensionContentTypeMap.md) can be provided
  using the [`fileExtensionContentTypes`](../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes) option,
  which will then be merged with the [Default File Extension Content Type Map](../../BaseOptions/variables/DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP.md).

  A [File Extension Content Type Handler Function](../../BaseOptions/type-aliases/ContentTypeHandler.md) can also be specified
  using the [`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler) option,
  which can be used to individually determine the Content Type to used for each file passing through
  the Gulp stream.

  If a file has a file extension that is not matched by any of the Custom or Default File Extension
  Content Type Mappings and if no File Extension Content Type Handler Function is specified or the handler
  function does not specify a Content Type to use for the file, the contents of the file will be
  represented using a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer).

#### Default

```ts
'string'
```

#### See

[`encoding`](../../BaseOptions/interfaces/StringContentOptions.md#encoding)

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`contentType`](../../../classes/TransformationOptionManager.md#contenttype)

***

### contentTypeHandler

#### Get Signature

```ts
get contentTypeHandler(): 
  | undefined
  | ContentTypeHandler;
```

Defined in: common/common-dependent.ts:278

A [function](../../BaseOptions/type-aliases/ContentTypeHandler.md) that will be used to determine whether
to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents of each file
from a Gulp stream being transformed.

##### Returns

  \| `undefined`
  \| [`ContentTypeHandler`](../../BaseOptions/type-aliases/ContentTypeHandler.md)

The handler function should return `'string'` to indicate that a
   `string` is to be used to represent the contents of `file` or
   `'buffer'` to indicate that a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) should be used.

   Returning `undefined` or nothing at all indicates that the
   default [Contents](../../../../Types/type-aliases/Contents.md) should be used, which is determined
   by the file extension of the `file`.

   If you only need to map [File Extensions](https://gulpjs.com/docs/en/api/vinyl)
   to specific [Content Types](../../../../Types/type-aliases/ContentType.md),
   see [`fileExtensionContentTypes`](#fileextensioncontenttypes).

   The handler function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the handler function will
   automatically be `await`ed.

#### Set Signature

```ts
set contentTypeHandler(value): void;
```

Defined in: common/common-dependent.ts:283

A [function](../../BaseOptions/type-aliases/ContentTypeHandler.md) that will be used to determine whether
to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) to represent the contents of each file
from a Gulp stream being transformed.

##### See

 - [ContentTypeHandler](../../BaseOptions/type-aliases/ContentTypeHandler.md)
 - [`fileExtensionContentTypes`](../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)

##### Parameters

###### value

`undefined` | [`ContentTypeHandler`](../../BaseOptions/type-aliases/ContentTypeHandler.md)

##### Returns

`void`

The handler function should return `'string'` to indicate that a
   `string` is to be used to represent the contents of `file` or
   `'buffer'` to indicate that a [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) should be used.

   Returning `undefined` or nothing at all indicates that the
   default [Contents](../../../../Types/type-aliases/Contents.md) should be used, which is determined
   by the file extension of the `file`.

   If you only need to map [File Extensions](https://gulpjs.com/docs/en/api/vinyl)
   to specific [Content Types](../../../../Types/type-aliases/ContentType.md),
   see [`fileExtensionContentTypes`](#fileextensioncontenttypes).

   The handler function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the handler function will
   automatically be `await`ed.

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`contentTypeHandler`](../../../classes/TransformationOptionManager.md#contenttypehandler)

***

### encoding

#### Get Signature

```ts
get encoding(): 
  | undefined
  | BufferEncoding;
```

Defined in: common/common-dependent.ts:293

The character encoding to use for files passing through the stream.

This encoding is **only** used when reading from and writing to files,
and it has *no effect* on the `string` values passed to or
retrieved from transformation functions. In other words, the `string`
values received from and passed to transformation functions will **always**
be in the default encoding type (e.g., `'utf-8'`) and will automatically
be converted to and from the desired encoding when necessary.

In general, the character encoding is only used when
the contents of the file being processed are being represented
using a `string`. That is, anytime the [`contentType`](../../BaseOptions/interfaces/StringContentOptions.md#contenttype) option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

##### Returns

  \| `undefined`
  \| [`BufferEncoding`](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/5e16e2c79558b7a3e0624bac842666bf2528198e/types/node/buffer.d.ts#L243)

#### Set Signature

```ts
set encoding(value): void;
```

Defined in: common/common-dependent.ts:298

The character encoding to use for files passing through the stream.

This encoding is **only** used when reading from and writing to files,
and it has *no effect* on the `string` values passed to or
retrieved from transformation functions. In other words, the `string`
values received from and passed to transformation functions will **always**
be in the default encoding type (e.g., `'utf-8'`) and will automatically
be converted to and from the desired encoding when necessary.

In general, the character encoding is only used when
the contents of the file being processed are being represented
using a `string`. That is, anytime the [`contentType`](../../BaseOptions/interfaces/StringContentOptions.md#contenttype) option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

##### Example

Consider setting the `encoding` option to `'base64'`:
```ts
{ encoding: 'base64' }
```

The file is expected to be encoded using Base64:
```txt
SGVsbG8sIFdvcmxkIQpGb28KQmFyQmF6
```

When reading from files passing through the stream, the contents of the files
will be decoded using the `'base64'` character encoding and converted into `'utf-8'`:
```txt
Hello, World!
Foo
Bar
Baz
```

When receiving file contents (e.g., through a transformation handler function),
as well as when passing data to transformation functions,
the `string` values will be in `utf-8`:
```ts
replace(
    // The target(s) should be utf-8 strings
    // (or a regular expression)
    ["Bar", "Baz"],
    (match) => {
        
        // The file/matched contents will be a utf-8 string as well 
        if (match.match.endsWith("r")) {
            // As should the `string` values being returned
            return "Foo Bar";
        }

        // As should the `string` values being returned
        return "Bar Baz";

    },
    { encoding: 'base64', limit: false }
)
```

When finally writing the transformed file contents to the file, the data will
then be encoded once again using the `'base64'` character encoding and written
to the file:
```txt
SGVsbG8sIFdvcmxkIQpGb28KRm9vIEJhckJhciBCYXo=
```

##### Default

```ts
'utf-8'
```

##### Parameters

###### value

`undefined` | [`BufferEncoding`](https://github.com/DefinitelyTyped/DefinitelyTyped/blob/5e16e2c79558b7a3e0624bac842666bf2528198e/types/node/buffer.d.ts#L243)

##### Returns

`void`

The character encoding to use for files passing through the stream.

This encoding is **only** used when reading from and writing to files,
and it has *no effect* on the `string` values passed to or
retrieved from transformation functions. In other words, the `string`
values received from and passed to transformation functions will **always**
be in the default encoding type (e.g., `'utf-8'`) and will automatically
be converted to and from the desired encoding when necessary.

In general, the character encoding is only used when
the contents of the file being processed are being represented
using a `string`. That is, anytime the [`contentType`](../../BaseOptions/interfaces/StringContentOptions.md#contenttype) option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

#### Example

Consider setting the `encoding` option to `'base64'`:
```ts
{ encoding: 'base64' }
```

The file is expected to be encoded using Base64:
```txt
SGVsbG8sIFdvcmxkIQpGb28KQmFyQmF6
```

When reading from files passing through the stream, the contents of the files
will be decoded using the `'base64'` character encoding and converted into `'utf-8'`:
```txt
Hello, World!
Foo
Bar
Baz
```

When receiving file contents (e.g., through a transformation handler function),
as well as when passing data to transformation functions,
the `string` values will be in `utf-8`:
```ts
replace(
    // The target(s) should be utf-8 strings
    // (or a regular expression)
    ["Bar", "Baz"],
    (match) => {
        
        // The file/matched contents will be a utf-8 string as well 
        if (match.match.endsWith("r")) {
            // As should the `string` values being returned
            return "Foo Bar";
        }

        // As should the `string` values being returned
        return "Bar Baz";

    },
    { encoding: 'base64', limit: false }
)
```

When finally writing the transformed file contents to the file, the data will
then be encoded once again using the `'base64'` character encoding and written
to the file:
```txt
SGVsbG8sIFdvcmxkIQpGb28KRm9vIEJhckJhciBCYXo=
```

#### Default

```ts
'utf-8'
```

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`encoding`](../../../classes/TransformationOptionManager.md#encoding)

***

### fileExtensionContentTypes

#### Get Signature

```ts
get fileExtensionContentTypes(): 
  | undefined
| Partial<Record<FileExtensionOption, ContentType>>;
```

Defined in: common/common-dependent.ts:308

A mapping of [file extensions](../../BaseOptions/type-aliases/FileExtension.md) to the corresponding
[ContentType](../../../../Types/type-aliases/ContentType.md) indicating whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
to represent the contents of files with the given file extension.

Files without a file extension are represented using an [empty string](../../BaseOptions/type-aliases/NoFileExtension.md).

Only applicable when the [`contentType`](../../BaseOptions/interfaces/BasicOptions.md#contenttype) option
is set to `'auto'`.

If you need more flexibility over how to represent the contents of different
types of files passing through the Gulp Stream, see [`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler).

##### Returns

  \| `undefined`
  \| [`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)\<[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)\<[`FileExtensionOption`](../../BaseOptions/type-aliases/FileExtensionOption.md), [`ContentType`](../../../../Types/type-aliases/ContentType.md)\>\>

#### Set Signature

```ts
set fileExtensionContentTypes(value): void;
```

Defined in: common/common-dependent.ts:313

A mapping of [file extensions](../../BaseOptions/type-aliases/FileExtension.md) to the corresponding
[ContentType](../../../../Types/type-aliases/ContentType.md) indicating whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
to represent the contents of files with the given file extension.

Files without a file extension are represented using an [empty string](../../BaseOptions/type-aliases/NoFileExtension.md).

Only applicable when the [`contentType`](../../BaseOptions/interfaces/BasicOptions.md#contenttype) option
is set to `'auto'`.

If you need more flexibility over how to represent the contents of different
types of files passing through the Gulp Stream, see [`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler).

##### See

[`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)

##### Parameters

###### value

`undefined` | [`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)\<[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)\<[`FileExtensionOption`](../../BaseOptions/type-aliases/FileExtensionOption.md), [`ContentType`](../../../../Types/type-aliases/ContentType.md)\>\>

##### Returns

`void`

A mapping of [file extensions](../../BaseOptions/type-aliases/FileExtension.md) to the corresponding
[ContentType](../../../../Types/type-aliases/ContentType.md) indicating whether to use a `string` or [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)
to represent the contents of files with the given file extension.

Files without a file extension are represented using an [empty string](../../BaseOptions/type-aliases/NoFileExtension.md).

Only applicable when the [`contentType`](../../BaseOptions/interfaces/BasicOptions.md#contenttype) option
is set to `'auto'`.

If you need more flexibility over how to represent the contents of different
types of files passing through the Gulp Stream, see [`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler).

#### See

[`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`fileExtensionContentTypes`](../../../classes/TransformationOptionManager.md#fileextensioncontenttypes)

***

### fileFilter

#### Get Signature

```ts
get fileFilter(): 
  | undefined
  | FileFilterFunction;
```

Defined in: common/common-dependent.ts:323

A [function](../../BaseOptions/type-aliases/FileFilterFunction.md) that will be used to filter out
files passing through the Gulp stream and conditionally apply transformations.

> [!IMPORTANT]
> Filtering out a file will cause it to be passed
> along through the stream *unmodified*, and it does **not**
> completely discard the file or cause it to be missing from the output.

##### Returns

  \| `undefined`
  \| [`FileFilterFunction`](../../BaseOptions/type-aliases/FileFilterFunction.md)

The filter function should return `true` to indicate
   that `file` should be transformed or return `false`
   to indicate that it should not.

   Returning `undefined` or nothing at all has the same
   effect as returning `true`.

   The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the filter function will
   automatically be `await`ed.

#### Set Signature

```ts
set fileFilter(value): void;
```

Defined in: common/common-dependent.ts:328

A [function](../../BaseOptions/type-aliases/FileFilterFunction.md) that will be used to filter out
files passing through the Gulp stream and conditionally apply transformations.

> [!IMPORTANT]
> Filtering out a file will cause it to be passed
> along through the stream *unmodified*, and it does **not**
> completely discard the file or cause it to be missing from the output.

##### See

[FileFilterFunction](../../BaseOptions/type-aliases/FileFilterFunction.md)

##### Parameters

###### value

`undefined` | [`FileFilterFunction`](../../BaseOptions/type-aliases/FileFilterFunction.md)

##### Returns

`void`

The filter function should return `true` to indicate
   that `file` should be transformed or return `false`
   to indicate that it should not.

   Returning `undefined` or nothing at all has the same
   effect as returning `true`.

   The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the filter function will
   automatically be `await`ed.

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`fileFilter`](../../../classes/TransformationOptionManager.md#filefilter)

***

### limit

#### Get Signature

```ts
get limit(): Limit;
```

Defined in: common/common-dependent.ts:338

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

##### Returns

[`Limit`](../../../../Types/type-aliases/Limit.md)

#### Set Signature

```ts
set limit(value): void;
```

Defined in: common/common-dependent.ts:343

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

##### Default

```ts
1
```

##### Parameters

###### value

[`Limit`](../../../../Types/type-aliases/Limit.md)

##### Returns

`void`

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

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`limit`](../../../classes/TransformationOptionManager.md#limit)

***

### matchFileLineEndings

#### Get Signature

```ts
get matchFileLineEndings(): undefined | boolean;
```

Defined in: common/common-dependent.ts:353

Indicates if the line endings of each file should
be matched by all transformed data.

When `true`, all Carriage Return (`\r`) and Line Feed (`\n`)
characters are replaced to match those of the file:
- If the file uses CRLF Line Endings (`\r\n`), all Line Feed
  characters in the transformed data that don't immediately
  follow a Carriage Return character will have a Carriage Return
  injected immediately before the Line Feed character before
  being applied to the file contents.
- If the file uses LF Line Endings (`\n`), all CRLF Sequences
  (`\r\n`) in the transformed data will be replaced with just the
  Line Feed character before being applied to the file contents.

Only applicable when the contents of the file being processed are being represented
using a `string`. That is, anytime the [`contentType`](../../BaseOptions/interfaces/StringContentOptions.md#contenttype) option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

##### Returns

`undefined` \| `boolean`

#### Set Signature

```ts
set matchFileLineEndings(value): void;
```

Defined in: common/common-dependent.ts:358

Indicates if the line endings of each file should
be matched by all transformed data.

When `true`, all Carriage Return (`\r`) and Line Feed (`\n`)
characters are replaced to match those of the file:
- If the file uses CRLF Line Endings (`\r\n`), all Line Feed
  characters in the transformed data that don't immediately
  follow a Carriage Return character will have a Carriage Return
  injected immediately before the Line Feed character before
  being applied to the file contents.
- If the file uses LF Line Endings (`\n`), all CRLF Sequences
  (`\r\n`) in the transformed data will be replaced with just the
  Line Feed character before being applied to the file contents.

Only applicable when the contents of the file being processed are being represented
using a `string`. That is, anytime the [`contentType`](../../BaseOptions/interfaces/StringContentOptions.md#contenttype) option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

##### Default

```ts
false
```

##### Parameters

###### value

`undefined` | `boolean`

##### Returns

`void`

Indicates if the line endings of each file should
be matched by all transformed data.

When `true`, all Carriage Return (`\r`) and Line Feed (`\n`)
characters are replaced to match those of the file:
- If the file uses CRLF Line Endings (`\r\n`), all Line Feed
  characters in the transformed data that don't immediately
  follow a Carriage Return character will have a Carriage Return
  injected immediately before the Line Feed character before
  being applied to the file contents.
- If the file uses LF Line Endings (`\n`), all CRLF Sequences
  (`\r\n`) in the transformed data will be replaced with just the
  Line Feed character before being applied to the file contents.

Only applicable when the contents of the file being processed are being represented
using a `string`. That is, anytime the [`contentType`](../../BaseOptions/interfaces/StringContentOptions.md#contenttype) option
is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
contents are determined to be represented using a `string`.

#### Default

```ts
false
```

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`matchFileLineEndings`](../../../classes/TransformationOptionManager.md#matchfilelineendings)

***

### matchFilter

#### Get Signature

```ts
get matchFilter(): 
  | undefined
| MatchFilterFunction<Contents, MatchTarget<Contents>>;
```

Defined in: common/common-dependent.ts:368

A [function](../../SearchOptions/type-aliases/MatchFilterFunction.md) responsible for filtering
out matching segments from the contents of one or more files passing
through the Gulp stream and conditionally applying transformations.

Note that filtering out a match will cause it to be passed
along through the stream *unmodified*, and it does **not**
completely discard the match or cause it to be missing from the output.

##### Returns

  \| `undefined`
  \| [`MatchFilterFunction`](../../SearchOptions/type-aliases/MatchFilterFunction.md)\<[`Contents`](../../../../Types/type-aliases/Contents.md), [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)\<[`Contents`](../../../../Types/type-aliases/Contents.md)\>\>

The filter function should return `true` to indicate
             that `match` should be transformed or return `false`
             to indicate that it should not.
             
             Returning `undefined` or nothing at all has the same
             effect as returning `true`.
             
             The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
             asynchronous work, in which case, the filter function will
             automatically be `await`ed.

#### Set Signature

```ts
set matchFilter(value): void;
```

Defined in: common/common-dependent.ts:373

A [function](../../SearchOptions/type-aliases/MatchFilterFunction.md) responsible for filtering
out matching segments from the contents of one or more files passing
through the Gulp stream and conditionally applying transformations.

Note that filtering out a match will cause it to be passed
along through the stream *unmodified*, and it does **not**
completely discard the match or cause it to be missing from the output.

##### Parameters

###### value

`undefined` | [`MatchFilterFunction`](../../SearchOptions/type-aliases/MatchFilterFunction.md)\<[`Contents`](../../../../Types/type-aliases/Contents.md), [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)\<[`Contents`](../../../../Types/type-aliases/Contents.md)\>\>

##### Returns

`void`

The filter function should return `true` to indicate
             that `match` should be transformed or return `false`
             to indicate that it should not.
             
             Returning `undefined` or nothing at all has the same
             effect as returning `true`.
             
             The filter function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
             asynchronous work, in which case, the filter function will
             automatically be `await`ed.

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`matchFilter`](../../../classes/TransformationOptionManager.md#matchfilter)

***

### maxChunkBufferSize

#### Get Signature

```ts
get maxChunkBufferSize(): undefined | number;
```

Defined in: common/common-dependent.ts:383

Limits the total size of the buffered chunks to the 
specified **number of bytes**.

If omitted, chunks received from the stream will be
buffered until the entire contents of the file
have been buffered.

##### Returns

`undefined` \| `number`

#### Set Signature

```ts
set maxChunkBufferSize(value): void;
```

Defined in: common/common-dependent.ts:388

Limits the total size of the buffered chunks to the 
specified **number of bytes**.

If omitted, chunks received from the stream will be
buffered until the entire contents of the file
have been buffered.

##### Parameters

###### value

`undefined` | `number`

##### Returns

`void`

Limits the total size of the buffered chunks to the 
specified **number of bytes**.

If omitted, chunks received from the stream will be
buffered until the entire contents of the file
have been buffered.

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`maxChunkBufferSize`](../../../classes/TransformationOptionManager.md#maxchunkbuffersize)

***

### maxChunkLength

#### Get Signature

```ts
get maxChunkLength(): undefined | number;
```

Defined in: common/common-dependent.ts:398

The *maximum* length of each chunk to be processed.

If combined with [`minChunkLength`](../../StreamingOptions/interfaces/LengthOptions.md#minchunklength),
the processed chunk will be of a length between `minChunklength` and `maxChunkLength`.
However, if only `maxChunkLength` is used, the processed chunks
will be permitted to be of any length less than or equal to `maxChunkLength`.

##### Returns

`undefined` \| `number`

#### Set Signature

```ts
set maxChunkLength(value): void;
```

Defined in: common/common-dependent.ts:403

The *maximum* length of each chunk to be processed.

If combined with [`minChunkLength`](../../StreamingOptions/interfaces/LengthOptions.md#minchunklength),
the processed chunk will be of a length between `minChunklength` and `maxChunkLength`.
However, if only `maxChunkLength` is used, the processed chunks
will be permitted to be of any length less than or equal to `maxChunkLength`.

##### See

[`minChunkLength`](../../StreamingOptions/interfaces/LengthOptions.md#minchunklength)

##### Parameters

###### value

`undefined` | `number`

##### Returns

`void`

The *maximum* length of each chunk to be processed.

If combined with [`minChunkLength`](../../StreamingOptions/interfaces/LengthOptions.md#minchunklength),
the processed chunk will be of a length between `minChunklength` and `maxChunkLength`.
However, if only `maxChunkLength` is used, the processed chunks
will be permitted to be of any length less than or equal to `maxChunkLength`.

#### See

[`minChunkLength`](../../StreamingOptions/interfaces/LengthOptions.md#minchunklength)

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`maxChunkLength`](../../../classes/TransformationOptionManager.md#maxchunklength)

***

### minChunkLength

#### Get Signature

```ts
get minChunkLength(): undefined | number;
```

Defined in: common/common-dependent.ts:413

The *minimum* length of each chunk to be processed.

If combined with [`maxChunkLength`](../../StreamingOptions/interfaces/LengthOptions.md#maxchunklength),
the processed chunk will be of a length between `minChunklength` and `maxChunkLength`.
However, if only `minChunkLength` is used, the processed chunks
will be permitted to be of any length greater than or equal to `minChunkLength`.

##### Returns

`undefined` \| `number`

#### Set Signature

```ts
set minChunkLength(value): void;
```

Defined in: common/common-dependent.ts:418

The *minimum* length of each chunk to be processed.

If combined with [`maxChunkLength`](../../StreamingOptions/interfaces/LengthOptions.md#maxchunklength),
the processed chunk will be of a length between `minChunklength` and `maxChunkLength`.
However, if only `minChunkLength` is used, the processed chunks
will be permitted to be of any length greater than or equal to `minChunkLength`.

##### See

[`maxChunkLength`](../../StreamingOptions/interfaces/LengthOptions.md#maxchunklength)

##### Parameters

###### value

`undefined` | `number`

##### Returns

`void`

The *minimum* length of each chunk to be processed.

If combined with [`maxChunkLength`](../../StreamingOptions/interfaces/LengthOptions.md#maxchunklength),
the processed chunk will be of a length between `minChunklength` and `maxChunkLength`.
However, if only `minChunkLength` is used, the processed chunks
will be permitted to be of any length greater than or equal to `minChunkLength`.

#### See

[`maxChunkLength`](../../StreamingOptions/interfaces/LengthOptions.md#maxchunklength)

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`minChunkLength`](../../../classes/TransformationOptionManager.md#minchunklength)

***

### optionOverrides

#### Get Signature

```ts
get optionOverrides(): 
  | undefined
| OptionOverridesHandler<AllTransformationOptions>;
```

Defined in: common/common-dependent.ts:428

A handler function responsible for overriding one
or more [transformation options](../../BaseOptions/type-aliases/OverriddenOptions.md)
for specific files from the Gulp stream being transformed.

While [most transformation options are supported](../../BaseOptions/type-aliases/OverriddenOptions.md),
the following options are *not* supported and cannot be overridden:
- [`contentType`](../../BaseOptions/interfaces/BasicOptions.md#contenttype)
- [`fileFilter`](../../BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
- [`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
- [`fileExtensionContentTypes`](../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
- `optionOverrides`

##### Returns

  \| `undefined`
  \| [`OptionOverridesHandler`](../../BaseOptions/type-aliases/OptionOverridesHandler.md)\<[`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)\>

The handler function should return an object containing
   the [transformation options](../../BaseOptions/type-aliases/OverriddenOptions.md) to
   use for the current `file` being transformed only.

   Any options not specified in the returned object will use the
   values passed to the transformation function or fall
   back to the default values.

   Returning `null`, `undefined`, or nothing at all indicates that the
   transformation options passed to the transformation function
   should be used for the current `file` being transformed.

   The handler function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the handler function will
   automatically be `await`ed.

#### Set Signature

```ts
set optionOverrides(value): void;
```

Defined in: common/common-dependent.ts:433

A handler function responsible for overriding one
or more [transformation options](../../BaseOptions/type-aliases/OverriddenOptions.md)
for specific files from the Gulp stream being transformed.

While [most transformation options are supported](../../BaseOptions/type-aliases/OverriddenOptions.md),
the following options are *not* supported and cannot be overridden:
- [`contentType`](../../BaseOptions/interfaces/BasicOptions.md#contenttype)
- [`fileFilter`](../../BaseOptions/namespaces/FileFilterFunction/interfaces/MethodInterface.md#filefilter)
- [`contentTypeHandler`](../../BaseOptions/namespaces/ContentTypeHandler/interfaces/MethodInterface.md#contenttypehandler)
- [`fileExtensionContentTypes`](../../BaseOptions/interfaces/AutomaticContentTypeOptions.md#fileextensioncontenttypes)
- `optionOverrides`

##### Parameters

###### value

`undefined` | [`OptionOverridesHandler`](../../BaseOptions/type-aliases/OptionOverridesHandler.md)\<[`AllTransformationOptions`](../../../interfaces/AllTransformationOptions.md)\>

##### Returns

`void`

The handler function should return an object containing
   the [transformation options](../../BaseOptions/type-aliases/OverriddenOptions.md) to
   use for the current `file` being transformed only.

   Any options not specified in the returned object will use the
   values passed to the transformation function or fall
   back to the default values.

   Returning `null`, `undefined`, or nothing at all indicates that the
   transformation options passed to the transformation function
   should be used for the current `file` being transformed.

   The handler function may also return a [Promise](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise) to perform
   asynchronous work, in which case, the handler function will
   automatically be `await`ed.

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`optionOverrides`](../../../classes/TransformationOptionManager.md#optionoverrides)

***

### errorReportingLevel

#### Get Signature

```ts
get errorReportingLevel(): 
  | undefined
  | ErrorReportingLevel;
```

Defined in: common/common-dependent.ts:443

Indicates the level of error reporting that should occur
when performing file transformations:

- `'lax'`: Only fatal exceptions will be thrown.
  All non-fatal errors will be suppressed.

- `'moderate'`: Non-fatal errors will be printed to [stderr](https://nodejs.org/docs/latest/api/process.html#processstderr)
  as a *warning*. Fatal exceptions will still be thrown as expected.

- `'strict'`: All exceptions and errors will be thrown.

It is generally recommended to use `'moderate'` or `'strict'`
to catch subtle bugs that prevent transformations from
working the way you expect it to. However, you may need to 
occassionally use `'lax'` in certain situations, particularly
when passing the same options object to different types of transformations
in order to prevent unnecessary warnings or errors.

## Option Validations
In addition to specifying the level of error reporting, this value
also specifies how the options passed to transformation functions
should be [validated](../../../functions/validateOptions.md) before performing
the corresponding transformation:

- `'lax'`: Only perform required validations and completely
  skip all optional checks.

- `'moderate'`: Performs both required and optional validation
  checks but only reports failing optional checks as *warnings*
  that do not prevent the transformation from being performed.

- `'strict'`: Performs both required and optional validation
  checks, throwing an error and preventing the transformation
  from being performed if any of them fail.

There are two main types of validation checks
that are performed on transformation options:

- *Required* validations are checks that must always be run
  on the transformation options to ensure that the transformation
  behaves properly. These primarily include basic type checks.

- *Optional* validations are checks that are not necessary to
  ensure that the transformation behaves properly but can be
  useful for catching subtle bugs and ensuring the transformation
  works as you expect it to. These include making sure the specified
  options are supported by the designated transformation and
  checking for incompatible option values.

##### Returns

  \| `undefined`
  \| [`ErrorReportingLevel`](../../BaseOptions/type-aliases/ErrorReportingLevel.md)

#### Set Signature

```ts
set errorReportingLevel(value): void;
```

Defined in: common/common-dependent.ts:448

Indicates the level of error reporting that should occur
when performing file transformations:

- `'lax'`: Only fatal exceptions will be thrown.
  All non-fatal errors will be suppressed.

- `'moderate'`: Non-fatal errors will be printed to [stderr](https://nodejs.org/docs/latest/api/process.html#processstderr)
  as a *warning*. Fatal exceptions will still be thrown as expected.

- `'strict'`: All exceptions and errors will be thrown.

It is generally recommended to use `'moderate'` or `'strict'`
to catch subtle bugs that prevent transformations from
working the way you expect it to. However, you may need to 
occassionally use `'lax'` in certain situations, particularly
when passing the same options object to different types of transformations
in order to prevent unnecessary warnings or errors.

## Option Validations
In addition to specifying the level of error reporting, this value
also specifies how the options passed to transformation functions
should be [validated](../../../functions/validateOptions.md) before performing
the corresponding transformation:

- `'lax'`: Only perform required validations and completely
  skip all optional checks.

- `'moderate'`: Performs both required and optional validation
  checks but only reports failing optional checks as *warnings*
  that do not prevent the transformation from being performed.

- `'strict'`: Performs both required and optional validation
  checks, throwing an error and preventing the transformation
  from being performed if any of them fail.

There are two main types of validation checks
that are performed on transformation options:

- *Required* validations are checks that must always be run
  on the transformation options to ensure that the transformation
  behaves properly. These primarily include basic type checks.

- *Optional* validations are checks that are not necessary to
  ensure that the transformation behaves properly but can be
  useful for catching subtle bugs and ensuring the transformation
  works as you expect it to. These include making sure the specified
  options are supported by the designated transformation and
  checking for incompatible option values.

##### Default

```ts
'lax'
```

##### Parameters

###### value

`undefined` | [`ErrorReportingLevel`](../../BaseOptions/type-aliases/ErrorReportingLevel.md)

##### Returns

`void`

Indicates the level of error reporting that should occur
when performing file transformations:

- `'lax'`: Only fatal exceptions will be thrown.
  All non-fatal errors will be suppressed.

- `'moderate'`: Non-fatal errors will be printed to [stderr](https://nodejs.org/docs/latest/api/process.html#processstderr)
  as a *warning*. Fatal exceptions will still be thrown as expected.

- `'strict'`: All exceptions and errors will be thrown.

It is generally recommended to use `'moderate'` or `'strict'`
to catch subtle bugs that prevent transformations from
working the way you expect it to. However, you may need to 
occassionally use `'lax'` in certain situations, particularly
when passing the same options object to different types of transformations
in order to prevent unnecessary warnings or errors.

## Option Validations
In addition to specifying the level of error reporting, this value
also specifies how the options passed to transformation functions
should be [validated](../../../functions/validateOptions.md) before performing
the corresponding transformation:

- `'lax'`: Only perform required validations and completely
  skip all optional checks.

- `'moderate'`: Performs both required and optional validation
  checks but only reports failing optional checks as *warnings*
  that do not prevent the transformation from being performed.

- `'strict'`: Performs both required and optional validation
  checks, throwing an error and preventing the transformation
  from being performed if any of them fail.

There are two main types of validation checks
that are performed on transformation options:

- *Required* validations are checks that must always be run
  on the transformation options to ensure that the transformation
  behaves properly. These primarily include basic type checks.

- *Optional* validations are checks that are not necessary to
  ensure that the transformation behaves properly but can be
  useful for catching subtle bugs and ensuring the transformation
  works as you expect it to. These include making sure the specified
  options are supported by the designated transformation and
  checking for incompatible option values.

#### Default

```ts
'lax'
```

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`errorReportingLevel`](../../../classes/TransformationOptionManager.md#errorreportinglevel)

***

### requiredChunkContents

#### Get Signature

```ts
get requiredChunkContents(): 
  | undefined
  | MatchTarget;
```

Defined in: common/common-dependent.ts:458

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to a required segment within each chunk to be processed.

Can be combined with [`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart)
and/or [`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend).

##### Returns

  \| `undefined`
  \| [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)

#### Set Signature

```ts
set requiredChunkContents(value): void;
```

Defined in: common/common-dependent.ts:463

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to a required segment within each chunk to be processed.

Can be combined with [`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart)
and/or [`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend).

##### See

 - [`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart)
 - [`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend)

##### Parameters

###### value

`undefined` | [`MatchTarget`](../../../../Types/type-aliases/MatchTarget.md)

##### Returns

`void`

A [`string`, `Buffer`, or regular expression](../../../../Types/type-aliases/MatchTarget.md)
corresponding to a required segment within each chunk to be processed.

Can be combined with [`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart)
and/or [`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend).

#### See

 - [`chunkStart`](../../StreamingOptions/interfaces/ContentOptions.md#chunkstart)
 - [`chunkEnd`](../../StreamingOptions/interfaces/ContentOptions.md#chunkend)

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`requiredChunkContents`](../../../classes/TransformationOptionManager.md#requiredchunkcontents)

***

### searchFromEnd

#### Get Signature

```ts
get searchFromEnd(): undefined | boolean;
```

Defined in: common/common-dependent.ts:473

Indicates if the transformation should search for
matching sequences of characters or bytes starting from the *end* of
the contents of the file, rather than starting from the *front*.

##### Returns

`undefined` \| `boolean`

#### Set Signature

```ts
set searchFromEnd(value): void;
```

Defined in: common/common-dependent.ts:478

Indicates if the transformation should search for
matching sequences of characters or bytes starting from the *end* of
the contents of the file, rather than starting from the *front*.

##### Default

```ts
false
```

##### Parameters

###### value

`undefined` | `boolean`

##### Returns

`void`

Indicates if the transformation should search for
matching sequences of characters or bytes starting from the *end* of
the contents of the file, rather than starting from the *front*.

#### Default

```ts
false
```

#### Inherited from

[`TransformationOptionManager`](../../../classes/TransformationOptionManager.md).[`searchFromEnd`](../../../classes/TransformationOptionManager.md#searchfromend)
