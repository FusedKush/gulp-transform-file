/**
 * Common public and private types and helper functions that are
 * dependent on each other as well as on
 * other common first-party modules.
 * 
 * More common public types and helper functions are
 * available in the {@link common/config} module.
 * 
 * See {@link common/public-dependent} and {@link common/private-dependent}
 * for other common types and helper functions dependent
 * on other common first-party modules.
 * 
 * See {@link common/public-standalone} and {@link common/private-standalone}
 * for common types and helper functions that are *not* dependent on any
 * other common first-party modules.
 * 
 * > [!WARNING]
 * > **This module is only intended to be used internally.**
 * > 
 * > Third-party code should **never** directly import
 * > this module or any of its exported members,
 * > and all public members should be imported
 * > through the Core API instead.
 * 
 * @module
 * 
 * @groupDescription Option Management
 * Classes and helper functions used to store
 * and manage Transformation Options.
 * 
 * @groupDescription Plugin Configuration
 * Members used to customize certain aspects of the `gulp-transform-file` plugin,
 * including the default options passed to all transformation options.
 */
declare module "./common-dependent.js";

import { inspect, styleText, type InspectOptions } from "node:util";
import { getDataType } from "./private-dependent.js";
import {
    AllTransformationOptions,
    BaseOptions,
    MatchTarget,
    StreamingOptions,
    type Contents,
    type ContentType,
    type SearchOptions,
    type TransformationEventEmitter,
    type InjectedContents,
    type InsertedContents,
    type ReplacedContents
} from "./public-dependent.js";
import type { ChunkDetails, DataType, TransformationApi, TransformationName } from "./public-standalone.js";
import { promisify, type Promisable } from "./private-standalone.js";
import Vinyl from "vinyl";


/* File Contents Types */

/**
 * A union type comprised of all of the types
 * of data that can be used when peforming transformations
 * to the contents of files passing through the Gulp stream,
 * as well as all of the handler functions capable of returning
 * the same data for each individual file being transformed.
 * 
 * @template ContentsT  The {@link Contents} type being used to represent the contents
 *                      of the current `file` from the Gulp stream being transformed.
 * 
 * @template TargetT    The type of the {@link MatchTarget} being used
 *                      to match segments within the contents of files.
 * 
 * @see                 {@link InjectedContents}
 * @see                 {@link InsertedContents}
 * @see                 {@link ReplacedContents}
 * 
 * @category            File Content Transformations
 * 
 * @internal
 */
export type TransformedContents <
    ContentsT extends Contents = Contents,
    TargetT extends MatchTarget = MatchTarget<ContentsT>
> = (
      InjectedContents<ContentsT>
    | InsertedContents<ContentsT, TargetT>
    | ReplacedContents<ContentsT, TargetT>
);


/* Buffer Character Encoding/Decoding Helpers */

/**
 * Decode `buf` to a `string` using the
 * {@link BaseOptions.StringContentOptions.encoding character encoding}
 * specified in the designated `options` object.
 * 
 * The inverse of this operation is {@link encodeStringContents `encodeStringContents()`}.
 * E.g.,
 * ```ts
 * const buf = Buffer.from("foobar");
 * const options = { encoding: 'utf-8' };
 * 
 * buf.equals(encodeStringContents(decodeBufferContents(buf, options), options))
 * // true
 * ```
 * 
 * @param buf       The {@link Buffer} being decoded.
 * 
 * @param options   The {@link BaseOptions options object} used to
 *                  determine which {@link BufferEncoding character encoding}
 *                  (if any) to use.
 * 
 *                  If `options` is `undefined`, does not specify a {@link BufferEncoding valid encoding}
 *                  or, does not specify any encoding at all, `buf` will be decoded to a `string` using the
 *                  default encoding of `Buffer.toString()` (e.g., `utf-8`).
 * 
 * @returns         A new `string` containing the decoded contents of `buf`.
 * 
 * @see             {@link encodeStringContents `encodeStringContents()`}
 * 
 * @internal
 */
export const decodeBufferContents = (
    buf: Buffer,
    options: BaseOptions | undefined
): string => (
    (options && 'encoding' in options && options.encoding)
        ? Buffer.from(buf.toString(), options.encoding).toString()
        : buf.toString()
);

/**
 * Encode `str` to a {@link Buffer} using the
 * {@link BaseOptions.StringContentOptions.encoding character encoding}
 * specified in the designated `options` object.
 * 
 * The inverse of this operation is {@link decodeBufferContents `decodeBufferContents()`}.
 * E.g.,
 * ```ts
 * const str = "foobar";
 * const options = { encoding: 'utf-8' };
 * 
 * (str == decodeBufferContents(encodeStringContents(str, options), options))
 * // true
 * ```
 * 
 * @template BufferT    The type of {@link Buffer} being returned.
 * 
 * @param str           The `string` being encoded.
 * 
 * @param options       The {@link BaseOptions options object} used to
 *                      determine which {@link BufferEncoding character encoding}
 *                      (if any) to use.
 * 
 *                      If `options` is `undefined`, does not specify a {@link BufferEncoding valid encoding}
 *                      or, does not specify any encoding at all, `buf` will be decoded to a `string` using the
 *                      default encoding of {@link Buffer.from `Buffer.from()`} (e.g., `utf-8`).
 * 
 * @returns             A new {@link Buffer} containing the encoded contents of `str`.
 * 
 * @see                 {@link decodeBufferContents `decodeBufferContents()`}
 * 
 * @internal
 */
export const encodeStringContents = <BufferT extends Buffer = Buffer> (
    str: string,
    options: BaseOptions | undefined
): BufferT => (
    (options && 'encoding' in options && options.encoding)
        ? Buffer.from(Buffer.from(str).toString(options.encoding))
        : Buffer.from(str)
) as BufferT;


// Content Type Checking

/**
 * Get the {@link ContentType} of the specified `data`.
 * 
 * To get the {@link DataType} of arbitrary data,
 * see {@link getDataType `getDataType()`}.
 * 
 * To assert the {@link ContentType} of arbitrary data,
 * see {@link assertIsContentType `assertIsContentType()`}.
 * 
 * @param data  The data whose {@link ContentType} is being determined.
 * 
 * @returns     The {@link ContentType} of the specified `data`.
 * 
 * @see         {@link assertIsContentType `assertIsContentType()`}
 * @see         {@link getContentTypeDataType `getContentTypeDataType()`}
 */
export const getContentType = ( data: Contents ): ContentType => (
    Buffer.isBuffer(data) ? 'buffer' : 'string'
);

/**
 * Assert that `first` and `second` have the same {@link ContentType}.
 * 
 * To assert the {@link ContentType} of a single arbitrary value,
 * see {@link assertIsContentType `assertIsContentType()`}.
 * 
 * To simply retrieve the {@link ContentType} of arbitrary data,
 * see {@link getContentType `getContentType()`}.
 * 
 * @template ContentT       The {@link ContentType} of the `first` argument.
 * 
 * @param first             The value whose {@link ContentType} `second` is being tested for.
 * 
 * @param second            The value being tested against the {@link ContentType} of `first`.
 * 
 * @param passThrough       Indicates if `second` should be returned on success.
 * 
 * @param errorDescription  The description of the `data` being tested to be used
 *                          when {@link TransformationTypeError.GeneratedMessageErrorOptions.dataDescription generating errors}.
 * 
 * @throws                  A {@link TransformationTypeError} if `second`
 *                          is not the same {@link ContentType} as `first`.
 * 
 * @see                     {@link getContentType `getContentType()`}
 * 
 * @internal
 */
export function assertMatchingContentTypes <ContentT extends Contents> (
    first: ContentT,
    second: unknown,
    passThrough?: boolean,
    errorDescription?: string
): asserts second is ContentT;
/**
 * Assert that `first` and `second` have the same {@link ContentType}.
 * 
 * To assert the {@link ContentType} of a single arbitrary value,
 * see {@link assertIsContentType `assertIsContentType()`}.
 * 
 * To simply retrieve the {@link ContentType} of arbitrary data,
 * see {@link getContentType `getContentType()`}.
 * 
 * @template ContentT       The {@link ContentType} of the `first` argument.
 * 
 * @param first             The value whose {@link ContentType} `second` is being tested for.
 * 
 * @param second            The value being tested against the {@link ContentType} of `first`.
 * 
 * @param passThrough       Indicates if `second` should be returned on success.
 * 
 * @param errorDescription  The description of the `data` being tested to be used
 *                          when {@link TransformationTypeError.GeneratedMessageErrorOptions.dataDescription generating errors}.
 * 
 * @returns                 `second` on success.
 * 
 * @throws                  A {@link TransformationTypeError} if `second`
 *                          is not the same {@link ContentType} as `first`.
 * 
 * @see                     {@link getContentType `getContentType()`}
 * 
 * @internal
 */
export function assertMatchingContentTypes <ContentT extends Contents> (
    first: ContentT,
    second: unknown,
    passThrough: true,
    errorDescription?: string
): ContentT;
export function assertMatchingContentTypes <ContentT extends Contents> (
    first: ContentT,
    second: unknown,
    passThrough?: boolean,
    errorDescription?: string
): asserts second is ContentT {

    return assertIsContentType(
        second,
        getContentType(first),
        passThrough,
        errorDescription
    );

}


// File Content Type Checking

/**
 * Get the {@link ContentType} to be used for the
 * given `file` based on the specified `options`.
 * 
 * To get the contents of a given file in the {@link ContentType}
 * specified by a designated {@link TransformationOptions transformation options object},
 * see {@link getFileContents `getFileContents()`}.
 * 
 * To get the {@link ContentType} of an arbitrary piece of data,
 * see {@link getContentType `getContentType()`}.
 * 
 * @param file      The {@link Vinyl file} whose {@link ContentType}
 *                  is being determined.
 * 
 * @param options   The {@link TransformationOptions transformation options}
 *                  used to determine the {@link ContentType} of `file`.
 * 
 * @returns         A promise that resolves to the {@link ContentType}
 *                  of the specified `file`.
 * 
 * @see             {@link getFileContents `getFileContents()`}
 * @see             {@link getContentType `getContentType()`}
 * 
 * @internal
 */
export const getFileContentType = async (
    file: Vinyl,
    options: BaseOptions | undefined
): Promise<ContentType> => {

    if (options && 'contentTypeHandler' in options && options.contentTypeHandler) {
        const contentType = await promisify(options.contentTypeHandler(file));

        if (contentType)
            return contentType as any;
    }
    
    const contentTypeMap = Object.assign(
        {},
        BaseOptions.DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP,
        (options as BaseOptions.AutomaticContentTypeOptions).fileExtensionContentTypes ?? {}
    );

    return contentTypeMap[file.extname] ?? 'buffer';

};

/**
 * Get the `contents` of a given `file` in the
 * {@link ContentType} specified in `options`.
 * 
 * To get the {@link ContentType} of a given file
 * based on a specified {@link TransformationOptions transformation options object},
 * see {@link getFileContentType `getFileContentType()`}.
 * 
 * @template ContentTypeT   The type of the {@link BaseOptions.contentType `contentType`} option
 *                          inferred from the `options` argument.
 * 
 * @template ContentsT      The {@link Contents} type that `contents` is to be converted
 *                          to and returned as, which is inferred from `ContentTypeT`.
 * 
 * @param contents          The raw contents of `file` being converted.
 * 
 * @param options           The {@link TransformationOptions transformation options}
 *                          used to determine the {@link ContentType} of `file`.
 * 
 * @param file              The file whose `contents` are being converted.
 * 
 * @returns                 A promise that resolves to the contents of the given file
 *                          converted to the {@link ContentType} specified in `options`.
 * 
 * @see                     {@link getFileContentType `getFileContentType()`}
 * 
 * @internal
 */
export const getFileContents = async <
    ContentTypeT extends ContentType.OptionValue,
    ContentsT extends Contents<ContentTypeT>
> (
    contents: Buffer,
    options: BaseOptions | undefined,
    file: Vinyl | undefined
): Promise<ContentsT> => {

    if (!options?.contentType || options.contentType == 'string')
        return decodeBufferContents(contents, options) as ContentsT;
    else if (options?.contentType == 'buffer')
        return contents as ContentsT;
    
    if (file) {
        const fileContentType = await getFileContentType(file, options);

        if (fileContentType == 'string')
            return decodeBufferContents(contents, options) as ContentsT;
        else if (fileContentType == 'buffer')
            return contents as ContentsT;
    }

    return contents as ContentsT;

};

/**
 * Check if `data` contains file contents
 * in the form of a `string` or {@link Buffer}.
 * 
 * To test if arbitrary data contains file contents or a function
 * intended to return them, use {@link isContentsOrHandler `isContentsOrHandler()`}.
 * 
 * To test if arbitrary data contains file contents or an array
 * of file contents, use {@link isContentsOrArray `isContentsOrArray()`}.
 * 
 * @template ContentsT  The {@link Contents} type being checked for.
 * 
 * @param data          The data being tested.
 * 
 * @returns             `true` if the specified `data` is a `string` or {@link Buffer}.
 * 
 *                      Otherwise, returns `false`.
 * 
 * @see                 {@link isContentsOrHandler `isContentsOrHandler()`}
 * @see                 {@link isContentsOrArray `isContentsOrArray()`}
 * 
 * @internal
 */
export const isContents = <ContentsT extends Contents> ( data: unknown ): data is ContentsT => (
    typeof data == 'string' || Buffer.isBuffer(data)
);

/**
 * Check if `data` contains file contents
 * in the form of a `string` or {@link Buffer}
 * or an array containing them.
 * 
 * To only test if arbitrary data contains valid file contents,
 * use {@link isContents `isContents()`}.
 * 
 * To test if arbitrary data contains file contents or an array
 * of file contents, use {@link isContentsOrArray `isContentsOrArray()`}.
 * 
 * @template ContentsT      The {@link Contents} type being checked for.
 * 
 * @param data              The data being tested.
 * 
 * @param checkArrayValues  If `data` is an array, indicates if each element
 *                          in the array is to be tested as well.
 * 
 *                          Defaults to `false`.
 * 
 * @returns                 `true` if the specified `data` is a `string`,
 *                          {@link Buffer}, or array.
 * 
 *                          If `data` is an array and `checkArrayValues` is `true`,
 *                          only returns `true` if every element of `data` is a `string`
 *                          or {@link Buffer}.
 * 
 *                          Otherwise, returns `false`.
 * 
 * @see                     {@link isContents `isContents()`}
 * @see                     {@link isContentsOrArray `isContentsOrArray()`}
 * 
 * @internal
 */
export const isContentsOrArray = <ContentsT extends Contents> (
    data: unknown,
    checkArrayValues: boolean = false
): data is (ContentsT | ContentsT[]) => (
    isContents(data)
    || (
        Array.isArray(data)
        && (
            !checkArrayValues
            || data.every((value) => isContents(value))
        )
    )
);

