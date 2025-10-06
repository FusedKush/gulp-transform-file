[**gulp-transform-file v0.0.1**](../../../../../../README.md)

***

[gulp-transform-file](../../../../../../modules.md) / [core](../../../../../README.md) / [Configuration](../../../README.md) / [BaseOptions](../README.md) / ErrorReportingLevel

# Type Alias: ErrorReportingLevel

```ts
type ErrorReportingLevel = "lax" | "moderate" | "strict";
```

Defined in: common/public-dependent.ts:3106

Indicates the level of error reporting that should occur
when performing file transformations:

- `'lax'`: Only fatal exceptions will be thrown.
  All non-fatal errors will be suppressed.

- `'moderate'`: Non-fatal errors will be printed to [stderr](https://nodejs.org/docs/latest/api/process.html#processstderr)
  as a *warning*. Fatal exceptions will still be thrown as expected.

- `'strict'`: All exceptions and errors will be thrown.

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

It is generally recommended to use `'moderate'` or `'strict'`
to catch subtle bugs that prevent transformations from
working the way you expect it to. However, you may need to 
occassionally use `'lax'` in certain situations, particularly
when passing the same options object to different types of transformations
in order to prevent unnecessary warnings or errors.

### Types of Option Validations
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
