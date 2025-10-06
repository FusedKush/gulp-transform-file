[**gulp-transform-file v0.0.1**](../../../../../README.md)

***

[gulp-transform-file](../../../../../modules.md) / [core](../../../../README.md) / [Configuration](../../README.md) / PluginConfiguration

# PluginConfiguration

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

## Namespaces

- [DefaultTransformationOptions](namespaces/DefaultTransformationOptions/README.md)

## Type Aliases

- [DefaultTransformationOptions](type-aliases/DefaultTransformationOptions.md)
