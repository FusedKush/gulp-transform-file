[**gulp-transform-file v0.0.1**](../../../../../README.md)

***

[gulp-transform-file](../../../../../modules.md) / [core](../../../../README.md) / [Errors](../../README.md) / TransformationTypeError

# TransformationTypeError

Indicates that a [TypeError](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypeError) has occurred while
performing a transformation on the contents of a file.

A `TransformationTypeError` is an extension of [TypeError](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypeError)
that provides additional useful properties ([expectedType](../../classes/TransformationTypeError.md#expectedtype),
[actualType](../../classes/TransformationTypeError.md#actualtype), and [actualValue](../../classes/TransformationTypeError.md#actualvalue)), as well as
a standard error message (whenever a custom message is not provided).

## Interfaces

- [ErrorDetails](interfaces/ErrorDetails.md)
- [BasicErrorOptions](interfaces/BasicErrorOptions.md)
- [GeneratedMessageErrorOptions](interfaces/GeneratedMessageErrorOptions.md)
