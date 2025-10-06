[**gulp-transform-file v0.0.1**](../../../../README.md)

***

[gulp-transform-file](../../../../modules.md) / [core](../../../README.md) / [Configuration](../README.md) / PluginConfiguration

# Abstract Class: PluginConfiguration

Defined in: common/common-dependent.ts:1947

Configuration options for the `gulp-transform-file` plugin.

All configuration options are accessible via the `PluginConfiguration`
class object (e.g., `PluginConfiguration.defaultOptions`).

For object-based configuration options, the options can
either be set by assignment, or by directly modifying the
properties of the sub object:
```ts
// By property assignment
PluginConfiguration.defaultOptions.errorReportingLevel = 'strict';

// By object assignment
PluginConfiguration.defaultOptions = {
    limit: false,
    searchFromEnd: true
};
```

## Plugin Options

Options that can be used to customize the behavior
of the `gulp-transform-file` plugin.

### defaultOptions

#### Get Signature

```ts
get static defaultOptions(): DefaultTransformationOptions;
```

Defined in: common/common-dependent.ts:1967

Customize the [default transformation options](../namespaces/PluginConfiguration/type-aliases/DefaultTransformationOptions.md)
used by all of the transformation functions.

##### Returns

[`DefaultTransformationOptions`](../namespaces/PluginConfiguration/type-aliases/DefaultTransformationOptions.md)

#### Set Signature

```ts
set static defaultOptions(options): void;
```

Defined in: common/common-dependent.ts:1972

##### Parameters

###### options

[`DefaultTransformationOptions`](../namespaces/PluginConfiguration/type-aliases/DefaultTransformationOptions.md)

##### Returns

`void`