/**
 * Check if `data` contains file contents
 * in the form of a `string` or {@link Buffer} or 
 * a function intended to return them.
 * 
 * This function is primarily used by transformation functions
 * to determine which arguments passed to them correspond
 * to data being injected, inserted, or replaced in the
 * contents of the files being transformed.
 * 
 * To only test if arbitrary data contains valid file contents,
 * use {@link isContents `isContents()`}.
 * 
 * To test if arbitrary data contains file contents or an array
 * of file contents, use {@link isContentsOrArray `isContentsOrArray()`}.
 * 
 * @template ContentsT              The {@link Contents} type being checked for.
 * 
 * @template TargetT                The {@link MatchTarget} type of the target passed
 *                                  to eligible handler functions.
 * 
 * @template TransformedContentsT   The type of the file contents and handler function
 *                                  being tested for, which is automatically inferred
 *                                  from the `ContentsT` and `TargetT` type parameters.
 * 
 * @param data                      The data being tested.
 * 
 * @returns                         `true` if the specified `data` is a `string`,
 *                                  {@link Buffer}, or function.
 * 
 *                                  Otherwise, returns `false`.
 * 
 * @see                             {@link isContents `isContents()`}
 * @see                             {@link isContentsOrArray `isContentsOrArray()`}
 * 
 * @internal
 */
export const isContentsOrHandler = <
    ContentsT extends Contents,
    TargetT extends MatchTarget<ContentsT>,
    TransformedContentsT extends TransformedContents<ContentsT, TargetT>
> ( data: unknown ): data is TransformedContentsT => (
    ['string', 'function'].includes(typeof data) || Buffer.isBuffer(data)
);


// Content Type & Data Type Conversions

/**
 * Get the {@link DataType} corresponding to the given {@link ContentType}.
 * 
 * The inverse of this operation is {@link getDataTypeContentType getDataTypeContentType()}. E.g.,
 * ```ts
 * let contentType = 'buffer';
 * 
 * (contentType == getDataTypeContentType(getContentTypeDataType(contentType)))
 * // true
 * ```
 * 
 * @param contentType   The {@link ContentType} being converted to a {@link DataType}.
 * 
 * @returns             The {@link DataType} corresponding to the specified `contentType`.
 * 
 * @see                 {@link getDataTypeContentType getDataTypeContentType()}
 * 
 * @internal
 */
export const getContentTypeDataType = ( contentType: ContentType ): ContentType.DataType => (
    contentType == "buffer" ? Buffer : 'string'
);

/**
 * Get the {@link ContentType} corresponding to the given {@link DataType}.
 * 
 * The inverse of this operation is {@link getContentTypeDataType getContentTypeDataType()}. E.g.,
 * ```ts
 * let dataType = 'buffer';
 * 
 * (dataType == getContentTypeDataType(getDataTypeContentType(dataType)))
 * // true
 * ```
 * 
 * @param dataType  The {@link DataType} being converted to a {@link ContentType}.
 * 
 * @returns         The {@link ContentType} corresponding to the specified `dataType`.
 * 
 * @see             {@link getContentTypeDataType getContentTypeDataType()}
 * 
 * @internal
 */
export const getDataTypeContentType = ( dataType: ContentType.DataType ): ContentType => (
    typeof dataType == 'string' ? 'string' : 'buffer'
);


/* Internal Transformation Functions */

/**
 * An internal handler function responsible for implementing
 * a transformation that can be performed on the provided
 * contents or chunk from `file`.
 * 
 * The handler function is called for every file that passes through
 * the Gulp stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
 * was specified for the transformation).
 * 
 * @template ContentsT  The {@link Contents} type being used to
 *                      represent the contents of `file`.
 * 
 * @returns             The handler function should return the transformed `contents`.
 * 
 *                      The handler function can also return a promise to perform
 *                      asynchronous work, in which case, the handler function will
 *                      automatically be `await`ed.
 * 
 * @see                 {@link InternalTransformationHandler}
 * @see                 {@link TransformStreamHandler}
 * 
 * @internal
 */
export type InternalTransformationFunction <ContentsT extends Contents = Contents> = (
    /**
     * The file contents or a chunk from the current `file`
     * from the Gulp stream being transformed as
     * a `string` or {@link Buffer}.
     * 
     * Whether this argument represents the entire file contents
     * or just a chunk is determined by the `chunk` argument,
     * which will only be provided if `contents` is a chunk.
     */
    contents: ContentsT,
    /**
     * A {@link Vinyl} object representing the current
     * file from the Gulp Stream being transformed.
     */
    file: Vinyl,
    /**
     * Details about the current chunk from the current
     * `file` from the Gulp Stream being transformed, if applicable.
     * 
     * When the `file` is operating in {@link SrcOptions.buffer *Buffer Mode*},
     * this argument will simply be `undefined`. However, when the `file` is
     * operating in {@link SrcOptions.buffer *Stream Mode*}, this argument will
     * instead contain a {@link ChunkDetails details object} containing information
     * about the current chunk being transformed.
     */
    chunk: ChunkDetails | undefined
) => Promisable<ContentsT>;

/**
 * An internal handler function responsible for implementing a transformation
 * by combining the existing `contents` with the relevant `transformedData`.
 * 
 * Handler functions of this type are primarily passed
 * to the {@link processTransformedData `processTransformedData()`} function.
 * 
 * @template ContentsT  The {@link Contents} type being used to
 *                      represent the contents of the current file from
 *                      the Gulp stream being transformed.
 * 
 * @returns             The handler function should return the transformed file
 *                      contents or chunk in the same type as `contents` and `transformedData`.
 * 
 *                      Note that unlike most callback and handler functions
 *                      accepted by the plugin, the internal transformation handler function
 *                      is **always** expected to by synchronous and **must**
 *                      return a truthy, non-promise value.
 * 
 * @see                 {@link InternalTransformationFunction}
 * @see                 {@link TransformStreamHandler}
 * 
 * @internal
 */
export type InternalTransformationHandler <ContentsT extends Contents = Contents> = (
    /**
     * The file contents or a chunk from the current file
     * from the Gulp stream being transformed as
     * a `string` or {@link Buffer}.
     */
    contents: ContentsT,
    /**
     * The relevant data used to perform the transformation.
     */
    transformedData: ContentsT
) => ContentsT;


/* Transformation Details */

/**
 * Represents a *Transformation Function* that can be used to
 * transform the contents of a file passing through a Gulp stream.
 * 
 * Each transformation provides one or more call signatures,
 * a strongly-typed {@link TransformationFunction.name `name`} property,
 * and {@link TransformationEventEmitter} methods.
 * 
 * @template TransformationT    The type of the {@link TransformationFunction.name `name`} property.
 * 
 * @see                         {@link TransformationEventEmitter}
 * @group                       Transformations
 */
export interface TransformationFunction <TransformationT extends TransformationName = TransformationName>
    extends CallableFunction, TransformationEventEmitter<TransformationT>
{

    /**
     * Returns the name of the function. Function names are read-only and can not be changed.
     * 
     * @see {@link https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Function/name | MDN Documentation}
     * @override
     */
    readonly name: TransformationT;

}

/**
 * {@link TransformationDetails.DetailsObject Details} about a
 * particular {@link TransformationFunction Transformation Function}
 * or a {@link TransformationDetails.DetailsHandler handler function} that returns
 * the requested details.
 * 
 * This type is effectively a union of {@link TransformationDetails.DetailsObject}
 * and {@link TransformationDetails.DetailsHandler}.
 * 
 * @see {@link TransformationDetails.DetailsObject}
 * @see {@link TransformationDetails.DetailsHandler}
 * 
 * @internal
 */
export type TransformationDetails <
    ArgsT extends any[] | IArguments = any[] | IArguments,
    ApiT extends TransformationApi = TransformationApi,
    TransformationT extends TransformationName<ApiT> = TransformationName<ApiT>,
> = 
    //#region
    /**
     * An object containing the {@link ErrorDetails details}
     * about a transformation that must be collected
     * and passed around internally to provide accurate and
     * detailed error messages for {@link TransformationError} errors.
     */
    TransformationDetails.DetailsObject<ArgsT, ApiT, TransformationT>
    /**
     * A handler function that returns a {@link DetailsObject}
     * containing information about a transformation.
     * 
     * The handler function may be called multiple types during the
     * course of a transformation, as well as on both on success and on failure.
     * You can use the `error` argument passed to the handler function to determine
     * whether the transformation failed or not.
     * 
     * The handler function should return a {@link DetailsObject}
     * containing information about the transformation.
     */
    | TransformationDetails.DetailsHandler<ArgsT, ApiT, TransformationT>;
    //#endregion
/**
 * @inheritdoc TransformationDetails
 * @internal
 */
export namespace TransformationDetails {

    /**
     * An object containing the {@link ErrorDetails details}
     * about a transformation that must be collected
     * and passed around internally to provide accurate and
     * detailed error messages for {@link TransformationError} errors.
     * 
     * @see {@link ErrorDetails}
     * @see {@link DetailsHandler}
     */
    export interface DetailsObject <
        ArgsT extends any[] | IArguments = any[] | IArguments,
        ApiT extends TransformationApi = TransformationApi,
        TransformationT extends TransformationName<ApiT> = TransformationName<ApiT>,
    > {

        /**
         * The {@link TransformationFunction Transformation Function}
         * that caused the error.
         * 
         * @see         {@link transformationApi}
         * @see         {@link transformationArgs}
         * 
         * @group       Transformation Details
         */
        transformation: TransformationFunction<TransformationT>;

        /**
         * The {@link TransformationApi Transformation API}
         * that caused the error.
         * 
         * @see {@link transformation}
         * @group Transformation Details
         */
        transformationApi: ApiT;

        /**
         * An array containing the arguments that were
         * originally passed to the designated {@link transformation}.
         * 
         * @see {@link transformation}
         * @group Transformation Details
         */
        transformationArgs: ArgsT;

    }

    /**
     * A handler function that returns a {@link DetailsObject}
     * containing information about a transformation.
     * 
     * The handler function may be called multiple types during the
     * course of a transformation, as well as on both on success and on failure.
     * You can use the `error` argument passed to the handler function to determine
     * whether the transformation failed or not.
     * 
     * @param error
     *    If an {@link Error} was emitted in the stream,
     *    this argument will contain the error.
     * 
     *    When simply querying {@link DetailsObject transformation details},
     *    this argument will be `undefined`.
     * 
     * @returns
     *    The handler function should return a {@link TransformationDetails.DetailsObject}
     *    containing information about the transformation.
     * 
     * @see {@link TransformationDetails.DetailsObject}
     */
    export type DetailsHandler <
        ArgsT extends any[] | IArguments = any[] | IArguments,
        ApiT extends TransformationApi = TransformationApi,
        TransformationT extends TransformationName<ApiT> = TransformationName<ApiT>,
    > = (
        /**
         * If an {@link Error} was emitted in the stream,
         * this argument will contain the error.
         * 
         * When simply querying {@link DetailsObject transformation details},
         * this argument will be `undefined`.
         */
        error?: Error
    ) => TransformationDetails.DetailsObject<ArgsT, ApiT, TransformationT>

    /**
     * Get the {@link TransformationDetails.DetailsObject Details} about a transformation
     * that must be collected and passed around internally to provide accurate and
     * detailed error messages for {@link TransformationError} errors from
     * the specified `details` object or handler.
     * 
     * If `details` is a {@link TransformationDetails.DetailsObject}, it will be returned immediately.
     * 
     * If `details` is a {@link TransformationDetails.DetailsHandler}, it will be called with the
     * value of `error` and its return value will be returned.
     * 
     * @param details   The {@link TransformationDetails transformation details object or handler}.
     * 
     * @param error     If an error was emitted in the stream, this argument
     *                  should contain the error that was emitted.
     * 
     * @returns         A {@link TransformationDetails.DetailsObject}.
     * 
     * @see             {@link TransformationDetails}
     * @see             {@link TransformationDetails.DetailsObject}
     * @see             {@link TransformationDetails.DetailsHandler}
     */
    export const getDetails = <
        ArgsT extends any[] | IArguments = any[] | IArguments,
        ApiT extends TransformationApi = TransformationApi,
        TransformationT extends TransformationName<ApiT> = TransformationName<ApiT>,
    > (
        details: TransformationDetails<ArgsT, ApiT, TransformationT>,
        error?: Error
    ): TransformationDetails.DetailsObject<ArgsT, ApiT, TransformationT> => (
        typeof details == 'function' ? details(error) : details
    );

}


/* Error Handling */

/**
 * Indicates that an error occurred when performing
 * a transformation on the contents of a file.
 * 
 * In general, all errors thrown by the transformations
 * exposed by the `gulp-transform-file` plugin will
 * be wrapped in this error (and made available via
 * the {@link cause} property) to provide additional
 * information and context before being emitted
 * in the Gulp stream.
 * 
 * @template ApiT   The type of the {@link transformationApi} property.
 * 
 * @category        Error Handling
 * 
 * @categoryDescription Class Configuration
 * Class constants used to configure the `TransformationError` class.
 * 
 * @categoryDescription Class Construction
 * Functions used to construct new instances of the `TransformationError` class.
 * 
 * @categoryDescription Basic Error Details
 * Basic details about the error that occurred.
 * 
 * @categoryDescription Transformation Details
 * Details about the file transformation that caused the error.
 */
