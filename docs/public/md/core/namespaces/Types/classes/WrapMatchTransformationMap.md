[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / WrapMatchTransformationMap

# Class: WrapMatchTransformationMap\<ContentsT\>

Defined in: common/public-dependent.ts:2220

A [Map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map) of [MatchTarget](../type-aliases/MatchTarget.md)s to the corresponding
[data](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)
used when performing a [wrapping transformation](../../../interfaces/wrapSelection.md).

Note that the order of the map entries is **not** important,
and matching segments are always transformed in the order they are encountered
within the contents of each individual file passing through the Gulp stream,
regardless of which [MatchTarget](../type-aliases/MatchTarget.md) matched them
(unless the [`searchFromEnd`](../../Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#searchfromend) option is used,
in which case, the matching segments are transformed in the order they are encountered
starting from the *end* of the file contents and working backward).

## Template

The type of the [MatchTarget](../type-aliases/MatchTarget.md)s in the map.

## Template

The type of the [transformation data](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md).

## See

[MatchTransformationMap](MatchTransformationMap.md)

## Extends

- `AbstractMatchTransformationMap`\<`ContentsT`, 
  \| [`TransformationData`](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)\<`ContentsT`\>
  \| [`WrapContentsArray`](../namespaces/WrapMatchTransformationMap/type-aliases/WrapContentsArray.md)\<`ContentsT`\>\>

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../type-aliases/Contents.md) = [`Contents`](../type-aliases/Contents.md)

The type of the [Contents](../type-aliases/Contents.md) being used in the map.

## Constructors

### Constructor

```ts
new WrapMatchTransformationMap<ContentsT>(): WrapMatchTransformationMap<ContentsT>;
```

Defined in: common/public-dependent.ts:2224

#### Returns

`WrapMatchTransformationMap`\<`ContentsT`\>

#### Overrides

```ts
AbstractMatchTransformationMap<ContentsT, MatchTransformationMap.TransformationData<ContentsT> | WrapMatchTransformationMap.WrapContentsArray<ContentsT>>.constructor
```

### Constructor

```ts
new WrapMatchTransformationMap<ContentsT>(entries?): WrapMatchTransformationMap<ContentsT>;
```

Defined in: common/public-dependent.ts:2225

#### Parameters

##### entries?

`null` | readonly readonly \[[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>,
\| [`InsertedContents`](../type-aliases/InsertedContents.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>
\| [`WrapContentsArray`](../namespaces/WrapMatchTransformationMap/type-aliases/WrapContentsArray.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>\>\][]

#### Returns

`WrapMatchTransformationMap`\<`ContentsT`\>

#### Overrides

```ts
AbstractMatchTransformationMap<ContentsT, MatchTransformationMap.TransformationData<ContentsT> | WrapMatchTransformationMap.WrapContentsArray<ContentsT>>.constructor
```

### Constructor

```ts
new WrapMatchTransformationMap<ContentsT>(iterable?): WrapMatchTransformationMap<ContentsT>;
```

Defined in: common/public-dependent.ts:2226

#### Parameters

##### iterable?

`null` | [`Iterable`](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#iterable-interface)\<readonly \[[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>,
\| [`InsertedContents`](../type-aliases/InsertedContents.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>
\| [`WrapContentsArray`](../namespaces/WrapMatchTransformationMap/type-aliases/WrapContentsArray.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>\>\], `any`, `any`\>

#### Returns

`WrapMatchTransformationMap`\<`ContentsT`\>

#### Overrides

```ts
AbstractMatchTransformationMap<ContentsT, MatchTransformationMap.TransformationData<ContentsT> | WrapMatchTransformationMap.WrapContentsArray<ContentsT>>.constructor
```

## Map Entries

### entry()

#### Call Signature

```ts
static entry<TargetT>(target, data): readonly [TargetT, string];
```

Defined in: common/public-dependent.ts:2261

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>

##### Parameters

###### target

`TargetT`

###### data

`string`

##### Returns

readonly \[`TargetT`, `string`\]

##### Overrides

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(target, data): readonly [TargetT, ContentMatcherFunction<string, MatchTarget<string>>];
```

Defined in: common/public-dependent.ts:2265

Generate a new entry for a map of [MatchTarget](../type-aliases/MatchTarget.md)s to
the corresponding [data](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)
used when performing the transformation.

It is strongly recommended to use this static method rather
than directly passing an array representing the map entry,
as this method provides stronger and more useful typings.

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>

The type of the `target` argument.

##### Parameters

###### target

`TargetT`

The [MatchTarget](../type-aliases/MatchTarget.md) being mapped.

###### data

`ContentMatcherFunction`\<`string`, `TargetT`\>

The ContentMatcherFunction transformation handler function
                     that `target` is being mapped to.

##### Returns

readonly \[`TargetT`, `ContentMatcherFunction`\<`string`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>\>\]

An array representing the new map entry.

##### Overrides

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(
   target, 
   before, 
   after?): readonly [TargetT, [string, string?]];
```

Defined in: common/public-dependent.ts:2269

Generate a new entry for a map of [MatchTarget](../type-aliases/MatchTarget.md)s to
the corresponding [data](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)
used when performing the transformation.

It is strongly recommended to use this static method rather
than directly passing an array representing the map entry,
as this method provides stronger and more useful typings.

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>

The type of the `target` argument.

##### Parameters

###### target

`TargetT`

The [MatchTarget](../type-aliases/MatchTarget.md) being mapped.

###### before

`string`

###### after?

`string`

##### Returns

readonly \[`TargetT`, \[`string`, `string`?\]\]

An array representing the new map entry.

##### Overrides

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(
   target, 
   before, 
   after?): readonly [TargetT, [ContentMatcherFunction<string, MatchTarget<string>>, string?]];
```

Defined in: common/public-dependent.ts:2274

Generate a new entry for a map of [MatchTarget](../type-aliases/MatchTarget.md)s to
the corresponding [data](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)
used when performing the transformation.

It is strongly recommended to use this static method rather
than directly passing an array representing the map entry,
as this method provides stronger and more useful typings.

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>

The type of the `target` argument.

##### Parameters

###### target

`TargetT`

The [MatchTarget](../type-aliases/MatchTarget.md) being mapped.

###### before

`ContentMatcherFunction`\<`string`, `TargetT`\>

###### after?

`string`

##### Returns

readonly \[`TargetT`, \[`ContentMatcherFunction`\<`string`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>\>, `string`?\]\]

An array representing the new map entry.

##### Overrides

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(
   target, 
   before, 
   after?): readonly [TargetT, [string, ContentMatcherFunction<string, MatchTarget<string>>?]];
```

Defined in: common/public-dependent.ts:2279

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>

##### Parameters

###### target

`TargetT`

###### before

`string`

###### after?

`ContentMatcherFunction`\<`string`, `TargetT`\>

##### Returns

readonly \[`TargetT`, \[`string`, `ContentMatcherFunction`\<`string`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>\>?\]\]

##### Overrides

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(
   target, 
   before, 
   after?): readonly [TargetT, [ContentMatcherFunction<string, MatchTarget<string>>, ContentMatcherFunction<string, MatchTarget<string>>?]];
```

Defined in: common/public-dependent.ts:2284

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>

##### Parameters

###### target

`TargetT`

###### before

`ContentMatcherFunction`\<`string`, `TargetT`\>

###### after?

`ContentMatcherFunction`\<`string`, `TargetT`\>

##### Returns

readonly \[`TargetT`, \[`ContentMatcherFunction`\<`string`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>\>, `ContentMatcherFunction`\<`string`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>\>?\]\]

##### Overrides

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(target, data): readonly [TargetT, Buffer<ArrayBufferLike>];
```

Defined in: common/public-dependent.ts:2290

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>

##### Parameters

###### target

`TargetT`

###### data

[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)

##### Returns

readonly \[`TargetT`, [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\]

##### Overrides

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(target, data): readonly [TargetT, ContentMatcherFunction<Buffer<ArrayBufferLike>, MatchTarget<Buffer<ArrayBufferLike>>>];
```

Defined in: common/public-dependent.ts:2294

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>

##### Parameters

###### target

`TargetT`

###### data

`ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, `TargetT`\>

##### Returns

readonly \[`TargetT`, `ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>\>\]

##### Overrides

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(
   target, 
   before, 
   after?): readonly [TargetT, [Buffer<ArrayBufferLike>, Buffer<ArrayBufferLike>?]];
```

Defined in: common/public-dependent.ts:2298

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>

##### Parameters

###### target

`TargetT`

###### before

[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)

###### after?

[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>

##### Returns

readonly \[`TargetT`, \[[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>?\]\]

##### Overrides

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(
   target, 
   before, 
   after?): readonly [TargetT, [ContentMatcherFunction<Buffer<ArrayBufferLike>, MatchTarget<Buffer<ArrayBufferLike>>>, Buffer<ArrayBufferLike>?]];
```

Defined in: common/public-dependent.ts:2303

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>

##### Parameters

###### target

`TargetT`

###### before

`ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, `TargetT`\>

###### after?

[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>

##### Returns

readonly \[`TargetT`, \[`ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>\>, [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>?\]\]

##### Overrides

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(
   target, 
   before, 
   after?): readonly [TargetT, [Buffer<ArrayBufferLike>, ContentMatcherFunction<Buffer<ArrayBufferLike>, MatchTarget<Buffer<ArrayBufferLike>>>?]];
```

Defined in: common/public-dependent.ts:2308

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>

##### Parameters

###### target

`TargetT`

###### before

[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)

###### after?

`ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, `TargetT`\>

##### Returns

readonly \[`TargetT`, \[[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, `ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>\>?\]\]

##### Overrides

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(
   target, 
   before, 
   after?): readonly [TargetT, [ContentMatcherFunction<Buffer<ArrayBufferLike>, MatchTarget<Buffer<ArrayBufferLike>>>, ContentMatcherFunction<Buffer<ArrayBufferLike>, MatchTarget<Buffer<ArrayBufferLike>>>?]];
```

Defined in: common/public-dependent.ts:2313

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>

##### Parameters

###### target

`TargetT`

###### before

`ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, `TargetT`\>

###### after?

`ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, `TargetT`\>

##### Returns

readonly \[`TargetT`, \[`ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>\>, `ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>\>?\]\]

##### Overrides

```ts
AbstractMatchTransformationMap.entry
```

***

### size

```ts
size: number;
```

Defined in: common/public-dependent.ts:1632

#### Inherit Doc

#### Inherited from

```ts
AbstractMatchTransformationMap.size
```

***

### has()

```ts
has(key): boolean;
```

Defined in: common/public-dependent.ts:1858

#### Parameters

##### key

[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

#### Returns

`boolean`

#### Inherit Doc

#### Inherited from

```ts
AbstractMatchTransformationMap.has
```

***

### get()

```ts
get<K>(key): 
  | undefined
  | TransformationData<ContentsT, K>
| WrapContentsArray<ContentsT, K>;
```

Defined in: common/public-dependent.ts:2328

#### Type Parameters

##### K

`K` *extends* 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`Contents`](../type-aliases/Contents.md)
  \| [`TargetList`](../namespaces/MatchTarget/type-aliases/TargetList.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

#### Parameters

##### key

`K`

#### Returns

  \| `undefined`
  \| [`TransformationData`](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)\<`ContentsT`, `K`\>
  \| [`WrapContentsArray`](../namespaces/WrapMatchTransformationMap/type-aliases/WrapContentsArray.md)\<`ContentsT`, `K`\>

#### Inherit Doc

#### Overrides

```ts
AbstractMatchTransformationMap.get
```

## Map Entry Iteration

### entries()

```ts
entries(): MapIterator<[MatchTarget<BaseContents<ContentsT>>, 
  | TransformationData<ContentsT, MatchTarget<BaseContents<ContentsT>>>
| WrapContentsArray<ContentsT, MatchTarget<BaseContents<ContentsT>>>]>;
```

Defined in: common/public-dependent.ts:1796

#### Returns

`MapIterator`\<\[[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>, 
  \| [`TransformationData`](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)\<`ContentsT`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>
  \| [`WrapContentsArray`](../namespaces/WrapMatchTransformationMap/type-aliases/WrapContentsArray.md)\<`ContentsT`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>\]\>

#### Inherit Doc

#### Inherited from

```ts
AbstractMatchTransformationMap.entries
```

***

### keys()

```ts
keys(): MapIterator<MatchTarget<BaseContents<ContentsT>>>;
```

Defined in: common/public-dependent.ts:1805

#### Returns

`MapIterator`\<[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>

#### Inherit Doc

#### Inherited from

```ts
AbstractMatchTransformationMap.keys
```

***

### values()

```ts
values(): MapIterator<
  | TransformationData<ContentsT, MatchTarget<BaseContents<ContentsT>>>
| WrapContentsArray<ContentsT, MatchTarget<BaseContents<ContentsT>>>>;
```

Defined in: common/public-dependent.ts:1814

#### Returns

`MapIterator`\<
  \| [`TransformationData`](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)\<`ContentsT`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>
  \| [`WrapContentsArray`](../namespaces/WrapMatchTransformationMap/type-aliases/WrapContentsArray.md)\<`ContentsT`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>\>

#### Inherit Doc

#### Inherited from

```ts
AbstractMatchTransformationMap.values
```

***

### \[iterator\]()

```ts
iterator: MapIterator<[MatchTarget<BaseContents<ContentsT>>, 
  | TransformationData<ContentsT, MatchTarget<BaseContents<ContentsT>>>
| WrapContentsArray<ContentsT, MatchTarget<BaseContents<ContentsT>>>]>;
```

Defined in: common/public-dependent.ts:1839

#### Returns

`MapIterator`\<\[[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>, 
  \| [`TransformationData`](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)\<`ContentsT`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>
  \| [`WrapContentsArray`](../namespaces/WrapMatchTransformationMap/type-aliases/WrapContentsArray.md)\<`ContentsT`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>\]\>

#### Inherit Doc

#### Inherited from

```ts
AbstractMatchTransformationMap.[iterator]
```

***

### forEach()

```ts
forEach<K>(callbackfn, thisArg?): void;
```

Defined in: common/public-dependent.ts:2345

#### Type Parameters

##### K

`K` *extends* 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`Contents`](../type-aliases/Contents.md)
  \| [`TargetList`](../namespaces/MatchTarget/type-aliases/TargetList.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

#### Parameters

##### callbackfn

(`value`, `key`, `map`) => `void`

##### thisArg?

`any`

#### Returns

`void`

#### Inherit Doc

#### Overrides

```ts
AbstractMatchTransformationMap.forEach
```

## Map Management

### clear()

```ts
clear(): void;
```

Defined in: common/public-dependent.ts:1768

#### Returns

`void`

#### Inherited from

```ts
AbstractMatchTransformationMap.clear
```

***

### delete()

```ts
delete(key): boolean;
```

Defined in: common/public-dependent.ts:1777

#### Parameters

##### key

[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

#### Returns

`boolean`

#### Inherit Doc

#### Inherited from

```ts
AbstractMatchTransformationMap.delete
```

***

### set()

```ts
set<K>(key, value): this;
```

Defined in: common/public-dependent.ts:2336

#### Type Parameters

##### K

`K` *extends* 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`Contents`](../type-aliases/Contents.md)
  \| [`TargetList`](../namespaces/MatchTarget/type-aliases/TargetList.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, 
  \| [`RegExp`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp)
  \| [`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>

#### Parameters

##### key

`K`

##### value

[`TransformationData`](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)\<`ContentsT`, `K`\> | [`WrapContentsArray`](../namespaces/WrapMatchTransformationMap/type-aliases/WrapContentsArray.md)\<`ContentsT`, `K`\>

#### Returns

`this`

#### Overrides

```ts
AbstractMatchTransformationMap.set
```

## Other Members

### createMap()

#### Call Signature

```ts
static createMap(): MatchTransformationMap;
```

Defined in: common/public-dependent.ts:2242

##### Returns

[`MatchTransformationMap`](MatchTransformationMap.md)

#### Call Signature

```ts
static createMap(entries?): WrapMatchTransformationMap<string>;
```

Defined in: common/public-dependent.ts:2243

##### Parameters

###### entries?

`null` | readonly readonly \[[`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>,
\| `string`
\| `ContentMatcherFunction`\<`string`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>\>
\| [`WrapContentsArray`](../namespaces/WrapMatchTransformationMap/type-aliases/WrapContentsArray.md)\<`string`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>\>\][]

##### Returns

`WrapMatchTransformationMap`\<`string`\>

#### Call Signature

```ts
static createMap(entries?): WrapMatchTransformationMap<Buffer<ArrayBufferLike>>;
```

Defined in: common/public-dependent.ts:2244

##### Parameters

###### entries?

`null` | readonly readonly \[[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>,
\| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>
\| `ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>\>
\| [`WrapContentsArray`](../namespaces/WrapMatchTransformationMap/type-aliases/WrapContentsArray.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>\>\][]

##### Returns

`WrapMatchTransformationMap`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>

#### Call Signature

```ts
static createMap(iterable?): WrapMatchTransformationMap<string>;
```

Defined in: common/public-dependent.ts:2245

##### Parameters

###### iterable?

`null` | [`Iterable`](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#iterable-interface)\<readonly \[[`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>,
\| `string`
\| `ContentMatcherFunction`\<`string`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>\>
\| [`WrapContentsArray`](../namespaces/WrapMatchTransformationMap/type-aliases/WrapContentsArray.md)\<`string`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>\>\], `any`, `any`\>

##### Returns

`WrapMatchTransformationMap`\<`string`\>

#### Call Signature

```ts
static createMap(iterable?): WrapMatchTransformationMap<Buffer<ArrayBufferLike>>;
```

Defined in: common/public-dependent.ts:2246

##### Parameters

###### iterable?

`null` | [`Iterable`](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#iterable-interface)\<readonly \[[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>,
\| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>
\| `ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>\>
\| [`WrapContentsArray`](../namespaces/WrapMatchTransformationMap/type-aliases/WrapContentsArray.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>\>\], `any`, `any`\>

##### Returns

`WrapMatchTransformationMap`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>

***

### \[species\]

```ts
readonly static [species]: MapConstructor;
```

Defined in: ../node\_modules/typescript/lib/lib.es2015.symbol.wellknown.d.ts:319

#### Inherited from

```ts
AbstractMatchTransformationMap.[species]
```

***

### groupBy()

```ts
static groupBy<K, T>(items, keySelector): Map<K, T[]>;
```

Defined in: ../node\_modules/typescript/lib/lib.es2024.collection.d.ts:25

Groups members of an iterable according to the return value of the passed callback.

#### Type Parameters

##### K

`K`

##### T

`T`

#### Parameters

##### items

[`Iterable`](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#iterable-interface)\<`T`\>

An iterable.

##### keySelector

(`item`, `index`) => `K`

A callback which will be invoked for each item in items.

#### Returns

[`Map`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map)\<`K`, `T`[]\>

#### Inherited from

```ts
AbstractMatchTransformationMap.groupBy
```

***

### \[toStringTag\]

```ts
readonly [toStringTag]: string;
```

Defined in: ../node\_modules/typescript/lib/lib.es2015.symbol.wellknown.d.ts:137

#### Inherited from

```ts
AbstractMatchTransformationMap.[toStringTag]
```
