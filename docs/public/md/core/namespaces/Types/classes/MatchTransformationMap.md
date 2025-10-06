[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Types](../README.md) / MatchTransformationMap

# Class: MatchTransformationMap\<ContentsT\>

Defined in: common/public-dependent.ts:1936

A [Map](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map) of [MatchTarget](../type-aliases/MatchTarget.md)s to
the corresponding [data](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)
used when performing the transformation.

Note that the order of the map entries is **not** important,
and matching segments are always transformed in the order they are encountered
within the contents of each individual file passing through the Gulp stream,
regardless of which [MatchTarget](../type-aliases/MatchTarget.md) matched them
(unless the [`searchFromEnd`](../../Configuration/namespaces/SearchOptions/interfaces/BasicOptions.md#searchfromend) option is used,
in which case, the matching segments are transformed in the order they are encountered
starting from the *end* of the file contents and working backward).

If a match target matches the same sequence of characters or bytes in the same
file more than once, all of the subsequent duplicate matches will **not** be 
transformed. If the [`errorReportingLevel`](../../Configuration/namespaces/BaseOptions/interfaces/BasicOptions.md#errorreportinglevel)
option is set to `'moderate'` or `'strict'`, a warning or error will also be
printed to the console or thrown, respectively. If you are running into this
issue, you may be able to work around it by piping the Gulp stream to the
desired transformation multiple times. E.g.,
```ts
// Replace this:
// (Recommended Pattern)
pipeline(
    gulp.src("src/foobar.txt"),
    replace(new Map([ ["bar", "ar"], ["ar", "ah"] ]), { limit: false }),
    gulp.dest("dist")
);
// (Classic Gulp Pattern)
gulp.src("src/foobar.txt")
    .pipe(replace(new Map([ ["bar", "ar"], ["ar", "ah"] ]), { limit: false }))
    .pipe(gulp.dest("dist"))

// ...with this:
// (Recommended Pattern)
pipeline(
    gulp.src("src/foobar.txt"),
    replace("bar", "ar", { limit: false }),
    replace("ar", "ah", { limit: false }),
    gulp.dest("dist")
);
// (Classic Gulp Pattern)
gulp.src("src/foobar.txt")
    .pipe(replace("bar", "ar", { limit: false }))
    .pipe(replace("ar", "ah", { limit: false }))
    .pipe(gulp.dest("dist"))
```

## See

[WrapMatchTransformationMap](WrapMatchTransformationMap.md)

## Extends

- `AbstractMatchTransformationMap`\<`ContentsT`\>

## Type Parameters

### ContentsT

`ContentsT` *extends* [`Contents`](../type-aliases/Contents.md) = [`Contents`](../type-aliases/Contents.md)

The type of the [Contents](../type-aliases/Contents.md) being used in the map.

## Constructors

### Constructor

```ts
new MatchTransformationMap<ContentsT>(): MatchTransformationMap<ContentsT>;
```

Defined in: common/public-dependent.ts:1959

Construct a new, empty `MatchTransformationMap`.

> [!WARNING]
> While you *can* construct `MatchTransformationMap` objects using the constructor,
it is generally recommended to use the static [`createMap()`](#createmap)
class method instead, which provides stronger and more useful types.
> 
> If you do choose to use the class constructor to create new `MatchTransformationMap` objects,
> you will most likely have to rely on *type assertions* to achieve the same results as
> simply using the static [`createMap()`](#createmap) method.

#### Returns

`MatchTransformationMap`\<`ContentsT`\>

#### See

 - [`createMap()`](#createmap)
 - [`entry()`](#entry)

#### Overrides

```ts
AbstractMatchTransformationMap<ContentsT>.constructor
```

### Constructor

```ts
new MatchTransformationMap<ContentsT>(entries?): MatchTransformationMap<ContentsT>;
```

Defined in: common/public-dependent.ts:1988

Construct a new `MatchTransformationMap` containing the specified `entries`.

> [!WARNING]
> While you *can* construct `MatchTransformationMap` objects using the constructor,
> it is generally recommended to use the static [`createMap()`](#createmap)
> class method instead, which provides stronger and more useful types.
> 
> If you do choose to use the class constructor to create new `MatchTransformationMap` objects,
> you will most likely have to rely on *type assertions* to achieve the same results as
> simply using the static [`createMap()`](#createmap) method.

#### Parameters

##### entries?

An array containing the entries to add to the new `MatchTransformationMap`
   where each entry is represented by an array with the first element containing
   the [match target](../type-aliases/MatchTarget.md) and the second element containing the
   [transformation data or handler function](../type-aliases/InsertedContents.md) to
   be mapped to the specified target.

   While you *can* directly specify the arrays for each entry, it is generally recommended
   to use the static [`entry()`](#entry) method instead,
   which provides stronger and more useful types when constructing each map entry.

`null` | readonly readonly \[[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>, [`InsertedContents`](../type-aliases/InsertedContents.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>\][]

#### Returns

`MatchTransformationMap`\<`ContentsT`\>

#### See

 - [`createMap()`](#createmap)
 - [`entry()`](#entry)

#### Overrides

```ts
AbstractMatchTransformationMap<ContentsT>.constructor
```

### Constructor

```ts
new MatchTransformationMap<ContentsT>(iterable?): MatchTransformationMap<ContentsT>;
```

Defined in: common/public-dependent.ts:2014

Construct a new `MatchTransformationMap` containing the
map entries returned by the designated `iterable`.

> [!WARNING]
> While you *can* construct `MatchTransformationMap` objects using the constructor,
> it is generally recommended to use the static [`createMap()`](#createmap)
> class method instead, which provides stronger and more useful types.
> 
> If you do choose to use the class constructor to create new `MatchTransformationMap` objects,
> you will most likely have to rely on *type assertions* to achieve the same results as
> simply using the static [`createMap()`](#createmap) method.

#### Parameters

##### iterable?

An [Iterable](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#iterable-interface) responsible for returning the entries to add to the
   new `MatchTransformationMap` where each entry is represented by an array with
   the first element containing the [match target](../type-aliases/MatchTarget.md) and the
   second element containing the [transformation data or handler function](../type-aliases/InsertedContents.md)
   to be mapped to the specified target.

`null` | [`Iterable`](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#iterable-interface)\<readonly \[[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>, [`InsertedContents`](../type-aliases/InsertedContents.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>\], `any`, `any`\>

#### Returns

`MatchTransformationMap`\<`ContentsT`\>

#### See

 - [`createMap()`](#createmap)
 - [`entry()`](#entry)

#### Overrides

```ts
AbstractMatchTransformationMap<ContentsT>.constructor
```

## Class Construction

### createMap()

#### Call Signature

```ts
static createMap(): MatchTransformationMap;
```

Defined in: common/public-dependent.ts:2038

Create a new, empty `MatchTransformationMap`.

> [!TIP]
> While you *can* construct `MatchTransformationMap` objects using the constructor,
> it is generally recommended to use this static class method instead,
> which provides stronger and more useful types than the class constructor.

##### Returns

`MatchTransformationMap`

##### See

[`entry()`](#entry)

#### Call Signature

```ts
static createMap(entries?): MatchTransformationMap<string>;
```

Defined in: common/public-dependent.ts:2062

Create a new `MatchTransformationMap` containing the
specified `string`-based `entries`.

> [!TIP]
> While you *can* construct `MatchTransformationMap` objects using the constructor,
> it is generally recommended to use this static class method instead,
> which provides stronger and more useful types than the class constructor.

##### Parameters

###### entries?

An array containing the entries to add to the new `MatchTransformationMap`
   where each entry is represented by an array with the first element containing
   the [match target](../type-aliases/MatchTarget.md) and the second element containing the
   [transformation data or handler function](../type-aliases/InsertedContents.md) to
   be mapped to the specified target.

   While you *can* directly specify the arrays for each entry, it is generally recommended
   to use the static [`entry()`](#entry) method instead,
   which provides stronger and more useful types when constructing each map entry.

`null` | readonly readonly \[[`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>,
\| `string`
\| `ContentMatcherFunction`\<`string`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>\>\][]

##### Returns

`MatchTransformationMap`\<`string`\>

##### See

[`entry()`](#entry)

#### Call Signature

```ts
static createMap(entries?): MatchTransformationMap<Buffer<ArrayBufferLike>>;
```

Defined in: common/public-dependent.ts:2086

Create a new `MatchTransformationMap` containing the
specified [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)-based `entries`.

> [!TIP]
> While you *can* construct `MatchTransformationMap` objects using the constructor,
> it is generally recommended to use this static class method instead,
> which provides stronger and more useful types than the class constructor.

##### Parameters

###### entries?

An array containing the entries to add to the new `MatchTransformationMap`
   where each entry is represented by an array with the first element containing
   the [match target](../type-aliases/MatchTarget.md) and the second element containing the
   [transformation data or handler function](../type-aliases/InsertedContents.md) to
   be mapped to the specified target.

   While you *can* directly specify the arrays for each entry, it is generally recommended
   to use the static [`entry()`](#entry) method instead,
   which provides stronger and more useful types when constructing each map entry.

`null` | readonly readonly \[[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>,
\| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>
\| `ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>\>\][]

##### Returns

`MatchTransformationMap`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>

##### See

[`entry()`](#entry)

#### Call Signature

```ts
static createMap(iterable?): MatchTransformationMap<string>;
```

Defined in: common/public-dependent.ts:2106

Construct a new `MatchTransformationMap` containing the
`string`-based map entries returned by the designated `iterable`.

> [!TIP]
> While you *can* construct `MatchTransformationMap` objects using the constructor,
> it is generally recommended to use this static class method instead,
> which provides stronger and more useful types than the class constructor.

##### Parameters

###### iterable?

An [Iterable](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#iterable-interface) responsible for returning the entries to add to the
   new `MatchTransformationMap` where each entry is represented by an array with
   the first element containing the [match target](../type-aliases/MatchTarget.md) and the
   second element containing the [transformation data or handler function](../type-aliases/InsertedContents.md)
   to be mapped to the specified target.

`null` | [`Iterable`](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#iterable-interface)\<readonly \[[`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>,
\| `string`
\| `ContentMatcherFunction`\<`string`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<`string`\>\>\], `any`, `any`\>

##### Returns

`MatchTransformationMap`\<`string`\>

##### See

[`entry()`](#entry)

#### Call Signature

```ts
static createMap(iterable?): MatchTransformationMap<Buffer<ArrayBufferLike>>;
```

Defined in: common/public-dependent.ts:2126

Construct a new `MatchTransformationMap` containing the
[Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer)-based map entries returned by the designated `iterable`.

> [!TIP]
> While you *can* construct `MatchTransformationMap` objects using the constructor,
> it is generally recommended to use this static class method instead,
> which provides stronger and more useful types than the class constructor.

##### Parameters

###### iterable?

An [Iterable](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#iterable-interface) responsible for returning the entries to add to the
   new `MatchTransformationMap` where each entry is represented by an array with
   the first element containing the [match target](../type-aliases/MatchTarget.md) and the
   second element containing the [transformation data or handler function](../type-aliases/InsertedContents.md)
   to be mapped to the specified target.

`null` | [`Iterable`](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#iterable-interface)\<readonly \[[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>,
\| [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>
\| `ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>\>\], `any`, `any`\>

##### Returns

`MatchTransformationMap`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>

##### See

[`entry()`](#entry)

## Map Entries

### entry()

#### Call Signature

```ts
static entry<TargetT>(target, data): readonly [TargetT, string];
```

Defined in: common/public-dependent.ts:1676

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

`string`

The `string` data that `target` is being mapped to.

##### Returns

readonly \[`TargetT`, `string`\]

An array representing the new map entry.

##### Inherited from

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(target, data): readonly [TargetT, ContentMatcherFunction<string, MatchTarget<string>>];
```

Defined in: common/public-dependent.ts:1700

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

##### Inherited from

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(target, data): readonly [TargetT, Buffer<ArrayBufferLike>];
```

Defined in: common/public-dependent.ts:1723

Generate a new entry for a map of [MatchTarget](../type-aliases/MatchTarget.md)s to
the corresponding [data](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)
used when performing the transformation.

It is strongly recommended to use this static method rather
than directly passing an array representing the map entry,
as this method provides stronger and more useful typings.

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>

The type of the `target` argument.

##### Parameters

###### target

`TargetT`

The [MatchTarget](../type-aliases/MatchTarget.md) being mapped.

###### data

[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)

The [Buffer](https://nodejs.org/docs/latest/api/buffer.html#buffer) data that `target` is being mapped to.

##### Returns

readonly \[`TargetT`, [`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\]

An array representing the new map entry.

##### Inherited from

```ts
AbstractMatchTransformationMap.entry
```

#### Call Signature

```ts
static entry<TargetT>(target, data): readonly [TargetT, ContentMatcherFunction<Buffer<ArrayBufferLike>, MatchTarget<Buffer<ArrayBufferLike>>>];
```

Defined in: common/public-dependent.ts:1747

Generate a new entry for a map of [MatchTarget](../type-aliases/MatchTarget.md)s to
the corresponding [data](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)
used when performing the transformation.

It is strongly recommended to use this static method rather
than directly passing an array representing the map entry,
as this method provides stronger and more useful typings.

##### Type Parameters

###### TargetT

`TargetT` *extends* [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>

The type of the `target` argument.

##### Parameters

###### target

`TargetT`

The [MatchTarget](../type-aliases/MatchTarget.md) being mapped.

###### data

`ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, `TargetT`\>

The ContentMatcherFunction transformation handler function
                     that `target` is being mapped to.

##### Returns

readonly \[`TargetT`, `ContentMatcherFunction`\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`Buffer`](https://nodejs.org/docs/latest/api/buffer.html#buffer)\<`ArrayBufferLike`\>\>\>\]

An array representing the new map entry.

##### Inherited from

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

[`WrapMatchTransformationMap`](WrapMatchTransformationMap.md).[`size`](WrapMatchTransformationMap.md#size)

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
| TransformationData<ContentsT, K>;
```

Defined in: common/public-dependent.ts:2140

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

#### Inherit Doc

#### Overrides

```ts
AbstractMatchTransformationMap.get
```

## Map Entry Iteration

### entries()

```ts
entries(): MapIterator<[MatchTarget<BaseContents<ContentsT>>, TransformationData<ContentsT, MatchTarget<BaseContents<ContentsT>>>]>;
```

Defined in: common/public-dependent.ts:1796

#### Returns

`MapIterator`\<\[[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>, [`TransformationData`](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)\<`ContentsT`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>\]\>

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
values(): MapIterator<TransformationData<ContentsT, MatchTarget<BaseContents<ContentsT>>>>;
```

Defined in: common/public-dependent.ts:1814

#### Returns

`MapIterator`\<[`TransformationData`](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)\<`ContentsT`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>\>

#### Inherit Doc

#### Inherited from

```ts
AbstractMatchTransformationMap.values
```

***

### \[iterator\]()

```ts
iterator: MapIterator<[MatchTarget<BaseContents<ContentsT>>, TransformationData<ContentsT, MatchTarget<BaseContents<ContentsT>>>]>;
```

Defined in: common/public-dependent.ts:1839

#### Returns

`MapIterator`\<\[[`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>, [`TransformationData`](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)\<`ContentsT`, [`MatchTarget`](../type-aliases/MatchTarget.md)\<[`BaseContents`](../namespaces/Contents/type-aliases/BaseContents.md)\<`ContentsT`\>\>\>\]\>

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

Defined in: common/public-dependent.ts:2157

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

Defined in: common/public-dependent.ts:2148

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

[`TransformationData`](../namespaces/MatchTransformationMap/type-aliases/TransformationData.md)\<`ContentsT`, `K`\>

#### Returns

`this`

#### Overrides

```ts
AbstractMatchTransformationMap.set
```

## Other Members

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

[`WrapMatchTransformationMap`](WrapMatchTransformationMap.md).[`[toStringTag]`](WrapMatchTransformationMap.md#tostringtag)