export class TransformationError <ApiT extends TransformationApi = TransformationApi>
    extends Error
    implements TransformationError.ErrorDetails<any[]>
{

    /* Inherited Static Class Properties */

    // /**
    //  * @category Class Configuration
    //  */
    // static get stackTraceLimit (): number {

    //     return Error.stackTraceLimit;

    // }
    // static set stackTraceLimit ( value: number ) {

    //     Error.stackTraceLimit = value;

    // }


    /* Instance Properties */

    /**
     * The {@link TransformationFunction Transformation Function}
     * that caused the error, if specified during construction.
     * 
     * @see         {@link transformationApi}
     * @see         {@link transformationArgs}
     * 
     * @group       Transformation Details
     */
    readonly transformation?: TransformationFunction;

    // /**
    //  * The {@link TransformationName name} of the transformation
    //  * that caused the error, if specified during construction.
    //  * 
    //  * @see {@link transformationApi}
    //  * @category Transformation Details
    //  */
    // readonly transformation?: TransformationName<ApiT>;

    /**
     * The {@link TransformationApi Transformation API}
     * that caused the error, if specified during construction.
     * 
     * @see {@link transformation}
     * @group Transformation Details
     */
    readonly transformationApi?: ApiT;

    /**
     * An array containing the arguments that were
     * originally passed to the designated {@link transformation},
     * if specified during construction.
     * 
     * @see {@link transformation}
     * @group Transformation Details
     */
    readonly transformationArgs?: any[];


    /* Inherited Properties */
    //#region

    // /**
    //  * @category Basic Error Details
    //  */
    // get message (): string {

    //     return super.message;

    // }
    // set message ( value: string ) {

    //     super.message = value;

    // }

    // /**
    //  * @category Basic Error Details
    //  */
    // get name (): string {

    //     return super.name;

    // }
    // set name ( value: string ) {

    //     super.name = value;

    // }

    // /**
    //  * @category Basic Error Details
    //  */
    // get cause (): unknown | undefined {

    //     return super.cause;

    // }
    // set cause ( value: unknown | undefined ) {

    //     super.cause = value;

    // }

    // /**
    //  * @category Basic Error Details
    //  */
    // get stack (): string | undefined {

    //     return super.stack;

    // }
    // set stack ( value: string | undefined ) {

    //     super.stack = value;

    // }

    // #endregion


    /* Class Constructors */

    /**
     * Construct a new `TransformationError` with a default error message.
     */
    constructor ();
    /**
     * Construct a new `TransformationError` with the specified `message`.
     * 
     * @param message   The error message to use.
     */
    constructor ( message?: string );
    /**
     * Construct a new `TransformationError` using the specified `options`.
     * 
     * The error message that is used is based on the specified `options`.
     * 
     * @param options   The {@link TransformationError.ErrorOptions optional error options} to use.
     */
    constructor ( options?: TransformationError.ErrorOptions );
    /**
     * Construct a new `TransformationError` using the specified `message` and `options`.
     * 
     * @param message   The error message to use.
     * @param options   The {@link TransformationError.ErrorOptions optional error options} to use.
     */
    constructor ( message?: string, options?: TransformationError.ErrorOptions );
    /**
     * Construct a new `TransformationError`.
     * 
     * This is the implementation overload of this constructor,
     * which is provided for convenience.
     * 
     * See the other overloads for more information on the
     * behavior and usage of the class constructor.
     * 
     * @param messageOrOptions   The error message or 
     *                           {@link TransformationError.ErrorOptions optional error options} to use.
     * 
     * @param options           The {@link TransformationError.ErrorOptions optional error options} to use
     *                          if `messageOrOptions` is a `string` (or `undefined`).
     */
    constructor (
        messageOrOptions?: string | TransformationError.ErrorOptions,
        options?: TransformationError.ErrorOptions
    );
    constructor (
        messageOrOptions?: string | TransformationError.ErrorOptions,
        options?: TransformationError.ErrorOptions
    ) {

        const errorOptions = (
            typeof messageOrOptions == 'object'
                ? messageOrOptions
                : options
        );
        const baseMessage = (
            "Transformation"
                + (errorOptions?.transformation ? ` '${errorOptions.transformation}'` : '')
                + (errorOptions?.transformationApi ? ` using the ${errorOptions.transformationApi} API` : '')
                + " Failed"
        );
        const message = (
            baseMessage
                + ": "
                + (
                    typeof messageOrOptions == 'string'
                        ? messageOrOptions
                        : errorOptions && 'cause' in errorOptions
                            ? errorOptions.cause instanceof Error
                                ? errorOptions.cause.toString().replace(/^([\w\d]+):/, "[$1]")
                                : errorOptions.cause
                            : ''
                )
                // + (errorOptions && 'cause' in errorOptions ? `\n[Caused by]: ${errorOptions.cause}` : '')
                // + (errorOptions?.cause instanceof Error ? `\n${errorOptions.cause.stack}\n` : '')
        );

        super(message, errorOptions);
        
        this.transformation = errorOptions?.transformation;
        // this.transformation = errorOptions?.transformation as TransformationName<ApiT> | undefined;
        this.transformationApi = errorOptions?.transformationApi as ApiT | undefined;
        this.stack = (
            `${this.constructor.name}: `
            + baseMessage
            + (typeof messageOrOptions == 'string' ? `: ${messageOrOptions}` : '!')
        );
        
        if (errorOptions?.transformationArgs) {
            this.transformationArgs = (
                Array.isArray(errorOptions.transformationArgs)
                    ? errorOptions.transformationArgs
                    : [...errorOptions.transformationArgs]
            );
        }
        if (errorOptions?.cause instanceof Error) {
            this.stack += `\n[Caused by]: ${errorOptions.cause.stack}`;
        }
        if (errorOptions?.apiCallMarker && errorOptions.apiCallMarker.stack) {
            this.stack += `\n${errorOptions.apiCallMarker.stack}`;
        }

    }
    

    /* Static Class Methods */

    // /**
    //  * @hidden
    //  */
    // static captureStackTrace ( targetObject: Error, constructorOpt?: Function ): void {

    //     Error.captureStackTrace(targetObject, constructorOpt);

    // }
    // /**
    //  * @hidden
    //  */
    // static prepareStackTrace ( err: Error, stackTraces: NodeJS.CallSite[] ): any {

    //     return Error.prepareStackTrace(err, stackTraces);

    // }


    /* Instance Methods */

    /**
     * A {@link https://nodejs.org/docs/latest/api/util.html#custom-inspection-functions-on-objects | custom inspection function}
     * to be used when printing {@link TransformationError} objects to the console.
     * 
     * @param depth
     *    Specifies the number of times to recurse while formatting this object.
     * 
     *    To recurse up to the maximum call stack size, use `Infinity` or `null`.
     * 
     *    Defaults to `2`.
     * @param inspectOptions
     *    The {@link InspectOptions inspection options} to use when inspecting this object.
     * 
     * @param inspectFn
     *    The {@link inspect `inspect()`} function.
     * 
     * @returns
     *    A `string` containing the formatted `string`.
     */
    [inspect.custom] ( depth: number, inspectOptions: InspectOptions, inspectFn: typeof inspect ): string {

        let inspectedObj = this.stack ?? this.message;

        if (inspectOptions.colors !== false)
            // inspectedObj = inspectedObj.replace(
            //     /Transformation ('\w+') using the ((?:Core|Bulk) API) Failed(!|:)/,
            //     (match, p1, p2, p3) => (
            //           styleText("red", "Transformation ")
            //         + styleText("cyan", p1)
            //         + styleText("red", " using the ")
            //         + styleText("green", p2)
            //         + styleText("red", ` Failed${p3}`)
            //     )
            // );

            inspectedObj = inspectedObj.replace(
                /TransformationError: Transformation ('\w+') using the ((?:Core|Bulk) API) Failed(!|:)/,
                (match, p1, p2, p3) => (
                    styleText("red", "TransformationError: ")
                    + "Transformation "
                    + styleText("cyan", p1)
                    + " using the "
                    + styleText("green", p2)
                    + ` Failed${p3}`
                )
            );

            inspectedObj = inspectedObj.replaceAll(
                /\[(Caused by|API Call)\]/g,
                (match, p1) => `[${styleText(p1 == 'Caused by' ? 'yellow' : 'cyan', p1)}]`
            );

            inspectedObj = inspectedObj.replaceAll(
                /\(.+?:\d+:\d+\)$/gm,
                (match) => styleText('gray', match)
            );

        return inspectedObj;

    }

}
/**
 * @inheritdoc TransformationError
 * @category Error Handling
 */
export namespace TransformationError {

    /* Public Exports */

    /**
     * Details about the {@link TransformationError}.
     * 
     * This interface defines the shared properties exposed by
     * {@link TransformationError} objects and accepted
     * via the `options` parameter of the class constructor.
     * 
     * For the actual options accepted by the class constructor,
     * see {@link ErrorOptions}.
     * 
     * @template ArgsT  The type of the {@link transformationArgs} property.
     * @template ApiT   The type of the {@link transformationApi} property.
     * 
     * @see             {@link ErrorOptions}
     */
    export type ErrorDetails <
        ArgsT extends any[] | IArguments = any[] | IArguments,
        ApiT extends TransformationApi = TransformationApi
    > = Partial<TransformationDetails.DetailsObject<ArgsT, ApiT>>;

    /**
     * Options that can be passed to the
     * {@link TransformationError} class constructor.
     * 
     * For the interface defining the shared properties exposed by
     * {@link TransformationError} objects and accepted
     * via the `options` parameter of the class constructor,
     * see {@link ErrorDetails}.
     * 
     * @see {@link ErrorDetails}
     */
    export interface ErrorOptions <ApiT extends TransformationApi = TransformationApi>
        extends globalThis.ErrorOptions, ErrorDetails<any[] | IArguments, ApiT>
    {

        /**
         * An array containing the arguments that were
         * originally passed to the designated {@link transformation}.
         * 
         * Can be a standard array or the {@link IArguments arguments}
         * array-like object accessible within the transformation function.
         */
        transformationArgs?: any[] | IArguments;

        /**
         * The {@link ApiCallMarker} object marking the API Call
         * that was ultimately responsible for triggering the
         * error being wrapped in a {@link TransformationError}.
         * 
         * The {@link ApiCallMarker.stack `stack`} of the
         * specified marker object will be appended to the
         * {@link TransformationError.stack `stack`}
         * of the {@link TransformationError} being constructed.
         * 
         * @internal
         */
        apiCallMarker?: ApiCallMarker;

    }


    /* Internal Exports */

    /**
     * A class used internally to mark the API Call ultimately
     * responsible for triggering a particular error.
     * 
     * Objects of this class are intended to be constructed
     * when the API Call first takes place and passed to
     * the appropriate functions of the internal API,
     * allowing them to eventually be passed to the
     * {@link TransformationError} constructor when
     * wrapping errors thrown during the transformations.
     * 
     * @internal
     */
    export class ApiCallMarker {

        /* Instance Properties */

        /**
         * The {@link TransformationName name} of the transformation being performed.
         */
        readonly transformation: TransformationName;

        /**
         * The truncated call stack generated during construction.
         * 
         * The `stack` will contain the call stack up until the
         * specified `transformation` is performed. All stack lines
         * *above* the designated transformation invocation will **not**
         * be present in the stack trace.
         */
        readonly stack?: string;


        /* Class Constructors */

        /**
         * Construct a new `APICallMarker` for the given `transformation`.
         * 
         * @param transformation    The {@link TransformationName name} of the
         *                          transformation being performed.
         */
        constructor ( transformation: TransformationName ) {

            const error = new Error();

            this.transformation = transformation;

            if (error.stack) {
                this.stack = error.stack.replace(
                    new RegExp(`.+?at (?:Module\\.)?${transformation} \\(.+?\\)$`, 'sm'),
                    `[API Call] ${transformation}`
                );
            }

        }

    }

}

/**
 * Indicates that a {@link TypeError} has occurred while
 * performing a transformation on the contents of a file.
 * 
 * A `TransformationTypeError` is an extension of {@link TypeError}
 * that provides additional useful properties ({@link expectedType},
 * {@link actualType}, and {@link actualValue}), as well as
 * a standard error message (whenever a custom message is not provided).
 * 
 * @category Error Handling
 * 
 * @categoryDescription Class Configuration
 * Class constants used to configure the `TransformationTypeError` class.
 * 
 * @categoryDescription Class Construction
 * Functions used to construct new instances of the `TransformationTypeError` class.
 * 
 * @categoryDescription Basic Error Details
 * Basic details about the error that occurred.
 * 
 * @categoryDescription Type Details
 * Details about the type mismatch that caused the error.
 */
export class TransformationTypeError
    extends TypeError
    implements TransformationTypeError.ErrorDetails
{

    /* Inherited Static Class Properties */

    /**
     * @category Class Configuration
     */
    static get stackTraceLimit (): number {

        return Error.stackTraceLimit;

    }
    static set stackTraceLimit ( value: number ) {

        Error.stackTraceLimit = value;

    }


    /* Instance Properties */

    /**
     * The {@link DataType type} or types that were expected,
     * if specified during construction.
     * 
     * Can be one of the
     * {@link DataType.TypeofOperatorResult `string` values returned by the `typeof` operator},
     * `null`, or the {@link DataType.ClassType name of a class surrounded with *single quotes* (`'`)}.
     * 
     * @see {@link actualType}
     * @see {@link actualValue}
     * 
     * @category Type Details
     */
    readonly expectedType?: DataType | DataType[];

    /**
     * The erroneous {@link DataType type} that was provided,
     * if specified during construction.
     * 
     * Can be one of the
     * {@link DataType.TypeofOperatorResult `string` values returned by the `typeof` operator},
     * `null`, or the {@link DataType.ClassType name of a class surrounded with *single quotes* (`'`)}.
     * 
     * @see {@link expectedType}
     * @see {@link actualValue}
     * 
     * @category Type Details
     */
    readonly actualType?: DataType;

    /**
     * The erroneous value that was provided, if specified during construction.
     * 
     * @see {@link expectedType}
     * @see {@link actualType}
     * 
     * @category Type Details
     */
    readonly actualValue?: any;


    /* Class Constructors */

    /**
     * Construct a new `TransformationTypeError` with a
     * basic default error message.
     * 
     * @category Class Construction
     */
    constructor ();
    /**
     * Construct a new `TransformationTypeError` with the specified `message`.
     * 
     * @param message   The error message to use.
     * 
     * @category        Class Construction
     */
    constructor ( message?: string );
    /**
     * Construct a new `TransformationTypeError` using the specified `options`.
     * 
     * The error message that is used is based on the specified `options`.
     * 
     * @param options   The {@link TransformationTypeError.GeneratedMessageErrorOptions optional error options} to use.
     * 
     * @category        Class Construction
     */
    constructor ( options?: TransformationTypeError.GeneratedMessageErrorOptions );
    /**
     * Construct a new `TransformationTypeError` using
     * the specified `message` and `options`.
     * 
     * @param message   The error message to use.
     * @param options   The {@link TransformationTypeError.BasicErrorOptions optional error options} to use.
     * 
     * @category        Class Construction
     */
    constructor ( message?: string, options?: TransformationTypeError.BasicErrorOptions );
    /**
     * Construct a new `TransformationTypeError`.
     * 
     * This is the implementation overload of this constructor,
     * which is provided for convenience.
     * 
     * See the other overloads for more information on the
     * behavior and usage of the class constructor.
     * 
     * @param messageOrOptions  The error message or 
     *                          {@link TransformationTypeError.GeneratedMessageErrorOptions optional error options} to use.
     * 
     * @param options           The {@link TransformationTypeError.BasicErrorOptions optional error options} to use
     *                          if `messageOrOptions` is a `string` (or `undefined`).
     * 
     * @category                Class Construction
     */
    constructor (
        messageOrOptions?: string | TransformationTypeError.GeneratedMessageErrorOptions,
        options?: TransformationTypeError.BasicErrorOptions
    );
    constructor (
        messageOrOptions?: string | TransformationTypeError.GeneratedMessageErrorOptions,
        options?: TransformationTypeError.BasicErrorOptions
    ) {

        const errorOptions = (
            typeof messageOrOptions == 'object'
                ? messageOrOptions
                : options
        );
        const message = (
            typeof messageOrOptions == 'string'
                ? messageOrOptions
                : errorOptions && errorOptions.expectedType && ('actualValue' in errorOptions || errorOptions.actualType)
                    ? (
                        "Expected "
                        + (
                            !Array.isArray(errorOptions.expectedType)
                                ? errorOptions.expectedType
                                : errorOptions.expectedType.length == 1
                                    ? errorOptions.expectedType[0]
                                    : errorOptions.expectedType.length == 2
                                        ? `${errorOptions.expectedType[0]} or ${errorOptions.expectedType[1]}`
                                        : errorOptions.expectedType.join(', ').replace(/,(?![^,]+,)/, ', or')
                        )
                        + ('dataDescription' in errorOptions && errorOptions.dataDescription
                            ? ` ${errorOptions.dataDescription}`
                            : "")
                        + " but received "
                        + ('actualValue' in errorOptions
                            ? getDataType(errorOptions.actualValue)
                            : errorOptions.actualType)
                        + "."
                    )
                    : "An invalid type of value was provided."
        );

        super(message, errorOptions);

        if (errorOptions) {
            this.expectedType = errorOptions.expectedType;
            this.actualValue = errorOptions.actualValue;

            if (errorOptions.actualType || 'actualValue' in errorOptions)
                this.actualType = errorOptions.actualType ?? getDataType(errorOptions.actualValue, false);
        }

    }


    /* Static Class Methods */

    /**
     * @hidden
     */
    static captureStackTrace ( targetObject: Error, constructorOpt?: Function ): void {

        Error.captureStackTrace(targetObject, constructorOpt);

    }
    /**
     * @hidden
     */
    static prepareStackTrace ( err: Error, stackTraces: NodeJS.CallSite[] ): any {

        return Error.prepareStackTrace(err, stackTraces);

    }


    /* Inherited Properties */
    //#region

    /**
     * @category Basic Error Details
     */
    get message (): string {

        return super.message;

    }
    set message ( value: string ) {

        super.message = value;

    }

    /**
     * @category Basic Error Details
     */
    get name (): string {

        return super.name;

    }
    set name ( value: string ) {

        super.name = value;

    }

    /**
     * @category Basic Error Details
     */
    get cause (): unknown | undefined {

        return super.cause;

    }
    set cause ( value: unknown | undefined ) {

        super.cause = value;

    }

    /**
     * @category Basic Error Details
     */
    get stack (): string | undefined {

        return super.stack;

    }
    set stack ( value: string | undefined ) {

        super.stack = value;

    }

    // #endregion

}
/**
 * @inheritdoc TransformationTypeError
 * @category Error Handling
 */
