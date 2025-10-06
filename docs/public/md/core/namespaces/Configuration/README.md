[**gulp-transform-file v0.0.1**](../../../README.md)

***

[gulp-transform-file](../../../modules.md) / [core](../../README.md) / Configuration

# Configuration

The core configuration interfaces and types used
to configure the `gulp-transform-files` plugin
and individual *transformation functions*.

## See

[Types](../Types/README.md)

## Base Options

The base Transformation Options grouped by the
*attributes* of the transformation being performed
(performs search and replace operations, can operate
on files in chunks, etc).

- [BaseOptions](type-aliases/BaseOptions.md)
- [BaseOptions](namespaces/BaseOptions/README.md)
- [SearchOptions](type-aliases/SearchOptions.md)
- [SearchOptions](namespaces/SearchOptions/README.md)
- [StreamingOptions](type-aliases/StreamingOptions.md)
- [StreamingOptions](namespaces/StreamingOptions/README.md)

## Group Options

Transformation Options grouped by the difference
*types* of transformations being performed
(injection transformations, replacement transformations, etc).

- [InjectionOptions](type-aliases/InjectionOptions.md)
- [InsertionOptions](type-aliases/InsertionOptions.md)
- [ReplacementOptions](type-aliases/ReplacementOptions.md)
- [TransformerOptions](type-aliases/TransformerOptions.md)

## Aggregate Options

Interfaces containing *all* of the available Transformation Options.

- [TransformationOptions](type-aliases/TransformationOptions.md)
- [AllTransformationOptions](interfaces/AllTransformationOptions.md)
- [AllTransformationOptions](namespaces/AllTransformationOptions/README.md)

## Option Management

Classes and helper functions used to store
and manage Transformation Options.

- [TransformationOptionManager](classes/TransformationOptionManager.md)
- [TransformationOptionManager](namespaces/TransformationOptionManager/README.md)
- [validateOptions](functions/validateOptions.md)
- [validateOptions](namespaces/validateOptions/README.md)

## Plugin Configuration

Members used to customize certain aspects of the `gulp-transform-file` plugin,
including the default options passed to all transformation options.

- [PluginConfiguration](classes/PluginConfiguration.md)
- [PluginConfiguration](namespaces/PluginConfiguration/README.md)