export namespace TransformationTypeError {

    /**
     * Details about the {@link TransformationTypeError}.
     * 
     * This interface defines the shared properties exposed by
     * {@link TransformationTypeError} objects and accepted
     * via the `options` parameter of the class constructor.
     * 
     * For the actual options accepted by the class constructor,
     * see {@link BasicErrorOptions} and {@link GeneratedMessageErrorOptions}.
     * 
     * @see {@link BasicErrorOptions}
     * @see {@link GeneratedMessageErrorOptions}
     */
    export interface ErrorDetails {

        /**
         * The {@link DataType type} or types that were expected.
         * 
         * Can be one of the
         * {@link DataType.TypeofOperatorResult `string` values returned by the `typeof` operator},
         * `null`, or the {@link DataType.ClassType name of a class surrounded with *single quotes* (`'`)}.
         * 
         * @see {@link actualType}
         * @see {@link actualValue}
         */
        expectedType?: DataType | DataType[];

        /**
         * The erroneous {@link DataType type} that was provided.
         * 
         * Can be one of the
         * {@link DataType.TypeofOperatorResult `string` values returned by the `typeof` operator},
         * `null`, or the {@link DataType.ClassType name of a class surrounded with *single quotes* (`'`)}.
         * 
         * @see {@link expectedType}
         * @see {@link actualValue}
         */
        actualType?: DataType;

        /**
         * The erroneous value that was provided.
         * 
         * @see {@link expectedType}
         * @see {@link actualType}
         */
        actualValue?: any;

    }

    /**
     * Basic options that can be passed to any
     * overload of the {@link TransformationError}
     * class constructor.
     * 
     * For the options that can only be passed to the
     * `options`-only overload of the {@link TransformationError}
     * class constructor, see {@link GeneratedMessageErrorOptions}.
     * 
     * For the interface defining the shared properties exposed by
     * {@link TransformationError} objects and accepted via the `options`
     * parameter of the class constructor, see {@link ErrorDetails}.
     * 
     * @see {@link ErrorDetails}
     * @see {@link GeneratedMessageErrorOptions}
     */
    export interface BasicErrorOptions extends globalThis.ErrorOptions, ErrorDetails {}
    
    /**
     * Options that can be passed to the `options`-only overload
     * of the {@link TransformationError} class constructor.
     * 
     * For the options that can be passed to any `options`-only
     * overload of the {@link TransformationError} class constructor,
     * see {@link BasicErrorOptions}.
     * 
     * @see {@link ErrorDetails}
     * @see {@link BasicErrorOptions}
     */
    export interface GeneratedMessageErrorOptions extends BasicErrorOptions {

        /**
         * A description of the data that caused the error
         * to be used when generating the error message.
         * 
         * Appears in the error message in the format:
         * `Expected ${actualType} ${dataDescription} but received ${expectedType}`.
         * 
         * @example
         * The following description:
         * ```ts
         * { dataDescription: "for the 'foobar' option" }
         * ```
         * 
         * ...results in the error message:
         * ```txt
         * Expected string or number for the 'foobar' option but received 'Buffer'.
         * ```
         */
        dataDescription?: string;

    }

}


/* Transformation Option Validation & Management */

/**
 * A class capable of managing the {@link AllTransformationOptions transformation options}
 * used when performing file transformations.
 * 
 * As opposed to just using a regular `object`, a `TransformationOptionManager` validates all
 * options anytime they are modified, allows for specific options to be marked as *unsupported*, and
 * prevents the addition or removal of any of the designated transformation options.
 * 
 * > [!WARNING]
 * > `TransformationOptionManager` objects should not be constructed directly using the `new` operator.
 * > Instead, use the static {@link newManager `newManager()`} method to create new `TransformationOptionManager` objects.
 * 
 * @template UnsupportedOptionsT
 *    The names of the {@link AllTransformationOptions transformation options}
 *    to be marked as *unsupported*.
 * 
 *    Unsupported transformation options will not be present on the
 *    class instance and cannot be added back to the object.
 * 
 * @see {@link newManager `newManager()`}
 * @see {@link TransformationOptionManager.DefaultOptionManager}
 * 
 * @category Option Management
 * 
 * @categoryDescription Class Construction
 * Functions used to construct new instances
 * of the `TransformationOptionManager` class.
 * 
 * @categoryDescription Option Testing
 * Methods used to test the existence or value of one
 * or more {@link AllTransformationOptions Transformation Options}
 * within a `TransformationOptionManager` object.
 * 
 * @categoryDescription Option Management
 * Methods used to add, update, and remove {@link AllTransformationOptions Transformation Options}
 * within a `TransformationOptionManager` object.
 * 
 * @categoryDescription Transformation Options
 * The {@link AllTransformationOptions Transformation Options}
 * maintained within a `TransformationOptionManager` object.
 */
export class TransformationOptionManager <UnsupportedOptionsT extends keyof AllTransformationOptions = never>
    implements AllTransformationOptions
{

    /* Instance Properties */

    /**
     * A raw object used to store the transformation options.
     * 
     * The {@link rawObject `rawObject()`} method can be used
     * to get a *copy* of this object, optionally {@link Object.freeze frozen}
     * and/or {@link Object.seal sealed}.
     */
    #options: AllTransformationOptions = {};

    /**
     * The number of distinct options currently being
     * managed by this object.
     */
    #optionCount: number = 0;


    // Transformation Options
    //#region 

    /**
     * @inheritDoc AllTransformationOptions.anyFirstChunkStart
     * @category Transformation Options
     */
    get anyFirstChunkStart (): boolean | undefined {

        return this.#getOption('anyFirstChunkStart');

    }
    set anyFirstChunkStart ( value: boolean | undefined ) {

        this.#setOption('anyFirstChunkStart', value);

    }
    
    /**
     * @inheritDoc AllTransformationOptions.anyLastChunkEnd
     * @category Transformation Options
     */
    get anyLastChunkEnd (): boolean | undefined {

        return this.#getOption('anyLastChunkEnd');

    }
    set anyLastChunkEnd ( value: boolean | undefined ) {

        this.#setOption('anyLastChunkEnd', value);

    }

    /** 
     * @inheritDoc AllTransformationOptions.allowOnlyChunkStart
     * @category Transformation Options
     */
    get allowOnlyChunkStart (): boolean | undefined {

        return this.#getOption('allowOnlyChunkStart');

    }
    set allowOnlyChunkStart ( value: boolean | undefined ) {

        this.#setOption('allowOnlyChunkStart', value);

    }

    /** 
     * @inheritDoc AllTransformationOptions.allowOnlyChunkEnd
     * @category Transformation Options
     */
    get allowOnlyChunkEnd (): boolean | undefined {

        return this.#getOption('allowOnlyChunkEnd');

    }
    set allowOnlyChunkEnd ( value: boolean | undefined ) {

        this.#setOption('allowOnlyChunkEnd', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.caseInsensitive
     * @category Transformation Options
     */
    get caseInsensitive (): boolean | undefined {

        return this.#getOption('caseInsensitive');

    }
    set caseInsensitive ( value: boolean | undefined ) {

        this.#setOption('caseInsensitive', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.chunkBehavior
     * @category Transformation Options
     */
    get chunkBehavior (): StreamingOptions.ChunkBehavior | undefined {

        return this.#getOption('chunkBehavior');

    }
    set chunkBehavior ( value: StreamingOptions.ChunkBehavior | undefined ) {

        this.#setOption('chunkBehavior', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.chunkEnd
     * @category Transformation Options
     */
    get chunkEnd (): MatchTarget | undefined {

        return this.#getOption('chunkEnd');

    }
    set chunkEnd ( value: MatchTarget | undefined ) {

        this.#setOption('chunkEnd', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.chunkFilter
     * @category Transformation Options
     */
    get chunkFilter (): StreamingOptions.ChunkFilterFunction | undefined {

        return this.#getOption('chunkFilter');

    }
    set chunkFilter ( value: StreamingOptions.ChunkFilterFunction | undefined ) {

        this.#setOption('chunkFilter', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.chunkHandler
     * @category Transformation Options
     */
    get chunkHandler (): StreamingOptions.ChunkHandlerFunction | undefined {

        return this.#getOption('chunkHandler');

    }
    set chunkHandler ( value: StreamingOptions.ChunkHandlerFunction | undefined ) {

        this.#setOption('chunkHandler', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.chunkStart
     * @category Transformation Options
     */
    get chunkStart (): MatchTarget | undefined {

        return this.#getOption('chunkStart');

    }
    set chunkStart ( value: MatchTarget | undefined ) {

        this.#setOption('chunkStart', value);

    }

    /** 
     * @inheritDoc AllTransformationOptions.contentType
     * @category Transformation Options
     */
    get contentType (): ContentType.OptionValue | undefined {

        return this.#getOption('contentType');

    }
    set contentType ( value: ContentType.OptionValue | undefined ) {

        this.#setOption('contentType', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.contentTypeHandler
     * @category Transformation Options
     */
    get contentTypeHandler (): BaseOptions.ContentTypeHandler | undefined {

        return this.#getOption('contentTypeHandler');

    }
    set contentTypeHandler ( value: BaseOptions.ContentTypeHandler | undefined ) {

        this.#setOption('contentTypeHandler', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.encoding
     * @category Transformation Options
     */
    get encoding (): BufferEncoding | undefined {

        return this.#getOption('encoding');

    }
    set encoding ( value: BufferEncoding | undefined ) {

        this.#setOption('encoding', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.fileExtensionContentTypes
     * @category Transformation Options
     */
    get fileExtensionContentTypes (): BaseOptions.FileExtensionContentTypeMap | undefined {

        return this.#getOption('fileExtensionContentTypes');

    }
    set fileExtensionContentTypes ( value: BaseOptions.FileExtensionContentTypeMap | undefined ) {

        this.#setOption('fileExtensionContentTypes', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.fileFilter
     * @category Transformation Options
     */
    get fileFilter (): BaseOptions.FileFilterFunction | undefined {

        return this.#getOption('fileFilter');

    }
    set fileFilter ( value: BaseOptions.FileFilterFunction | undefined ) {

        this.#setOption('fileFilter', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.limit
     * @category Transformation Options
     */
    get limit (): SearchOptions.Limit | undefined {

        return this.#getOption('limit');

    }
    set limit ( value: SearchOptions.Limit | undefined ) {

        this.#setOption('limit', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.matchFileLineEndings
     * @category Transformation Options
     */
    get matchFileLineEndings (): boolean | undefined {

        return this.#getOption('matchFileLineEndings');

    }
    set matchFileLineEndings ( value: boolean | undefined ) {

        this.#setOption('matchFileLineEndings', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.matchFilter
     * @category Transformation Options
     */
    get matchFilter (): SearchOptions.MatchFilterFunction | undefined {

        return this.#getOption('matchFilter');

    }
    set matchFilter ( value: SearchOptions.MatchFilterFunction | undefined ) {

        this.#setOption('matchFilter', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.maxChunkBufferSize
     * @category Transformation Options
     */
    get maxChunkBufferSize (): number | undefined {

        return this.#getOption('maxChunkBufferSize');

    }
    set maxChunkBufferSize ( value: number | undefined ) {

        this.#setOption('maxChunkBufferSize', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.maxChunkLength
     * @category Transformation Options
     */
    get maxChunkLength (): number | undefined {

        return this.#getOption('maxChunkLength');

    }
    set maxChunkLength ( value: number | undefined ) {

        this.#setOption('maxChunkLength', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.minChunkLength
     * @category Transformation Options
     */
    get minChunkLength (): number | undefined {

        return this.#getOption('minChunkLength');

    }
    set minChunkLength ( value: number | undefined ) {

        this.#setOption('minChunkLength', value);

    }

    /** 
     * @inheritDoc AllTransformationOptions.optionOverrides
     * @category Transformation Options
     */
    get optionOverrides (): BaseOptions.OptionOverridesHandler | undefined {

        return this.#getOption('optionOverrides');

    }
    set optionOverrides ( value: BaseOptions.OptionOverridesHandler | undefined ) {

        this.#setOption('optionOverrides', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.errorReportingLevel
     * @category Transformation Options
     */
    get errorReportingLevel (): BaseOptions.ErrorReportingLevel | undefined {

        return this.#getOption('errorReportingLevel');

    }
    set errorReportingLevel ( value: BaseOptions.ErrorReportingLevel | undefined ) {

        this.#setOption('errorReportingLevel', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.requiredChunkContents
     * @category Transformation Options
     */
    get requiredChunkContents (): MatchTarget | undefined {

        return this.#getOption('requiredChunkContents');

    }
    set requiredChunkContents ( value: MatchTarget | undefined ) {

        this.#setOption('requiredChunkContents', value);

    }
    
    /** 
     * @inheritDoc AllTransformationOptions.searchFromEnd
     * @category Transformation Options
     */
    get searchFromEnd (): boolean | undefined {

        return this.#getOption('searchFromEnd');

    }
    set searchFromEnd ( value: boolean | undefined ) {

        this.#setOption('searchFromEnd', value);

    }

    //#endregion


    /* Class Construction */

    /**
     * Construct a new `TransformationOptionManager` object.
     * 
     * > [!WARNING]
     * > This constructor should not be directly invoked using
     * > the `new` operator. Instead, use the {@link newManager `newManager()`}
     * > class method to create new `TransformationOptionManager` objects.
     * 
     * @param unsupportedOptions
     *    An array containing the names of any unsupported
     *    {@link AllTransformationOptions transformation options}.
     * 
     *    Unsupported transformation options will not be present on the
     *    class instance and cannot be added back to the object.
     * 
     *    Can be an empty array, `null`, or `undefined` to indicate
     *    that the new object should contain all available
     *    {@link AllTransformationOptions transformation options}.
     * 
     * @param optionsOrManager
     *    Optional initial values for the transformation options. 
     * 
     *    Can be specified as a {@link AllTransformationOptions raw object}
     *    or as another `TransformationOptionManager` object to be
     *    cloned to the new object.
     * 
     * @param validated
     *    Specifies whether the designated `options` have already
     *    been {@link validateOptions validated}, or contains an
     *    array containing the names of any unsupported
     *    {@link AllTransformationOptions transformation options}.
     * 
     * @see {@link newManager `newManager()`}
     * @category Class Construction
     */
    protected constructor (
        unsupportedOptions?: UnsupportedOptionsT[] | null,
        optionsOrManager?: AllTransformationOptions | TransformationOptionManager | null,
        validated?: boolean
    ) {

        if (unsupportedOptions && unsupportedOptions.length > 0)
            unsupportedOptions.forEach((option) => (delete this[option]));

        // Prevent the addition of any disabled, unrecognized, or unsupported properties
        Object.seal(this);

        if (optionsOrManager)
            this.copyFrom(optionsOrManager, validated as boolean);

    }

    /**
     * Create a new, empty `TransformationOptionManager` object.
     * 
     * This method should **always** be used over directly
     * invoking the class constructor using the `new` operator.
     * 
     * @template UnsupportedOptionsT
     *    The names of the {@link AllTransformationOptions transformation options}
     *    to be marked as *unsupported*.
     * 
     * @param unsupportedOptions
     *    An array containing the names of any unsupported
     *    {@link AllTransformationOptions transformation options}.
     * 
     *    Unsupported transformation options will not be present on the
     *    class instance and cannot be added back to the object.
     * 
     * @returns
     *    A new `TransformationOptionManager` object,
     *    optionally containing the specified `options` and
     *    without any of the specified `unsupportedOptions`.
     * 
     * @throws
     *    An {@link Error} if any of the specified `options` are invalid.
     * 
     * @category Class Construction
     */
    static newManager <UnsupportedOptionsT extends keyof AllTransformationOptions = never> (
        unsupportedOptions?: UnsupportedOptionsT[] | null
    ): TransformationOptionManager.LimitedManager<UnsupportedOptionsT>;
    /**
     * Create a new `TransformationOptionManager` object,
     * optionally with the specified `options`.
     * 
     * This method should **always** be used over directly
     * invoking the class constructor using the `new` operator.
     * 
     * @template UnsupportedOptionsT
     *    The names of the {@link AllTransformationOptions transformation options}
     *    to be marked as *unsupported*.
     * 
     * @param unsupportedOptions
     *    An array containing the names of any unsupported
     *    {@link AllTransformationOptions transformation options}.
     * 
     *    Unsupported transformation options will not be present on the
     *    class instance and cannot be added back to the object.
     * 
     * @param options
     *    Optional initial values for the transformation options.
     * 
     *    The values of the transformation options are copied
     *    to the new object using the {@link copyFrom `copyFrom()`} method.
     * 
     * @param validated
     *    Indicates if the specified `options` have already
     *    been {@link validateOptions validated}.
     * 
     *    When `true`, the specified `options` will not be passed to
     *    {@link validateOptions `validateOptions()`} before being
     *    set in the `TransformationOptionManager` object.
     * 
     *    Defaults to `false`.
     * 
     * @returns
     *    A new `TransformationOptionManager` object,
     *    optionally containing the specified `options` and
     *    without any of the specified `unsupportedOptions`.
     * 
     * @throws
     *    An {@link Error} if any of the specified `options` are invalid.
     * 
     * @category Class Construction
     */
    static newManager <UnsupportedOptionsT extends keyof AllTransformationOptions = never> (
        unsupportedOptions?: UnsupportedOptionsT[] | null,
        options?: AllTransformationOptions | null,
        validated?: boolean,
    ): TransformationOptionManager.LimitedManager<UnsupportedOptionsT>;
    /**
     * Create a new `TransformationOptionManager` object,
     * optionally by cloning the specified `manager` object.
     * 
     * This method should **always** be used over directly
     * invoking the class constructor using the `new` operator.
     * 
     * @template UnsupportedOptionsT
     *    The names of the {@link AllTransformationOptions transformation options}
     *    to be marked as *unsupported*.
     * 
     * @param unsupportedOptions
     *    An array containing the names of any unsupported
     *    {@link AllTransformationOptions transformation options}.
     * 
     *    Unsupported transformation options will not be present on the
     *    class instance and cannot be added back to the object.
     * 
     * @param manager
     *    The `TransformationOptionManager` object being cloned.
     * 
     *    The object is cloned using the {@link copyFrom `copyFrom()`} method.
     * 
     * @returns
     *    A new `TransformationOptionManager` object,
     *    optionally containing the specified `options` and
     *    without any of the specified `unsupportedOptions`.
     * 
     * @category Class Construction
     */
    static newManager <UnsupportedOptionsT extends keyof AllTransformationOptions = never> (
        unsupportedOptions?: UnsupportedOptionsT[] | null,
        manager?: TransformationOptionManager | null
    ): TransformationOptionManager.LimitedManager<UnsupportedOptionsT>;
    static newManager <UnsupportedOptionsT extends keyof AllTransformationOptions = never> (
        unsupportedOptions?: UnsupportedOptionsT[] | null,
        optionsOrManager?: AllTransformationOptions | TransformationOptionManager | null,
        validated?: boolean
    ): TransformationOptionManager.LimitedManager<UnsupportedOptionsT> {

        return new TransformationOptionManager(unsupportedOptions, optionsOrManager, validated);

    }


    /* Public Instance Methods */

    /**
     * Remove the specified {@link AllTransformationOptions transformation `option`}
     * from this object.
     * 
     * This method works the same as using the `delete` operator
     * on the {@link rawObject underlying raw `object`}.
     * 
     * Note that this operation does **not** always have
     * the same effect as explicitly setting the value of
     * the transformation option to `undefined`.
     * 
     * @param option
     *    The name of the
     *    {@link AllTransformationOptions transformation option}
     *    being removed from this object.                             
     * 
     * @param validateNewOptions
     *    Indicates if the resulting {@link AllTransformationOptions transformation options}
     *    still set in this object should be {@link validate validated}.
     * 
     *    Defaults to `true`.
     * 
     * @returns
     *    `this` object.
     * 
     * @category Option Management
     */
    clearOptions (
        option: keyof AllTransformationOptions,
        validateNewOptions?: boolean
    ): this
    /**
     * Remove all of the specified {@link AllTransformationOptions transformation `options`}
     * from this object.
     * 
     * This method works the same as using the `delete` operator
     * on the {@link rawObject underlying raw `object`}.
     * 
     * Note that this operation does **not** always have
     * the same effect as explicitly setting the value of
     * the transformation options to `undefined`.
     * 
     * @param option
     *    An array containing the names of the
     *    {@link AllTransformationOptions transformation options}
     *    being removed from this object.                             
     * 
     * @param validateNewOptions
     *    Indicates if the resulting {@link AllTransformationOptions transformation options}
     *    still set in this object should be {@link validate validated}.
     * 
     *    Defaults to `true`.
     * 
     * @returns
     *    `this` object.
     * 
     * @category Option Management
     */
    clearOptions (
        options: (keyof AllTransformationOptions)[],
        validateNewOptions?: boolean
    ): this;
    clearOptions (
        options: (keyof AllTransformationOptions | (keyof AllTransformationOptions)[]),
        validateNewOptions?: boolean
    ): this {

        (Array.isArray(options) ? options : [options]).forEach((option) => {

            if (option in this.#options) {
                delete this.#options[option];
                this.#optionCount--;
            }

        });

        if (validateNewOptions !== false)
            validateOptions(this)

        return this;

    }
    /**
     * {@inheritDoc clearOptions(0)}
     * 
     * An alias for {@link clearOptions `clearOptions()`}.
     * 
     * @param option
     *    The name of the
     *    {@link AllTransformationOptions transformation option}
     *    being removed from this object.                             
     * 
     * @param validateNewOptions
     *    Indicates if the resulting {@link AllTransformationOptions transformation options}
     *    still set in this object should be {@link validate validated}.
     * 
     *    Defaults to `true`.
     * 
     * @category Option Management
     */
    delete (
        option: keyof AllTransformationOptions,
        validateNewOptions?: boolean
    ): this
    /**
     * {@inheritDoc clearOptions(1)}
     * 
     * An alias for {@link clearOptions `clearOptions()`}.
     * 
     * @param option
     *    An array containing the names of the
     *    {@link AllTransformationOptions transformation options}
     *    being removed from this object.                             
     * 
     * @param validateNewOptions
     *    Indicates if the resulting {@link AllTransformationOptions transformation options}
     *    still set in this object should be {@link validate validated}.
     * 
     *    Defaults to `true`.
     * 
     * @category Option Management
     */
    delete (
        options: (keyof AllTransformationOptions)[],
        validateNewOptions?: boolean
    ): this;
    delete (
        options: (keyof AllTransformationOptions | (keyof AllTransformationOptions)[]),
        validateNewOptions?: boolean
    ): this {

        return this.clearOptions(options as any, validateNewOptions);

    }

    /**
     * Copy all of the valid properties from the specified
     * `options` object to this object.
     * 
     * The values of the {@link AllTransformationOptions transformation options}
     * are copied using the {@link structuredClone `structuredClone()`} function.
     * 
     * @param options
     *    The {@link AllTransformationOptions transformation options}
     *    to be copied to this object.
     * 
     * @param validated
     *    Indicates if the specified `options` have already
     *    been {@link validateOptions validated}.
     * 
     *    When `true`, the specified `options` will not be passed to
     *    {@link validateOptions `validateOptions()`} before being
     *    set in the `TransformationOptionManager` object.
     * 
     *    Defaults to `false`.
     * 
     * @returns
     *    `this` object.
     * 
     * @see {@link structuredClone `structuredClone()`}
     * @category Option Management
     */
    copyFrom ( options: AllTransformationOptions, validated?: boolean ): this;
    /**
     * Copy all of the valid properties from the specified
     * `options` object to this object.
     * 
     * The values of the {@link AllTransformationOptions transformation options}
     * are copied using the {@link structuredClone `structuredClone()`} function.
     * 
     * @param options       The {@link AllTransformationOptions transformation options}
     *                      to be copied to this object.
     * 
     * @returns             `this` object.
     * 
     * @see                 {@link structuredClone `structuredClone()`}
     * 
     * @category Option Management
     */
    copyFrom ( options: TransformationOptionManager ): this;
    copyFrom ( options: AllTransformationOptions | TransformationOptionManager, validated?: boolean ): this {

        const hasExistingOptions = this.#optionCount > 0;

        if (options instanceof TransformationOptionManager) {
            this.copyFrom(options.#options);
        }
        else if (options) {            
            if (!validated)
                validateOptions(options);
            
            AllTransformationOptions.OPTION_NAMES.forEach((option) => {

                if (option in this && option in options) {
                    this.#options[option] = (
                        typeof options[option] == 'object' && options[option] !== null
                            ? structuredClone(options[option])
                            : options[option]
                    ) as any;
                }

            });
        }
        
        if (hasExistingOptions)
            this.validate();

        return this;

    }

    /**
     * Check if this object contains the specified
     * {@link AllTransformationOptions transformation `option`}.
     * 
     * This method works the same as using the `in` operator
     * on the {@link rawObject underlying raw `object`}.
     * 
     * @template T
     *    The type of the `option` argument.
     * 
     * @param option
     *    The name of the {@link AllTransformationOptions transformation option}
     *    to test for.
     * 
     * @returns
     *    `true` if this object contains the specified `option`.
     * 
     *    Otherwise, returns `false`.
     * 
     * @category Option Testing
     */
    hasOptions <T extends TransformationOptionManager.SupportedOptions<UnsupportedOptionsT>> (
        option: T
    ): this is TransformationOptionManager.AssertedManagerOption<T>;
    /**
     * Check if this object contains all of the specified
     * {@link AllTransformationOptions transformation `options`}.
     * 
     * This method works the same as using the `in` operator
     * on the {@link rawObject underlying raw `object`}.
     * 
     * @template T
     *    The type of the `options` argument.
     * 
     * @param options
     *    The names of the {@link AllTransformationOptions transformation options}
     *    to test for.
     * 
     * @returns
     *    `true` if this object contains all of the specified `options`.
     * 
     *    Otherwise, returns `false`.
     * 
     * @category Option Testing
     */
    hasOptions <T extends TransformationOptionManager.SupportedOptions<UnsupportedOptionsT>> (
        ...options: T[]
    ): this is TransformationOptionManager.AssertedManagerOption<T>;
    hasOptions <T extends TransformationOptionManager.SupportedOptions<UnsupportedOptionsT>> (
       ...options: T[]
    ): this is TransformationOptionManager.AssertedManagerOption<T> {

        for (let i = 0; i < options.length; i++)
            if (!(options[i]! in this.#options))
                return false;

        return true;

    }
    /**
     * {@inheritDoc hasOptions(0)}
     * 
     * An alias for {@link hasOptions `hasOptions()`}.
     * 
     * @template T      The type of the `option` argument.
     * 
     * @param option    The name of the {@link AllTransformationOptions transformation option}
     *                  to test for.
     * 
     * @category Option Testing
     */
    in <T extends TransformationOptionManager.SupportedOptions<UnsupportedOptionsT>> (
        option: T
    ): this is TransformationOptionManager.AssertedManagerOption<T>;
    /**
     * {@inheritDoc hasOptions(1)}
     * 
     * Check if this object contains all of the specified
     * {@link AllTransformationOptions transformation `options`}.
     * 
     * This method works the same as using the `in` operator
     * on the {@link rawObject underlying raw `object`}.
     * 
     * @template T      The type of the `options` argument.
     * 
     * @param options   The names of the {@link AllTransformationOptions transformation options}
     *                  to test for.
     * 
     * @category Option Testing
     */
    in <T extends TransformationOptionManager.SupportedOptions<UnsupportedOptionsT>> (
        ...options: T[]
    ): this is TransformationOptionManager.AssertedManagerOption<T>;
    in <T extends TransformationOptionManager.SupportedOptions<UnsupportedOptionsT>> (
       ...options: T[]
    ): this is TransformationOptionManager.AssertedManagerOption<T> {

        return this.hasOptions(...options);

    }

    /**
     * {@link validateOptions Validate} the
     * {@link AllTransformationOptions transformation options}
     * currently set in this object.
     * 
     * > [!TIP]
     * > This method is generally more efficient than simply
     * > passing this object to {@link validateOptions `validateOptions()`},
     * > as this method can bypass the getter methods entirely and validate
     * > all of the options at once.
     * 
     * @param validationOptions     Optional {@link validateOptions.ValidationOptions validation options}
     *                              to use when {@link validateOptions validating} this object.
     * 
     * @see                         {@link validateOptions `validateOptions()`}
     * @category Option Testing
     */
    validate ( validationOptions?: validateOptions.ValidationOptions ): void;
    /**
     * {@link validateOptions Validate} the
     * {@link AllTransformationOptions transformation options}
     * currently set in this object.
     * 
     * > [!TIP]
     * > This method is generally more efficient than simply
     * > passing this object to {@link validateOptions `validateOptions()`},
     * > as this method can bypass the getter methods entirely and validate
     * > all of the options at once.
     * 
     * @param validationOptions     Optional {@link validateOptions.ValidationOptions validation options}
     *                              to use when {@link validateOptions validating} this object.
     * 
     * @returns                     `true` if the {@link AllTransformationOptions transformation options}
     *                              currently set in this object are considered to be {@link validateOptions valid}
     *                              or `false` if they are not.
     * 
     * @see                         {@link validateOptions `validateOptions()`}
     * @category Option Testing
     */
    validate ( validationOptions?: validateOptions.ValidationOptions & { throwCause: false } ): boolean;
    validate ( validationOptions?: validateOptions.ValidationOptions ): boolean {

        return validateOptions(this.#options, validationOptions) as any;

    }

    /**
     * Get a new raw `object` containing the
     * {@link AllTransformationOptions transformation options}
     * from this object.
     * 
     * @template FrozenT
     *    The type of the `freeze` argument.
     * 
     * @param seal
     *    Indicates whether or not the new `object`
     *    should be {@link Object.seal sealed}.
     * 
     *    Defaults to `false`.
     * 
     * @param freeze
     *    Indicates whether or not the new `object`
     *    should be {@link Object.freeze frozen}.
     * 
     *    Defaults to `false`.
     * 
     * @returns 
     *    A new raw `object` containing all of the
     *    {@link AllTransformationOptions transformation options}
     *    from this object.
     * 
     * @category Option Management
     */
    rawObject <FrozenT extends boolean = false> (
        seal?: boolean,
        freeze?: FrozenT
    ): TransformationOptionManager.RawObjectType<UnsupportedOptionsT, FrozenT> {

        let obj = structuredClone(this.#options);

        if (seal)
            Object.seal(obj);
        if (freeze)
            Object.freeze(obj);

        return obj;

    }


    /* Private Instance Methods */

    /**
     * Retrieve the value of the specified
     * {@link AllTransformationOptions transformation `option`}.
     * 
     * This helper function supports the *getter* functions
     * for all of the {@link AllTransformationOptions transformation options}.
     * 
     * @template OptionT    The type of the `option` argument.
     * 
     * @param option        The name of the {@link AllTransformationOptions transformation option}
     *                      whose value is to be retrieved.
     * 
     * @returns             The value of the specified
     *                      {@link AllTransformationOptions transformation `option`}
     *                      or `undefined` if it has not been set.
     * 
     * @category            Option Management
     */
    #getOption <OptionT extends keyof AllTransformationOptions> (
        option: OptionT
    ): AllTransformationOptions[OptionT] {

        return this.#options[option];

    }

    /**
     * Set the value of the specified
     * {@link AllTransformationOptions transformation `option`}.
     * 
     * This helper function supports the *setter* functions
     * for all of the {@link AllTransformationOptions transformation options}.
     * 
     * @template OptionT    The type of the `option` argument.
     * 
     * @param option        The name of the {@link AllTransformationOptions transformation option}
     *                      whose value is being set.
     * 
     * @param value         The new value for the specified
     *                      {@link AllTransformationOptions transformation `option`}.
     * 
     * @returns             `value`
     * 
     * @category            Option Management
     */
    #setOption <OptionT extends keyof AllTransformationOptions> (
        option: OptionT,
        value: AllTransformationOptions[OptionT],
        validated: boolean = false
    ): AllTransformationOptions[OptionT] {

        if (!validated)
            validateOptions.checkCandidate(this.#options, option, value);
        
        if (!(option in this.#options))
            this.#optionCount++;

        return this.#options[option] = value;

    }


    /* Static Initialization */

    static {

        // Prevent the addition of any disabled, unrecognized,
        // or unsupported properties on the object prototype itself.
        Object.seal(this.prototype);

    }

}
/**
 * @inheritdoc TransformationOptionManager
 * @category Option Management
 */
export namespace TransformationOptionManager {

    export type SupportedOptions <UnsupportedOptionsT extends keyof AllTransformationOptions = never> = Extract<
        keyof TransformationOptionManager<UnsupportedOptionsT>,
        keyof AllTransformationOptions
    >;

    export type AssertedManagerOption <T extends SupportedOptions> = (
        TransformationOptionManager
        & { [K in T]: Required<AllTransformationOptions>[K]; }
    );

    /**
     * A type representing a {@link TransformationOptionManager}
     * object that does not contain any {@link AllTransformationOptions transformation options}
     * considered to be *unsupported*.
     * 
     * @template UnsupportedOptionsT    The names of the {@link AllTransformationOptions transformation options}
     *                                  to be marked as *unsupported*.
     */
    export type LimitedManager <UnsupportedOptionsT extends keyof AllTransformationOptions = never> = Omit<
        TransformationOptionManager<UnsupportedOptionsT>,
        UnsupportedOptionsT
    >;

    /**
     * A raw `object` type containing any {@link AllTransformationOptions transformation options}
     * that were set in an {@link TransformationOptionManager} object.
     * 
     * Any {@link AllTransformationOptions transformation options} considered
     * to be *unsupported* will **not** be present in the raw `object`.
     * 
     * @template UnsupportedOptionsT    The names of the {@link AllTransformationOptions transformation options}
     *                                  to be marked as *unsupported*.
     * 
     * @template FrozenT                Indicates whether or not the raw `object`
     *                                  has been {@link Object.freeze frozen}.
     */
    export type RawObjectType <
        UnsupportedOptionsT extends keyof AllTransformationOptions = never,
        FrozenT extends boolean = false
    > = (
        FrozenT extends true
            ? Readonly<Omit<AllTransformationOptions, UnsupportedOptionsT>>
            : Omit<AllTransformationOptions, UnsupportedOptionsT>
    );

    /**
     * A class capable of managing the
     * used when performing file transformations.
     * 
     * As opposed to just using a regular `object`, a `DefaultOptionManager` validates all
     * options anytime they are modified, as well as preventing the addition or removal
     * of any of the supported options.
     * 
     * Unlike the base {@link TransformationOptionManager}, `DefaultOptionManager` objects
     * can and should be constructed directly using the `new` operator.
     * 
     * @see {@link TransformationOptionManager}
     * 
     * @categoryDescription Class Construction
     * Functions used to construct new instances
     * of the `DefaultOptionManager` class.
     * 
     * @categoryDescription Option Testing
     * Methods used to test the existence or value of one
     * or more {@link AllTransformationOptions Transformation Options}
     * within a `DefaultOptionManager` object.
     * 
     * @categoryDescription Option Management
     * Methods used to add, update, and remove {@link AllTransformationOptions Transformation Options}
     * within a `DefaultOptionManager` object.
     * 
     * @categoryDescription Transformation Options
     * The {@link AllTransformationOptions Transformation Options}
     * maintained within a `DefaultOptionManager` object.
     */
    export class DefaultOptionManager
        extends TransformationOptionManager<PluginConfiguration.DefaultTransformationOptions.UnsupportedOptions>
    {

        /**
         * Construct a new, empty `DefaultOptionManager` object.
         * 
         * @category Class Construction
         */
        constructor ();
        /**
         * Construct a new `DefaultOptionManager` object,
         * optionally with the specified default `options`.
         * 
         *                      to use.
         * 
         *                      The values of the transformation options are copied
         *                      to the new object using the {@link copyFrom `copyFrom()`} method.
         * 
         * @param validated     Indicates if the specified `options` have already
         *                      been {@link validateOptions validated}.
         * 
         *                      When `true`, the specified `options` will not be passed to
         *                      {@link validateOptions `validateOptions()`} before being
         *                      set in the `TransformationOptionManager` object.
         * 
         *                      Defaults to `false`.
         * 
         * @throws              An {@link Error} if any of the specified `options` are invalid.
         * 
         * @category            Class Construction
         */
        /**
         * Construct a new `DefaultOptionManager` object,
         * optionally by cloning the specified `manager` object.
         * 
         * @param manager   The `TransformationOptionManager` object being cloned.
         * 
         *                  The object is cloned using the {@link copyFrom `copyFrom()`} method.
         */
        constructor ( manager?: DefaultOptionManager );
        /**
         * @category Class Construction
         */
        constructor (
            options?: AllTransformationOptions | null,
            validated?: boolean,
        )
        constructor (
            optionsOrManager?: PluginConfiguration.DefaultTransformationOptions | DefaultOptionManager,
            validated?: boolean
        ) {

            super(['contentType'], optionsOrManager, validated);

        }
        
        /**
         * Create a new, empty `TransformationOptionManager` object.
         * 
         * This method should **always** be used over directly
         * invoking the class constructor using the `new` operator.
         * 
         * @template UnsupportedOptionsT
         *    The names of the {@link AllTransformationOptions transformation options}
         *    to be marked as *unsupported*.
         * 
         * @param unsupportedOptions
         *    An array containing the names of any unsupported
         *    {@link AllTransformationOptions transformation options}.
         * 
         *    Unsupported transformation options will not be present on the
         *    class instance and cannot be added back to the object.
         * 
         * @returns
         *    A new `TransformationOptionManager` object,
         *    optionally containing the specified `options` and
         *    without any of the specified `unsupportedOptions`.
         * 
         * @throws
         *    An {@link Error} if any of the specified `options` are invalid.
         * 
         * @category Class Construction
         */
        static newManager (): DefaultOptionManager;
        /**
         * Create a new `TransformationOptionManager` object,
         * optionally with the specified `options`.
         * 
         * This method should **always** be used over directly
         * invoking the class constructor using the `new` operator.
         * 
         * @template UnsupportedOptionsT
         *    The names of the {@link AllTransformationOptions transformation options}
         *    to be marked as *unsupported*.
         * 
         * @param unsupportedOptions
         *    An array containing the names of any unsupported
         *    {@link AllTransformationOptions transformation options}.
         * 
         *    Unsupported transformation options will not be present on the
         *    class instance and cannot be added back to the object.
         * 
         * @param options
         *    Optional initial values for the transformation options.
         * 
         *    The values of the transformation options are copied
         *    to the new object using the {@link copyFrom `copyFrom()`} method.
         * 
         * @param validated
         *    Indicates if the specified `options` have already
         *    been {@link validateOptions validated}.
         * 
         *    When `true`, the specified `options` will not be passed to
         *    {@link validateOptions `validateOptions()`} before being
         *    set in the `TransformationOptionManager` object.
         * 
         *    Defaults to `false`.
         * 
         * @returns
         *    A new `TransformationOptionManager` object,
         *    optionally containing the specified `options` and
         *    without any of the specified `unsupportedOptions`.
         * 
         * @throws
         *    An {@link Error} if any of the specified `options` are invalid.
         * 
         * @category Class Construction
         */
        static newManager (
            options?: AllTransformationOptions | null,
            validated?: boolean,
        ): DefaultOptionManager;
        /**
         * Create a new `TransformationOptionManager` object,
         * optionally by cloning the specified `manager` object.
         * 
         * This method should **always** be used over directly
         * invoking the class constructor using the `new` operator.
         * 
         * @template UnsupportedOptionsT
         *    The names of the {@link AllTransformationOptions transformation options}
         *    to be marked as *unsupported*.
         * 
         * @param unsupportedOptions
         *    An array containing the names of any unsupported
         *    {@link AllTransformationOptions transformation options}.
         * 
         *    Unsupported transformation options will not be present on the
         *    class instance and cannot be added back to the object.
         * 
         * @param manager
         *    The `TransformationOptionManager` object being cloned.
         * 
         *    The object is cloned using the {@link copyFrom `copyFrom()`} method.
         * 
         * @returns
         *    A new `TransformationOptionManager` object,
         *    optionally containing the specified `options` and
         *    without any of the specified `unsupportedOptions`.
         * 
         * @category Class Construction
         */
        static newManager (
            manager?: TransformationOptionManager | null
        ): DefaultOptionManager;
        static newManager (
            optionsOrManager?: AllTransformationOptions | TransformationOptionManager | null,
            validated?: boolean
        ): DefaultOptionManager {

            return new DefaultOptionManager(optionsOrManager, validated);

        }

    }

}

/**
 * Validate the provided {@link TransformationOptions transformation options object},
 * throwing an error if any of the specified properties are invalid.
 * 
 * To test if an object contains valid options without throwing,
 * use the {@link validateOptions.ValidationOptions.throwCause `throwCause`}
 * validation option.
 * 
 * @template OptionsT
 *    The type of the {@link TransformationOptions options object} being asserted.
 * 
 * @param options
 *    The {@link AllTransformationOptions transformation options} being validated.
 * 
 * @param transformation
 *    The {@link TransformationName name} of the transformation the
 *    provided `options` are associated with, if available.
 * 
 *    Provides improved validations and error handling when specified.
 * 
 * @param expectedContentType
 *    The expected {@link ContentType} to be used for the contents
 *    of files passing through the Gulp stream, if available.
 * 
 *    Provides improved validations and error handling when specified.
 * 
 * @throws
 *    An {@link Error} if any of the specified `options` are invalid.
 * 
 * @category Option Management
 */
export function validateOptions <OptionsT extends AllTransformationOptions = AllTransformationOptions> (
    options: unknown,
    validationOptions?: validateOptions.ValidationOptions
): asserts options is OptionsT;
/**
 * @category Option Management
 */
export function validateOptions <OptionsT extends AllTransformationOptions = AllTransformationOptions> (
    options: unknown,
    validationOptions?: validateOptions.ValidationOptions & { throwCause: false; }
): options is OptionsT;
export function validateOptions <OptionsT extends AllTransformationOptions = AllTransformationOptions> (
    options: unknown,
    validationOptions?: validateOptions.ValidationOptions
): options is OptionsT {

    try {
        const NON_STREAMING_TRANSFORMATIONS = ['prepend', 'append', 'wrapContents'] as const satisfies TransformationName[];
        
        const expectedDataType = validationOptions?.expectedContentType
            ? getContentTypeDataType(validationOptions.expectedContentType)
            : undefined;

        assertIsDataType<["object", typeof TransformationOptionManager], AllTransformationOptions>(
            options,
            ["object", TransformationOptionManager],
            false,
            'transformation options'
        );

        const performOptionalValidation = (
            validationFn: ( ...args: any[] ) => any,
            options: AllTransformationOptions | undefined
        ) => {

            if (!options?.errorReportingLevel || options.errorReportingLevel == 'lax')
                return;

            try {
                validationFn();
            }
            catch (error) {
                handleOptionalError(error, options.errorReportingLevel, validationOptions?.transformation);
            }

        };
        const canValidateOption = <OptionT extends keyof AllTransformationOptions> (
            opts: AllTransformationOptions,
            option: OptionT,
            checkForPresence?: boolean
        ): opts is AllTransformationOptions & Required<Record<OptionT, AllTransformationOptions[OptionT]>> => (
            (!validationOptions?.optionsToCheck || validationOptions.optionsToCheck.includes(option))
            && (
                checkForPresence
                    ? option in opts
                    : typeof opts[option] != 'undefined'
            )
        );

        // if (typeof options != 'object')
        //     throw new TypeError(`Expected an options object but received ${getDataType(options)}.`);


        /* Basic Transformation Options */

        if (canValidateOption(options, 'contentType')) {
            const VALID_OPTIONS = ['string', 'buffer', 'auto'] as const satisfies ContentType.OptionValue[];

            assertIsDataType(options.contentType, "string", false, "for the 'contentType' option");

            // if (typeof options.contentType != 'string')
            //     throw new TypeError(`Expected a string for the 'contentType' option but received ${getDataType(options.contentType)}.`);
            if (!VALID_OPTIONS.includes(options.contentType))
                throw new TypeError(`"${options.contentType}" is not a valid value for the 'contentType' option.`);
        }

        if (canValidateOption(options, 'fileFilter')) {
            assertIsDataType(options.fileFilter, "function", false, "for the 'fileFilter' option");
            // if (typeof options.fileFilter != 'function')
            //     throw new TypeError(`Expected a function for the 'fileFilter' option but received ${getDataType(options.fileFilter)}.`);
        }


        // Basic String Content Type Options

        if (canValidateOption(options, 'encoding')) {
            performOptionalValidation(() => {

                if (options.contentType == 'buffer')
                    throw new TypeError("The 'encoding' option can only be used when the 'contentType' option is set to 'string' or 'auto'.");
                else if (validationOptions?.expectedContentType == 'buffer')
                    throw new TypeError("The 'encoding' option can only be used for files whose contents can be represented using strings.");

            }, options);

            assertIsDataType(options.encoding, "string", false, "for the 'encoding' option");

            // if (typeof options.encoding != 'string')
            //     throw new TypeError(`Expected a string value for the 'encoding' option but received ${getDataType(options.encoding)}.`);
            if (!Buffer.isEncoding(options.encoding))
                throw new TypeError(`"${options.encoding}" is not a valid value for the 'encoding' option.`);
        }

        if (canValidateOption(options, 'matchFileLineEndings')) {
            performOptionalValidation(() => {

                if (options.contentType == 'buffer')
                    throw new TypeError("The 'matchFileLineEndings' option can only be used when the 'contentType' option is set to 'string' or 'auto'.");
                else if (validationOptions?.expectedContentType == 'buffer')
                    throw new TypeError("The 'matchFileLineEndings' option can only be used for files whose contents can be represented using strings.");

            }, options);

            assertIsDataType(options.matchFileLineEndings, "boolean", false, "for the 'matchFileLineEndings' option");

            // if (typeof options.matchFileLineEndings != 'boolean')
            //     throw new TypeError(`Expected a boolean value for the 'fileFilter' option but received ${getDataType(options.matchFileLineEndings)}.`);
        }


        // TODO: Basic Automatic Content Type Options


        /* Streaming Options */

        if (!validationOptions?.transformation || ((options.errorReportingLevel ?? 'lax') != 'lax') || !NON_STREAMING_TRANSFORMATIONS.includes(validationOptions.transformation as any)) {
            
            /* Basic Streaming Options */

            if (canValidateOption(options, 'chunkBehavior')) {
                assertIsDataType(options.chunkBehavior, "string", false, "for the 'chunkBehavior' option");

                // if (typeof options.chunkBehavior != 'string')
                //     throw new TypeError(`Expected a 'ChunkBehavior' value for the 'chunkBehavior' option but received ${getDataType(options.chunkBehavior)}.`);
                if (!Object.values(StreamingOptions.ChunkBehavior).includes(options.chunkBehavior))
                    throw new TypeError(`"${options.chunkBehavior}" is not a valid value for the 'chunkBehavior' option.`);
            }

            if (canValidateOption(options, 'chunkFilter')) {
                assertIsDataType(options.chunkFilter, "function", false, "for the 'chunkFilter' option");

                // if (typeof options.chunkFilter != 'function')
                //     throw new TypeError(`Expected a function for the 'chunkFilter' option but received ${getDataType(options.chunkFilter)}.`);
            }


            /* Chunk Length Constraint Options */
            
            if (canValidateOption(options, 'minChunkLength')) {
                performOptionalValidation(() => {

                    if (options.chunkBehavior != StreamingOptions.ChunkBehavior.REQUIRE_SIZE)
                        throw new TypeError("The 'minChunkLength' option can only be used when the 'chunkBehavior' option is set to CONSTRAIN_BY_LENGTH.");

                }, options);

                assertIsDataType(options.minChunkLength, "number", false, "for the 'minChunkLength' option");

                // else if (typeof options.minChunkLength != 'number')
                //     throw new TypeError(`Expected a numeric value for the 'minChunkLength' option but received ${getDataType(options.minChunkLength)}.`);
                if (options.minChunkLength <= 0)
                    throw new TypeError(`The value of the 'minChunkLength' option must be greater than zero bytes (${options.minChunkLength} was specified).`);
            }
            if (canValidateOption(options, 'maxChunkLength')) {
                performOptionalValidation(() => {

                    if (options.chunkBehavior != StreamingOptions.ChunkBehavior.REQUIRE_SIZE)
                        throw new TypeError("The 'maxChunkLength' option can only be used when the 'chunkBehavior' option is set to CONSTRAIN_BY_LENGTH.");

                }, options);

                assertIsDataType(options.maxChunkLength, "number", false, "for the 'maxChunkLength' option");
                
                // else if (typeof options.maxChunkLength != 'number')
                //     throw new TypeError(`Expected a numeric value for the 'maxChunkLength' option but received ${getDataType(options.maxChunkLength)}.`);
                if (options.maxChunkLength <= 0)
                    throw new TypeError(`The value of the 'maxChunkLength' option must be greater than zero bytes (${options.maxChunkLength} was specified).`);
                else if (options.minChunkLength && options.maxChunkLength < options.minChunkLength)
                    throw new TypeError(`The value of the 'maxChunkLength' option must be greater than that of the 'minChunkLength' options (${options.maxChunkLength} was specified but 'minChunkLength' is ${options.minChunkLength}).`);
            }


            /* Chunk Content Constraint Options */

            if (canValidateOption(options, 'chunkStart')) {
                performOptionalValidation(() => {

                    if (options.chunkBehavior != StreamingOptions.ChunkBehavior.REQUIRE_CONTENTS)
                        throw new TypeError("The 'chunkStart' option can only be used when the 'chunkBehavior' option is set to CONSTRAIN_BY_CONTENTS.");

                }, options);

                if (expectedDataType) {
                    if (!Array.isArray(options.chunkStart)) {
                        assertIsDataType(
                            options.chunkStart,
                            [expectedDataType, "'RegExp'"],
                            false,
                            "for the 'chunkStart' option"
                        );
                    }
                    else {
                        options.chunkStart.every((target) => assertIsDataType(
                            target,
                            [expectedDataType, "'RegExp'"],
                            false,
                            "for the 'chunkStart' option"
                        ));
                    }
                }

                // if (!(options.chunkStart instanceof RegExp)) {
                //     if (typeof options.chunkStart == 'string') {
                //         if (expectedContentType == 'buffer') {
                //             throw new TypeError("A string was provided for the 'chunkStart' option but a 'Buffer' or RegExp was expected.");
                //         }
                //     }
                //     else if (Buffer.isBuffer(options.chunkStart)) {
                //         if (expectedContentType == 'string') {
                //             throw new TypeError("A 'Buffer' was provided for the 'chunkStart' option but a string or RegExp was expected.");
                //         }
                //     }
                //     else {
                //         throw new TypeError(`Expected a ${expectedContentType == 'string' ? "string" : "'Buffer'"} or RegExp for the 'chunkStart' option but received ${getDataType(options.chunkStart)}.`);
                //     }
                // }
            }
            if (canValidateOption(options, 'chunkEnd')) {
                performOptionalValidation(() => {

                    if (options.chunkBehavior != StreamingOptions.ChunkBehavior.REQUIRE_CONTENTS)
                        throw new TypeError("The 'chunkEnd' option can only be used when the 'chunkBehavior' option is set to CONSTRAIN_BY_CONTENTS.");

                }, options);

                if (expectedDataType) {
                    if (!Array.isArray(options.chunkEnd)) {
                        assertIsDataType(
                            options.chunkEnd,
                            [expectedDataType, "'RegExp'"],
                            false,
                            "for the 'chunkEnd' option"
                        );
                    }
                    else {
                        options.chunkEnd.every((target) => assertIsDataType(
                            target,
                            [expectedDataType, "'RegExp'"],
                            false,
                            "for the 'chunkEnd' option"
                        ));
                    }
                }
                
                // else if (!(options.chunkEnd instanceof RegExp)) {
                //     if (typeof options.chunkEnd == 'string') {
                //         if (expectedContentType == 'buffer') {
                //             throw new TypeError("A string was provided for the 'chunkEnd' option but a 'Buffer' or RegExp was expected.");
                //         }
                //     }
                //     else if (Buffer.isBuffer(options.chunkEnd)) {
                //         if (expectedContentType == 'string') {
                //             throw new TypeError("A 'Buffer' was provided for the 'chunkEnd' option but a string or RegExp was expected.");
                //         }
                //     }
                //     else {
                //         throw new TypeError(`Expected a ${expectedContentType == 'string' ? "string" : "'Buffer'"} or RegExp for the 'chunkEnd' option but received ${getDataType(options.chunkEnd)}.`);
                //     }
                // }
            }

            if (canValidateOption(options, 'anyFirstChunkStart')) {
                performOptionalValidation(() => {

                    if (options.chunkBehavior != StreamingOptions.ChunkBehavior.REQUIRE_CONTENTS)
                        throw new TypeError("The 'anyFirstChunkStart' option can only be used when the 'chunkBehavior' option is set to CONSTRAIN_BY_CONTENTS.");

                }, options);

                assertIsDataType(options.anyFirstChunkStart, "boolean", false, "for the 'anyFirstChunkStart' option")
                
                // if (typeof options.contentType != 'boolean')
                //     throw new TypeError(`Expected a boolean value for the 'anyFirstChunkStart' option but received ${getDataType(options.anyFirstChunkStart)}.`);
            }
            if (canValidateOption(options, 'anyLastChunkEnd')) {
                performOptionalValidation(() => {

                    if (options.chunkBehavior != StreamingOptions.ChunkBehavior.REQUIRE_CONTENTS)
                        throw new TypeError("The 'anyLastChunkEnd' option can only be used when the 'chunkBehavior' option is set to CONSTRAIN_BY_CONTENTS.");

                }, options);

                assertIsDataType(options.anyLastChunkEnd, "boolean", false, "for the 'anyLastChunkEnd' option")
                
                // if (typeof options.contentType != 'boolean')
                //     throw new TypeError(`Expected a boolean value for the 'anyLastChunkEnd' option but received ${getDataType(options.anyLastChunkEnd)}.`);
            }

            if (canValidateOption(options, 'requiredChunkContents')) {
                performOptionalValidation(() => {

                    if (options.chunkBehavior != StreamingOptions.ChunkBehavior.REQUIRE_CONTENTS)
                        throw new TypeError("The 'requiredChunkContents' option can only be used when the 'chunkBehavior' option is set to CONSTRAIN_BY_CONTENTS.");

                }, options);

                if (expectedDataType) {
                    assertIsDataType(
                        options.requiredChunkContents,
                        [expectedDataType, "'RegExp'"],
                        false,
                        "for the 'requiredChunkContents' option"
                    );
                }
                
                // else if (!(options.requiredChunkContents instanceof RegExp)) {
                //     if (typeof options.requiredChunkContents == 'string') {
                //         if (expectedContentType == 'buffer') {
                //             throw new TypeError("A string was provided for the 'requiredChunkContents' option but a 'Buffer' or RegExp was expected.");
                //         }
                //     }
                //     else if (Buffer.isBuffer(options.requiredChunkContents)) {
                //         if (expectedContentType == 'string') {
                //             throw new TypeError("A 'Buffer' was provided for the 'requiredChunkContents' option but a string or RegExp was expected.");
                //         }
                //     }
                //     else {
                //         throw new TypeError(`Expected a ${expectedContentType == 'string' ? "string" : "'Buffer'"} or RegExp for the 'requiredChunkContents' option but received ${getDataType(options.requiredChunkContents)}.`);
                //     }
                // }
            }


            /* Chunk Handler Constraint Options */

            if (canValidateOption(options, 'chunkHandler')) {
                performOptionalValidation(() => {

                    if (options.chunkBehavior != StreamingOptions.ChunkBehavior.USE_HANDLER)
                        throw new TypeError("The 'chunkHandler' option can only be used when the 'chunkBehavior' option is set to CONSTRAIN_BY_HANDLER.");

                }, options);
                
                assertIsDataType(options.chunkHandler, "function", false, "for the 'chunkHandler' option");
                
                // if (typeof options.chunkHandler != 'function')
                //     throw new TypeError(`Expected a function for the 'chunkHandler' option but received ${getDataType(options.chunkHandler)}.`);
            }

        }


        /* Insertion & Replacement Options */

        if (!validationOptions?.transformation || ((options.errorReportingLevel ?? 'lax') != 'lax') || ['insertBefore', 'insertAfter', 'wrapSelection', 'replace'].includes(validationOptions.transformation)) {

            /* Basic Search Options */

            if (canValidateOption(options, 'limit', true)) {
                if (typeof options.limit != 'number' && ![false, null, undefined].includes(options.limit)) {
                    throw new TransformationTypeError(
                        `Expected a number, null, undefined, or false for the 'limit' option but received ${getDataType(options.limit)}.`,
                        {
                            expectedType: ['number', 'null', 'undefined', 'boolean'],
                            actualType: getDataType(options.limit, false)
                        }
                    )
                    // throw new TypeError(`Expected a number, null, undefined, or false for the 'limit' option but received ${getDataType(options.limit)}.`);
                }
            }

            if (canValidateOption(options, 'searchFromEnd')) {
                assertIsDataType(options.searchFromEnd, "boolean", false, "for the 'searchFromEnd' option");

                // if (typeof options.searchFromEnd != 'boolean')
                //     throw new TypeError(`Expected a boolean value for the 'searchFromEnd' option but received ${getDataType(options.searchFromEnd)}`);
            }

            if (canValidateOption(options, 'matchFilter')) {
                assertIsDataType(options.matchFilter, "function", false, "for the 'matchFilter' option");

                // if (typeof options.matchFilter != 'function')
                //     throw new TypeError(`Expected a function for the 'matchFilter' option but received ${getDataType(options.matchFilter)}`);
            }


            /* String Search Options */

            if (canValidateOption(options, 'caseInsensitive')) {
                performOptionalValidation(() => {

                    if ((options as BaseOptions).contentType == 'buffer')
                        throw new TypeError("The 'caseInsensitive' option can only be used when the 'contentType' option is set to 'string' or 'auto'.");
                    else if (validationOptions?.expectedContentType == 'buffer')
                        throw new TypeError("The 'caseInsensitive' option can only be used for files whose contents can be represented using strings.");
                
                }, options);

                assertIsDataType(options.caseInsensitive, "boolean", false, "for the 'caseInsensitive' option");

                // if (typeof options.caseInsensitive != 'boolean')
                //     throw new TypeError(`Expected a boolean value for the 'caseInsensitive' option but received ${getDataType(options.caseInsensitive)}`);
            }

        }

        return true;

    }
    catch (error) {

        if (validationOptions?.throwCause === false)
            return false;

        throw error;

    }

}
/**
 * @inheritdoc validateOptions
 * @category Option Management
 */
export namespace validateOptions {

    export interface ValidationOptions {

        transformation?: TransformationName;

        expectedContentType?: ContentType;

        optionsToCheck?: (keyof AllTransformationOptions)[];

        throwCause?: boolean;

    }

    export type SingleOptionValidationOptions = Omit<ValidationOptions, 'optionsToCheck'>;

    export function checkCandidate <
        OptionsT extends AllTransformationOptions,
        OptionNameT extends keyof OptionsT,
        OptionValueT extends OptionsT[OptionNameT]
    > (
        options: Readonly<OptionsT>,
        optionName: OptionNameT,
        newValue: OptionValueT,
        validationOptions?: SingleOptionValidationOptions
    ): asserts options is OptionsT & Record<OptionNameT, OptionValueT>;
    export function checkCandidate <
        OptionsT extends AllTransformationOptions,
        OptionNameT extends keyof OptionsT,
        OptionValueT extends OptionsT[OptionNameT]
    > (
        options: Readonly<OptionsT>,
        optionName: OptionNameT,
        newValue: OptionValueT,
        validationOptions?: SingleOptionValidationOptions
    ): options is OptionsT & Record<OptionNameT, OptionValueT>;
    export function checkCandidate <
        OptionsT extends AllTransformationOptions,
        OptionNameT extends keyof OptionsT,
        OptionValueT extends OptionsT[OptionNameT]
    > (
        options: Readonly<OptionsT>,
        optionName: OptionNameT,
        newValue: OptionValueT,
        validationOptions?: SingleOptionValidationOptions
    ): options is OptionsT & Record<OptionNameT, OptionValueT> {

        return validateOptions(
            Object.assign({}, options, { [optionName]: newValue }),
            validationOptions
            // Object.assign(
            //     validationOptions ?? {},
            //     { optionsToCheck: [optionName] } as ValidationOptions
            // )
        ) as any;

    }

}


/* Plugin Configuration */

/**
 * Configuration options for the `gulp-transform-file` plugin.
 * 
 * All configuration options are accessible via the `PluginConfiguration`
 * class object (e.g., `PluginConfiguration.defaultOptions`).
 * 
 * For object-based configuration options, the options can
 * either be set by assignment, or by directly modifying the
 * properties of the sub object:
 * ```ts
 * // By property assignment
 * PluginConfiguration.defaultOptions.errorReportingLevel = 'strict';
 * 
 * // By object assignment
 * PluginConfiguration.defaultOptions = {
 *     limit: false,
 *     searchFromEnd: true
 * };
 * ```
 * 
 * @category Plugin Configuration
 * 
 * @categoryDescription Plugin Options
 * Options that can be used to customize the behavior
 * of the `gulp-transform-file` plugin.
 */
export abstract class PluginConfiguration {

    /**
     * The {@link PluginConfiguration.DefaultTransformationOptions}, maintained
     * internally using a {@link TransformationOptionManager.DefaultOptionManager} object.
     * 
     * @category Plugin Options
     */
    static #defaultOptions: TransformationOptionManager.DefaultOptionManager;
    // static #_defaultOptions = TransformationOptionManager.newManager(null, [
    //     'contentType'
    // ] as PluginConfiguration.DefaultTransformationOptions.UnsupportedOptions[]);
    // static #_defaultOptions: _DefaultOptions = new _DefaultOptions();

    /**
     * Customize the {@link PluginConfiguration.DefaultTransformationOptions default transformation options}
     * used by all of the transformation functions.
     * 
     * @category Plugin Options
     */
    static get defaultOptions (): PluginConfiguration.DefaultTransformationOptions {

        return this.#defaultOptions;

    }
    static set defaultOptions ( options: PluginConfiguration.DefaultTransformationOptions ) {

        this.#defaultOptions = new TransformationOptionManager.DefaultOptionManager(options);
        // this.#defaultOptions = TransformationOptionManager.newManager(options, false, ['contentType']);

    }
    
    /**
     * You cannot construct `PluginConfiguration` objects.
     * 
     * @hidden
     */
    constructor () {

        throw new TypeError(`'${this.constructor.name}' objects cannot be constructed.`);

    }

}
/**
 * @inheritdoc PluginConfiguration
 * @category Plugin Configuration
 */
export namespace PluginConfiguration {

    /**
     * A subset of {@link AllTransformationOptions} containing the transformation
     * options that can be set as *default values* for all transformation functions.
     * 
     * @see {@link PluginConfiguration.defaultOptions `defaultOptions`}
     */
    export type DefaultTransformationOptions = Omit<AllTransformationOptions, DefaultTransformationOptions.UnsupportedOptions>;
    export namespace DefaultTransformationOptions {

        export const UNSUPPORTED_OPTIONS = ['contentType'] as const satisfies (keyof AllTransformationOptions)[];
        export type UnsupportedOptions = (typeof UNSUPPORTED_OPTIONS)[number];

    }

}

// We have to define the initial default options here
// since PluginConfiguration and TransformationOptionManager.DefaultOptionManager
// are both dependent on each other to be initialized.
PluginConfiguration.defaultOptions = {};


/* Internal Error Handling Functions */

/**
 * Handles *Optional {@link Error}s* that may be
 * thrown, printed as *warnings*, or suppressed
 * entirely, based on the specified `validationBehavior`.
 * 
 * @param error                 The {@link Error} that was thrown.
 * 
 * @param validationBehavior    The {@link BaseOptions.ErrorReportingLevel} used
 *                              to determine what to do with the thrown `error`.
 * 
 * @param transformation        The {@link TransformationName name of the transformation}
 *                              causing the `error` to be thrown, if applicable.
 * 
 * @category Error Handling
 * @internal
 */
export function handleOptionalError (
    error: Error,
    validationBehavior: BaseOptions.ErrorReportingLevel | undefined,
    transformation?: TransformationName
): void {

    switch (validationBehavior) {
        case 'lax':
        default: 
            return;

        case 'moderate':
            console.error(styleText(
                'yellowBright',
                `[Warning] [gulp-transform-file]${transformation ? ` [${transformation}]` : ''}: ${(error as Error).message}`
            ));
            break;

        case 'strict':
            throw error;
    }

};

/**
 * Assert that `data` is of one of the specified {@link DataType}s.
 * 
 * To assert that arbitrary data is of a specified
 * {@link ContentType}, see {@link assertIsContentType `assertIsContentType()`}.
 * 
 * @template DataTypeT      The type of the `type` argument.
 * 
 * @template AssertTypeT    The types being asserted, which is inferred from `DataTypeT`.
 * 
 *                          Can be overridden if needed, which is useful when asserting
 *                          that `data` is an instance of one or more particular classes.
 * 
 * @param data              The data whose {@link DataType} is being asserted.
 * 
 * @param type              An array containing the {@link DataType}s to test for.
 * 
 * @param passThrough       Indicates if `data` should be returned on success.
 * 
 *                          Must be omitted or `false` in order to assert the
 *                          {@link DataType} of `data`.
 * 
 * @param errorDescription  The description of the `data` being tested to be used
 *                          when {@link TransformationTypeError.GeneratedMessageErrorOptions.dataDescription generating errors}.
 * 
 * @throws                  A {@link TransformationTypeError} if `data` is not of any of 
 *                          the specified `type`s.
 * 
 * @see                     {@link assertIsContentType `assertIsContentType()`}
 * 
 * @category Error Handling
 * @internal
 */
export function assertIsDataType <
    DataTypeT extends DataType.TypeSpec[],
    AssertTypeT = (
        DataType.TypeofOperatorType<Extract<DataTypeT[number], DataType.TypeofOperatorResult>>
        | ('null' extends DataTypeT[number] ? null : never)
        | InstanceType<Extract<DataTypeT[number], (new ( ...args: any[] ) => any)>>
    )
> (
    data: unknown,
    types: DataTypeT,
    passThrough?: boolean,
    errorDescription?: string
): asserts data is AssertTypeT;
/**
 * Assert that `data` is of the specified {@link DataType}.
 * 
 * To assert that arbitrary data is of a specified
 * {@link ContentType}, see {@link assertIsContentType `assertIsContentType()`}.
 * 
 * @template DataTypeT      The type of the `type` argument.
 * 
 * @template AssertTypeT    The type being asserted, which is inferred from `DataTypeT`.
 * 
 *                          Can be overridden if needed, which is useful when asserting
 *                          that `data` is an instance of a particular class.
 * 
 * @param data              The data whose {@link DataType} is being asserted.
 * 
 * @param type              The {@link DataType} to test for.
 * 
 * @param passThrough       Indicates if `data` should be returned on success.
 * 
 *                          Must be omitted or `false` in order to assert the
 *                          {@link DataType} of `data`.
 * 
 * @param errorDescription  The description of the `data` being tested to be used
 *                          when {@link TransformationTypeError.GeneratedMessageErrorOptions.dataDescription generating errors}.
 * 
 * @throws                  A {@link TransformationTypeError} if `data` is not of the specified `type`.
 * 
 * @see                     {@link assertIsContentType `assertIsContentType()`}
 * 
 * @category Error Handling
 * @internal
 */
export function assertIsDataType <
    DataTypeT extends DataType.TypeSpec,
    AssertTypeT = (
        DataTypeT extends DataType.TypeofOperatorResult
            ? DataType.TypeofOperatorType<DataTypeT>
            : DataTypeT extends (new ( ...args: any[] ) => any)
                ? InstanceType<DataTypeT>
                : any
    )
> (
    data: unknown,
    type: DataTypeT,
    passThrough?: boolean,
    errorDescription?: string
): asserts data is AssertTypeT;
/**
 * Assert that `data` is of any of the specified {@link DataType}s.
 * 
 * To assert that arbitrary data is of a specified
 * {@link ContentType}, see {@link assertIsContentType `assertIsContentType()`}.
 * 
 * @template DataTypeT      The type of the `type` argument.
 * 
 * @template AssertTypeT    The types being asserted, which is inferred from `DataTypeT`.
 * 
 *                          Can be overridden if needed, which is useful when asserting
 *                          that `data` is an instance of one or more particular classes.
 * 
 * @param data              The data whose {@link DataType} is being asserted.
 * 
 * @param type              An array containing the {@link DataType}s to test for.
 * 
 * @param passThrough       Indicates if `data` should be returned on success.
 * 
 *                          Must be `true` in order for `data` to be passed through
 *                          the function and returned.
 * 
 * @param errorDescription  The description of the `data` being tested to be used
 *                          when {@link TransformationTypeError.GeneratedMessageErrorOptions.dataDescription generating errors}.
 * 
 * @returns                 `data` on success.
 * 
 * @throws                  A {@link TransformationTypeError} if `data` is not of any of
 *                          the specified `type`s.
 * 
 * @see                     {@link assertIsContentType `assertIsContentType()`}
 * 
 * @category Error Handling
 * @internal
 */
export function assertIsDataType <
    DataTypeT extends DataType.TypeSpec[],
    AssertTypeT = (
        DataType.TypeofOperatorType<Extract<DataTypeT[number], DataType.TypeofOperatorResult>>
        | ('null' extends DataTypeT[number] ? null : never)
        | InstanceType<Extract<DataTypeT[number], (new ( ...args: any[] ) => any)>>
    )
> (
    data: unknown,
    types: DataTypeT,
    passThrough: true,
    errorDescription?: string
): AssertTypeT;
/**
 * Assert that `data` is of the specified {@link DataType}.
 * 
 * To assert that arbitrary data is of a specified
 * {@link ContentType}, see {@link assertIsContentType `assertIsContentType()`}.
 * 
 * @template DataTypeT      The type of the `type` argument.
 * 
 * @template AssertTypeT    The type being asserted, which is inferred from `DataTypeT`.
 * 
 *                          Can be overridden if needed, which is useful when asserting
 *                          that `data` is an instance of a particular class.
 * 
 * @param data              The data whose {@link DataType} is being asserted.
 * 
 * @param type              The {@link DataType} to test for.
 * 
 * @param passThrough       Indicates if `data` should be returned on success.
 * 
 *                          Must be `true` in order for `data` to be passed through
 *                          the function and returned.
 * 
 * @param errorDescription  The description of the `data` being tested to be used
 *                          when {@link TransformationTypeError.GeneratedMessageErrorOptions.dataDescription generating errors}.
 * 
 * @returns                 `data` on success.
 * 
 * @throws                  A {@link TransformationTypeError} if `data` is not of the specified `type`.
 * 
 * @see                     {@link assertIsContentType `assertIsContentType()`}
 * 
 * @category Error Handling
 * @internal
 */
export function assertIsDataType <
    DataTypeT extends DataType.TypeSpec,
    AssertTypeT = (
        DataTypeT extends DataType.TypeofOperatorResult
            ? DataType.TypeofOperatorType<DataTypeT>
            : DataTypeT extends (new ( ...args: any[] ) => any)
                ? InstanceType<DataTypeT>
                : any
    )
> (
    data: unknown,
    type: DataTypeT,
    passThrough: true,
    errorDescription?: string
): AssertTypeT;
export function assertIsDataType (
    data: unknown,
    type: DataType,
    passThrough?: boolean,
    errorDescription?: string
) {

    const actualType = getDataType(data, false);
    const expectedTypes: DataType[] = (
        (Array.isArray(type) ? type : [type])
            .sort((a, b) => (
                a === 'object'
                    ? 1
                    : b === 'object'
                        ? -1
                        : 0
            ))
    );

    let hasClassTypes: boolean = false;

    for (let i = 0; i < expectedTypes.length; i++) {
        
        let expectedType = expectedTypes[i]!;
        hasClassTypes ||= (typeof expectedType != 'string');
        
        let isMatchingType = (
            typeof expectedType == 'string'
                ? (typeof expectedType != 'object' || hasClassTypes)
                    ? actualType == expectedType
                    : (actualType.startsWith("'") && actualType.endsWith("'"))
                : data instanceof (expectedType as any)
        );

        if (isMatchingType)
            return (passThrough ? data : true);
    }

    throw new TransformationTypeError({
        expectedType: expectedTypes.map((value) => (
            typeof value != 'string'
                ? (value as Function).name
                    ?? (value as Object).constructor?.name
                    ?? value
                : value
        ) as DataType),
        actualValue: data,
        actualType,
        dataDescription: errorDescription
    });

}

/**
 * Assert that `data` is of the specified {@link ContentType}.
 * 
 * To assert that arbitrary data is of a specified
 * {@link DataType}, see {@link assertIsDataType `assertIsDataType()`}.
 * 
 * @template ContentTypeT   The type of the `type` argument.
 * 
 * @template ContentsT      The {@link Contents} type inferred from `ContentTypeT`.
 * 
 * @param data              The data whose {@link ContentType} is being asserted.
 * 
 * @param type              The {@link ContentType} to test for.
 * 
 *                          If omitted, defaults to `'string'`.
 * 
 * @param passThrough       Indicates if `data` should be returned on success.
 * 
 *                          Must be omitted or `false` in order to assert the
 *                          {@link ContentType} of `data`.
 * 
 * @param errorDescription  The description of the `data` being tested to be used
 *                          when {@link TransformationTypeError.GeneratedMessageErrorOptions.dataDescription generating errors}.
 * 
 * @throws                  A {@link TransformationTypeError} if `data` is not of the specified `type`.
 * 
 * @see                     {@link assertIsDataType `assertIsDataType()`}
 * 
 * @category Error Handling
 * @internal
 */
export function assertIsContentType <
    ContentTypeT extends ContentType,
    ContentsT extends Contents = Contents<ContentTypeT>
> (
    data: unknown,
    type: ContentTypeT | undefined,
    passThrough?: boolean,
    errorDescription?: string
): asserts data is ContentsT;
/**
 * Assert that `data` is of the specified {@link ContentType}.
 * 
 * To assert that arbitrary data is of a specified
 * {@link DataType}, see {@link assertIsDataType `assertIsDataType()`}.
 * 
 * @template ContentTypeT   The type of the `type` argument.
 * 
 * @template ContentsT      The {@link Contents} type inferred from `ContentTypeT`.
 * 
 * @param data              The data whose {@link ContentType} is being asserted.
 * 
 * @param type              The {@link ContentType} to test for.
 * 
 *                          If omitted, defaults to `'string'`.
 * 
 * @param passThrough       Indicates if `data` should be returned on success.
 * 
 *                          Must be `true` in order for `data` to be passed through
 *                          the function and returned.
 * 
 * @param errorDescription  The description of the `data` being tested to be used
 *                          when {@link TransformationTypeError.GeneratedMessageErrorOptions.dataDescription generating errors}.
 * 
 * @returns                 `data` on success.
 * 
 * @throws                  A {@link TransformationTypeError} if `data` is not of the specified `type`.
 * 
 * @see                     {@link assertIsDataType `assertIsDataType()`}
 * 
 * @category Error Handling
 * @internal
 */
export function assertIsContentType <
    ContentTypeT extends ContentType,
    ContentsT extends Contents = Contents<ContentTypeT>
> (
    data: unknown,
    type: ContentTypeT | undefined,
    passThrough: true,
    errorDescription?: string
): ContentsT;
export function assertIsContentType (
    data: unknown,
    type?: ContentType,
    passThrough?: boolean,
    errorDescription?: string
) {

    return assertIsDataType(
        data,
        getContentTypeDataType(type ?? 'string'),
        passThrough,
        errorDescription
    );

}