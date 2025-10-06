/**
 * Common public types and helper functions that are
 * dependent on other common first-party modules.
 * 
 * More common public types and helper functions are
 * available in the {@link common/config} module.
 * 
 * See {@link common/private-dependent} for common *private* types
 * and helper functions that are dependent on other common
 * first-party modules.
 * 
 * See {@link common/public-standalone} for common public types
 * and helper functions that are **not** dependent on any
 * other common first-party modules.
 * 
 * See {@link common/common-dependent} for common public *and*
 * private types that are dependent on other common first-party modules.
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
 * @groupDescription Transformations
 * Members associated with the transformation functions responsible for
 * transforming the contents of one or more files passing through a Gulp stream.
 * 
 * @groupDescription Transformed Content Handlers
 * Handler functions responsible for providing the `string` or
 * {@link Buffer} data used to transform the contents of one or more files.
 * 
 * @groupDescription File Content Transformations
 * Union types representing the data used to transform the contents of
 * files passing through a Gulp stream or a handler function responsible
 * for returning the transformation data.
 * 
 * @groupDescription Base Options
 * The base Transformation Options grouped by the
 * *attributes* of the transformation being performed
 * (performs search and replace operations, can operate
 * on files in chunks, etc).
 * 
 * @groupDescription Group Options
 * Transformation Options grouped by the difference
 * *types* of transformations being performed
 * (injection transformations, replacement transformations, etc).
 * 
 * @groupDescription Aggregate Options
 * Interfaces containing *all* of the available Transformation Options.
 */
declare module "./public-dependent.js";

import type gulp from "gulp";
import type { SrcOptions } from "vinyl-fs";
import { inspect, styleText, type InspectOptions } from "node:util";
import type { DataType, TransformationName, TransformationApi, TransformedStream, ChunkDetails } from "./public-standalone.js";
import type core from "../core/index.js";
import Vinyl from "vinyl";
import EventEmitter from "node:events";
import defaultFileExtensionContentTypes from "../../config/default-file-extension-content-types.json" with { type: "json" };


/* Content Types */

/**
 * A union type comprised of string values used to indicate
 * whether to use a `string` or {@link Buffer} to represent
 * the contents of the files passing through the Gulp stream:
 * 
 * - `'string'`: Uses a `string` to represent the contents of each
 *   file passing through the Gulp stream.
 * 
 *   The character encoding used to convert between `string` and {@link Buffer}
 *   representations of the file contents is specified using the
 *   {@link BaseOptions.StringContentOptions.encoding `encoding`} option.
 * 
 * - `'buffer'`: Uses a {@link Buffer} to represent the contents of each
 *   file passing through the Gulp stream.
 * 
 *   Note that when working when binary data (e.g., data that has no meaning when converted to a `string`),
 *   the {@link SrcOptions.encoding `encoding`} option must typically be set to `false` when calling
 *   {@link gulp.src `gulp.src()`} at the beginning of the Gulp stream to ensure that the
 *   file contents are received and transformed in the proper format.
 * 
 * For a union containing the types that can be used to represent
 * the contents of files passing through a Gulp stream themselves,
 * see {@link Contents}.
 * 
 * For a union containing the `string` values that can be passed
 * to the {@link BaseOptions.BasicOptions.contentType `contentType`} option,
 * see {@link ContentType.OptionValue}.
 * 
 * @see     {@link ContentType.OptionValue}
 * @see     {@link Contents}
 * 
 * @group   Content Type
 */
export type ContentType = "string" | "buffer";
/**
 * @inheritdoc ContentType:type
 * @group Content Type
 */
export namespace ContentType {

    /**
     * A union type comprised of string values used to indicate
     * how to determine whether a `string` or {@link Buffer} is used
     * to represent the contents of the files passing through the Gulp stream.
     * 
     * - `'string'`: Uses a `string` to represent the contents of each
     *   file passing through the Gulp stream.
     * 
     *   The character encoding used to convert between `string` and {@link Buffer}
     *   representations of the file contents is specified using the
     *   {@link BaseOptions.StringContentOptions.encoding `encoding`} option.
     * 
     * - `'buffer'`: Uses a `Buffer` to represent the contents of each
     *   file passing through the Gulp stream.
     * 
     *   Note that when working when binary data (e.g., data that has no meaning when converted to a `string`),
     *   the {@link SrcOptions.encoding `encoding`} option must typically be set to `false` when calling
     *   {@link gulp.src `gulp.src()`} at the beginning of the Gulp stream to ensure that the
     *   file contents are received and transformed in the proper format.
     * 
     * - `'auto'`: Automatically determines whether to use a `string` or `Buffer` for each
     *   individual file.
     * 
     *   By default, the {@link Vinyl.extname file extension} of the file is used to determine
     *   which {@link ContentType} to use to represent its contents. If the file extension has
     *   a mapping in the {@link BaseOptions.DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP Default File Extension Content Type Map},
     *   or if the file has no file extension, the Content Type defined in the map will be used for the file.
     * 
     *   {@link BaseOptions.FileExtensionContentTypeMap Custom File Extension Content Type Mappings} can be provided
     *   using the {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`} option,
     *   which will then be merged with the {@link BaseOptions.DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP Default File Extension Content Type Map}.
     * 
     *   A {@link BaseOptions.ContentTypeHandler File Extension Content Type Handler Function} can also be specified
     *   using the {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`} option,
     *   which can be used to individually determine the Content Type to used for each file passing through
     *   the Gulp stream.
     * 
     *   If a file has a file extension that is not matched by any of the Custom or Default File Extension
     *   Content Type Mappings and if no File Extension Content Type Handler Function is specified or the handler
     *   function does not specify a Content Type to use for the file, the contents of the file will be
     *   represented using a `Buffer`.
     * 
     * In contrast to the base {@link ContentType}, this union also contains
     * the `'auto'` member, which indicates that the `ContentType` to use
     * is to be determined for each file individually.
     * 
     * @see {@link ContentType.OptionValue}
     * @see {@link Contents}
     * @see {@link BaseOptions.BasicOptions.contentType The `contentType` option}
     */
    export type OptionValue = ContentType | 'auto';

}

/**
 * A type representing the contents of a file.
 * 
 * By default, this type will be a union of the different
 * types that can be used to represent the contents
 * of files passing through a Gulp stream.
 * 
 * However, if `ContentTypeT` is specified, then the type
 * corresponding to the specified {@link ContentType.OptionValue ContentType}
 * will be returned.
 * 
 * @template ContentTypeT
 *    The specific {@link ContentType.OptionValue} being used, if applicable.
 * 
 *    If `undefined` is provided for this type argument,
 *    the default {@link ContentType} used for the default value of the
 *    {@link BaseOptions.BasicOptions.contentType `contentType`} option will be returned.
 * 
 * @see {@link ContentType}
 * @group Content Type
 */
export type Contents <ContentTypeT extends ContentType.OptionValue | undefined = ContentType.OptionValue> = (
    //#region
    ContentTypeT extends 'auto'
        ? string | Buffer
        : ContentTypeT extends 'buffer'
            ? Buffer
            : ContentTypeT extends 'string' | undefined
                ? string
                : never
    //#endregion
);
/**
 * @inheritdoc Contents:type
 * @group Content Type
 * @hidden
 */
export namespace Contents {

    /**
     * A helper type used to get the *base* {@link Contents} type of `T`.
     * 
     * This is useful when `T` is too specific (particularly
     * when working with `string` data) and needs to be
     * widened for things to work properly.
     * 
     * @example
     * ```ts
     * type MyStringType = "foobar";                                    // "foobar"
     * type MyBaseStringType = Contents.BaseContents<MyStringType>;     // string
     * 
     * type MyBufferType = Buffer;                                      // Buffer
     * type MyBaseBufferType = Contents.BaseContents<MyBufferType>;     // Buffer
     * ```
     * 
     * @template T  The {@link Contents} type being widened.
     * 
     * @see         {@link Contents}
     * @hidden
     */
    export type BaseContents <T extends Contents> = (
        T extends string ? string : Buffer
    );

}


/* Function Return Types */

/**
 * A union type comprised of the types
 * representing an *empty function result*.
 * 
 * The presence of this type on the signature of a function
 * indicates that it may either implicitly or explicitly return *nothing*.
 * 
 * @group Function Return Types
 */
export type EmptyFunctionResult = undefined | void;

/**
 * A union type comprised of the types that can be
 * returned as the result of a *filtering function*.
 * 
 * For any function with this type as the return type,
 * the function may return `true`, `undefined`, or nothing
 * at all to *accept* the item being filtered. Returning
 * `false` will *reject* the item and cause it to be filtered
 * out of the collection.
 * 
 * The filter function can also return a {@link Promise} to perform
 * asynchronous work, in which case, the filter function will
 * automatically be `await`ed.
 * 
 * For only the synchronous or asynchronous return types,
 * see {@link FilterResult.SyncResult} and {@link FilterResult.AsyncResult}.
 * 
 * @see     {@link FilterResult.SyncResult}
 * @see     {@link FilterResult.AsyncResult}
 * 
 * @group   Function Return Types
 */
export type FilterResult = FilterResult.SyncResult | FilterResult.AsyncResult;
/**
 * @inheritdoc FilterResult:type
 * @group Function Return Types
 */
export namespace FilterResult {

    /**
     * A union type comprised of the types that can be
     * returned as the result of a _**synchronous** filtering function_.
     * 
     * For any function with this type as the return type,
     * the function may return `true`, `undefined`, or nothing
     * at all to *accept* the item being filtered. Returning
     * `false` will *reject* the item and cause it to be filtered
     * out of the collection.
     * 
     * The asynchronous counterpart of this type whose union with
     * this type forms {@link FilterResult} is {@link AsyncResult}.
     * 
     * @see {@link AsyncResult}
     */
    export type SyncResult = boolean | EmptyFunctionResult;

    /**
     * A union type comprised of the types that can be
     * returned as the result of an _**asynchronous** filtering function_.
     * 
     * For any function with this type as the return type,
     * the function may return a {@link Promise} that resolves
     * to `true`, `undefined`, or nothing at all to *accept*
     * the item being filtered. Returning a {@link Promise} that
     * resolves to `false` will *reject* the item and cause it
     * to be filtered out of the collection.
     * 
     * All such filter functions with any of the specified
     * return types will automatically be `await`ed when called.
     * 
     * The synchronous counterpart of this type whose union with
     * this type forms {@link FilterResult} is {@link SyncResult}.
     * 
     * @see {@link SyncResult}
     */
    export type AsyncResult = Promise<SyncResult>

}


/* Content Matching */

/**
 * A union type representing one or more targeted segments
 * within the contents of files passing through a Gulp stream.
 * 
 * - When one or more targeted segments are {@link MatchTarget.DirectTarget directly specified},
 *   attempts to search for an exact match of the specified `string`(s)
 *   or {@link Buffer}(s).
 * 
 *   If a `string` target is specified and the
 *   {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
 *   option is used, attempts to search for an exact match of the
 *   `string`, ignoring its case.
 * 
 * - When one or more {@link MatchTarget.PatternTarget regular expression patterns} are specified,
 *   attempts to search for sequences of characters or bytes matching any of the
 *   specified patterns.
 * 
 *   Note that all of the following regular expression flags are considered
 *   to be *optional* and will be automatically added to the regular expression
 *   if they are not included in the original pattern:
 * 
 *   | Name                                                  | Flag | Comments                                                                                                                                                   |
 *   | ----------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
 *   | {@link RegExp.prototype.global *Global*}              | `g`  | As long as the `limit` option is not set to `1`                                                                                                            |
 *   | {@link RegExp.prototype.ignoreCase *Ignore Case*}     | `i`  | For all `Buffer`-based files and `string`-based files when the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`} option is used |
 *   | {@link RegExp.prototype.hasIndices *Include Indices*} | `d`  |                                                                                                                                                            |
 * 
 * > [!IMPORTANT]
 * > When specifying more than one match target, the order of the targets is **not** important,
 * > and matching segments are always transformed in the order they are encountered
 * > within the contents of each individual file passing through the Gulp stream
 * > (unless the {@link SearchOptions.BasicOptions.searchFromEnd `searchFromEnd`} option is used,
 * > in which case, the matching segments are transformed in the order they are encountered
 * > starting from the *end* of the file contents and working backward).
 * 
 * > [!WARNING]
 * > If multiple match targets are specified and multiple targets match the same sequence of characters
 * > or bytes in the same file, all of the subsequent duplicate matches will be **ignored**.
 * > 
 * > If the {@link BaseOptions.BasicOptions.errorReportingLevel `errorReportingLevel`}
 * > option is set to `'moderate'` or `'strict'`, a warning or error will also be
 * > printed to the console or thrown, respectively, for all duplicate matches.
 * 
 * @template ContentsT  The {@link Contents} type of the match target(s).
 * 
 * @see                 {@link MatchTarget.DirectTarget}
 * @see                 {@link MatchTarget.PatternTarget}
 * @see                 {@link MatchTarget.TargetList}
 * 
 * @group               Content Matching
 */
export type MatchTarget <ContentsT extends Contents = Contents> = (
    | MatchTarget.DirectTarget<ContentsT>
    | MatchTarget.PatternTarget
    | MatchTarget.TargetList<ContentsT>
);
/**
 * @inheritdoc MatchTarget:type
 * @group Content Matching
 * 
 * @groupDescription Match Targets
 * Types representing the different methods of
 * matching sequences of characters or bytes within
 * one or more files passing through a Gulp stream.
 * 
 * @groupDescription Match Target Lists
 * Types representing a list of match targets used
 * to match sequences of characters or bytes.
 */
export namespace MatchTarget {

    /* Single Targets */

    /**
     * An exact `string` or {@link Buffer} to search for
     * within the contents of one or more files
     * passing through a Gulp stream.
     * 
     * When specified, attempts to search for an exact match of the specified `string`
     * or `Buffer`. If a `string` target is specified and the
     * {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     * option is used, attempts to search for an exact match of the
     * `string`, ignoring its case.
     * 
     * @template ContentsT  The {@link Contents} type of the match target.
     * 
     * @see                 {@link PatternTarget}
     * @see                 {@link DirectTargetList}
     * 
     * @group               Match Targets
     */
    export type DirectTarget <ContentsT extends Contents = Contents> = ContentsT;

    /**
     * A {@link RegExp regular expression pattern} to match against the contents
     * of one or more files passing through a Gulp stream.
     * 
     * When specified, attempts to search for segments matching the specified pattern.
     * 
     * Note that all of the following regular expression flags are considered
     * to be *optional* and will be automatically added to the regular expression
     * if they are not included in the original pattern:
     * 
     * | Name                                                  | Flag | Comments                                                                                                                                                   |
     * | ----------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
     * | {@link RegExp.prototype.global *Global*}              | `g`  | As long as the `limit` option is not set to `1`                                                                                                            |
     * | {@link RegExp.prototype.ignoreCase *Ignore Case*}     | `i`  | For all `Buffer`-based files and `string`-based files when the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`} option is used |
     * | {@link RegExp.prototype.hasIndices *Include Indices*} | `d`  |                                                                                                                                                            |
     * 
     * @see         {@link DirectTarget}
     * @see         {@link RegExp}
     * @see         {@link PatternTargetList}
     * 
     * @group       Match Targets
     */
    export type PatternTarget = RegExp;


    /* Multiple Targets */

    /**
     * A list of `string`s, {@link Buffer} values,
     * or {@link MatchTarget.PatternTarget regular expression patterns}
     * to search for within the contents of one or more files
     * passing through a Gulp stream.
     * 
     * - For each targeted segment that is {@link MatchTarget.DirectTarget directly specified},
     *   attempts to search for an exact match of the specified `string`
     *   or `Buffer`. If a `string` target is specified and the
     *   {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *   option is used, attempts to search for an exact match of the
     *   `string`, ignoring its case.
     * 
     * - For each {@link MatchTarget.PatternTarget regular expression pattern} that is specified,
     *   attempts to search for sequences of characters or bytes matching the specified pattern.
     * 
     *   Note that all of the following regular expression flags are considered
     *   to be *optional* and will be automatically added to the regular expression
     *   if they are not included in the original pattern:
     * 
     *   | Name                                                  | Flag | Comments                                                                                                                                                   |
     *   | ----------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
     *   | {@link RegExp.prototype.global *Global*}              | `g`  | As long as the `limit` option is not set to `1`                                                                                                            |
     *   | {@link RegExp.prototype.ignoreCase *Ignore Case*}     | `i`  | For all `Buffer`-based files and `string`-based files when the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`} option is used |
     *   | {@link RegExp.prototype.hasIndices *Include Indices*} | `d`  |                                                                                                                                                            |
     * 
     * > [!IMPORTANT]
     * > The order of the targets is **not** important, and matching segments are always
     * > transformed in the order they are encountered within the contents of each
     * > individual file passing through the Gulp stream (unless the
     * > {@link SearchOptions.BasicOptions.searchFromEnd `searchFromEnd`} option is used,
     * > in which case, the matching segments are transformed in the order they are encountered
     * > starting from the *end* of the file contents and working backward).
     * 
     * > [!WARNING]
     * > If multiple targets match the same sequence of characters or bytes in the same file,
     * > all of the subsequent duplicate matches will be **ignored**.
     * > 
     * > If the {@link BaseOptions.BasicOptions.errorReportingLevel `errorReportingLevel`}
     * > option is set to `'moderate'` or `'strict'`, a warning or error will also be
     * > printed to the console or thrown, respectively, for all duplicate matches.
     * 
     * For a list exclusively containing {@link DirectTarget}s
     * or {@link PatternTarget}s, see {@link DirectTargetList}
     * and {@link PatternTargetList}, respectively.
     * 
     * @template ContentsT  The {@link Contents} type of the match targets.
     * @template TargetT    The type of the {@link MatchTarget.SingleTarget individual match targets}.
     * 
     * @see                 {@link DirectTarget}
     * @see                 {@link PatternTarget}
     * @see                 {@link DirectTargetList}
     * @see                 {@link PatternTargetList}
     * 
     * @group               Match Target Lists
     */
    export type TargetList <
        ContentsT extends Contents = Contents,
        TargetT extends (DirectTarget<ContentsT> | PatternTarget) = (DirectTarget<ContentsT> | PatternTarget)
    > = TargetT[];

    /**
     * A list of exact `string` or {@link Buffer} values
     * to search for within the contents of one or more files
     * passing through a Gulp stream.
     * 
     * When specified, attempts to search for an exact match
     * of *any* of the specified `string` or `Buffer` values.
     * If a list of `string` targets is specified and the
     * {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     * option is used, attempts to search for an exact match of any of the
     * specified `string` values, ignoring their case.
     * 
     * > [!IMPORTANT]
     * > The order of the targets is **not** important, and matching segments are always
     * > transformed in the order they are encountered within the contents of each
     * > individual file passing through the Gulp stream (unless the
     * > {@link SearchOptions.BasicOptions.searchFromEnd `searchFromEnd`} option is used,
     * > in which case, the matching segments are transformed in the order they are encountered
     * > starting from the *end* of the file contents and working backward).
     * 
     * > [!WARNING]
     * > If multiple targets match the same sequence of characters or bytes in the same file,
     * > all of the subsequent duplicate matches will be **ignored**.
     * > 
     * > If the {@link BaseOptions.BasicOptions.errorReportingLevel `errorReportingLevel`}
     * > option is set to `'moderate'` or `'strict'`, a warning or error will also be
     * > printed to the console or thrown, respectively, for all duplicate matches.
     * 
     * @template ContentsT  The {@link Contents} type of the match targets.
     * 
     * @see                 {@link DirectTarget}
     * @see                 {@link TargetList}
     * @see                 {@link PatternTargetList}
     * 
     * @group               Match Target Lists
     */
    export type DirectTargetList <ContentsT extends Contents = Contents> = TargetList<ContentsT, DirectTarget<ContentsT>>;

    /**
     * A list of {@link PatternTarget regular expression patterns} to match
     * against the contents of one or more files passing through a Gulp stream. 
     * 
     * When specified, attempts to search for segments matching any of the specified
     * patterns.
     * 
     * Note that all of the following regular expression flags are considered
     * to be *optional* and will be automatically added to the regular expression
     * if they are not included in the original pattern:
     * 
     * | Name                                                  | Flag | Comments                                                                                                                                                   |
     * | ----------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
     * | {@link RegExp.prototype.global *Global*}              | `g`  | As long as the `limit` option is not set to `1`                                                                                                            |
     * | {@link RegExp.prototype.ignoreCase *Ignore Case*}     | `i`  | For all `Buffer`-based files and `string`-based files when the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`} option is used |
     * | {@link RegExp.prototype.hasIndices *Include Indices*} | `d`  |                                                                                                                                                            |
     * 
     * > [!IMPORTANT]
     * > The order of the patterns is **not** important, and matching segments are always
     * > transformed in the order they are encountered within the contents of each
     * > individual file passing through the Gulp stream (unless the
     * > {@link SearchOptions.BasicOptions.searchFromEnd `searchFromEnd`} option is used,
     * > in which case, the matching segments are transformed in the order they are encountered
     * > starting from the *end* of the file contents and working backward).
     * 
     * > [!WARNING]
     * > If multiple patterns match the same sequence of characters or bytes in the same file,
     * > all of the subsequent duplicate matches will be **ignored**.
     * > 
     * > If the {@link BaseOptions.BasicOptions.errorReportingLevel `errorReportingLevel`}
     * > option is set to `'moderate'` or `'strict'`, a warning or error will also be
     * > printed to the console or thrown, respectively, for all duplicate matches.
     * 
     * @see     {@link PatternTarget}
     * @see     {@link TargetList}
     * @see     {@link DirectTargetList}
     * 
     * @group   Match Target Lists
     */
    export type PatternTargetList = TargetList<Contents, PatternTarget>;

}

/**
 * An abstract {@link Map} of {@link MatchTarget}s to
 * the corresponding {@link MatchTransformationMap.TransformationData data}
 * used when performing the transformation.
 * 
 * @template ContentsT  The type of the {@link Contents} being used in the map.
 * @template TransformationDataT    The type of the {@link MatchTarget}s in the map.
 * 
 * @see                 {@link MatchTransformationMap}
 * @see                 {@link WrapMatchTransformationMap}
 */
abstract class AbstractMatchTransformationMap <
    ContentsT extends Contents = Contents,
    TransformationDataT = MatchTransformationMap.TransformationData<ContentsT>
> extends Map<MatchTarget<Contents.BaseContents<ContentsT>>, TransformationDataT>
{

    /* Class Constructor */

    /**
     * Construct a new `AbstractMatchTransformationMap`.
     * 
     * @param entriesOrIterable     An optional array or {@link Iterable}
     *                              of entries to add to the new map.
     * 
     * @group                       Class Construction
     */
    protected constructor (
        entriesOrIterable?: (
            readonly (readonly [MatchTarget<Contents.BaseContents<ContentsT>>, TransformationDataT])[]
            | Iterable<readonly [MatchTarget<Contents.BaseContents<ContentsT>>, TransformationDataT]>
            | null
        )
    ) {

        super(entriesOrIterable);

    }


    /* Static Class Methods */

    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link MatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * @param data          The `string` data that `target` is being mapped to.
     * 
     * @returns             An array representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<string>> (
        target: TargetT,
        data: string
    ): readonly [TargetT, string];
    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link MatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * 
     * @param data          The {@link ContentMatcherFunction transformation handler function}
     *                      that `target` is being mapped to.
     * 
     * @returns             An array representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<string>> (
        target: TargetT,
        data: ContentMatcherFunction<string, TargetT>
    ): readonly [TargetT, ContentMatcherFunction<string>];

    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link MatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * @param data          The {@link Buffer} data that `target` is being mapped to.
     * 
     * @returns             An array representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<Buffer>> (
        target: TargetT,
        data: Buffer
    ): readonly [TargetT, Buffer];
    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link MatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * 
     * @param data          The {@link ContentMatcherFunction transformation handler function}
     *                      that `target` is being mapped to.
     * 
     * @returns             An array representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<Buffer>> (
        target: TargetT,
        data: ContentMatcherFunction<Buffer, TargetT>
    ): readonly [TargetT, ContentMatcherFunction<Buffer>];
    
    static entry (
        target: MatchTarget,
        data: Contents | ContentMatcherFunction
    ): readonly [MatchTarget, Contents | ContentMatcherFunction] {

        return [target, data];

    }
    

    /* Internal Instance Methods */

    /**
     * An unused instance method used to force `AbstractMatchTransformationMap`
     * instances to be *Covariant*.
     * 
     * **This method should never be invoked.**
     * 
     * @throws  An {@link Error} if this method is ever called.
     */
    #_forceCovariance (): ContentsT {

        throw new Error("This method should never be invoked!");

    }

}

/**
 * A {@link Map} of {@link MatchTarget}s to the corresponding 
 * {@link MatchTransformationMap.TransformationData transformation data}
 * used when performing the transformation.
 * 
 * > [!IMPORTANT]
 * > The order of the map entries is **not** important, and matching segments are always
 * > transformed in the order they are encountered within the contents of each individual
 * > file passing through the Gulp stream, regardless of which {@link MatchTarget} matched them
 * > (unless the {@link SearchOptions.BasicOptions.searchFromEnd `searchFromEnd`} option is used,
 * > in which case, the matching segments are transformed in the order they are encountered
 * > starting from the *end* of the file contents and working backward).
 * 
 * > [!WARNING]
 * > If a match target matches the same sequence of characters or bytes in the same
 * > file more than once, all of the subsequent duplicate matches will **not** be 
 * > transformed.
 * >
 * > If the {@link BaseOptions.BasicOptions.errorReportingLevel `errorReportingLevel`}
 * > option is set to `'moderate'` or `'strict'`, a warning or error will also be
 * > printed to the console or thrown, respectively.
 * 
 * For a map of {@link MatchTarget}s to {@link MatchTransformationMap.TransformationData transformation data}
 * suitable for *wrapping transformations* (e.g., {@link core.wrapSelection `wrapSelection()`}),
 * see {@link WrapMatchTransformationMap}.
 * 
 * @template ContentsT  The type of the {@link Contents} being used in the map.
 * 
 * @see                 {@link WrapMatchTransformationMap}
 * @group               Content Matching
 */
export class MatchTransformationMap <ContentsT extends Contents = Contents>
    extends AbstractMatchTransformationMap<ContentsT, MatchTransformationMap.TransformationData<ContentsT>>
{

    /* Class Construction */

    /**
     * Construct a new, empty `MatchTransformationMap`.
     * 
     * > [!WARNING]
     * > While you *can* construct `MatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use the static {@link createMap `createMap()`}
     * > class method instead, which provides stronger and more useful types.
     * > 
     * > If you do choose to use the class constructor to create new `MatchTransformationMap` objects,
     * > you will most likely have to rely on *type assertions* to achieve the same results as
     * > simply using the static {@link createMap `createMap()`} method.
     * 
     * @see     {@link createMap `createMap()`}
     * @see     {@link entry `entry()`}
     * 
     * @group   Class Construction
     */
    constructor ();
    /**
     * Construct a new `MatchTransformationMap` containing the specified `entries`.
     * 
     * > [!WARNING]
     * > While you *can* construct `MatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use the static {@link createMap `createMap()`}
     * > class method instead, which provides stronger and more useful types.
     * > 
     * > If you do choose to use the class constructor to create new `MatchTransformationMap` objects,
     * > you will most likely have to rely on *type assertions* to achieve the same results as
     * > simply using the static {@link createMap `createMap()`} method.
     * 
     * @param entries
     *    An array containing the entries to add to the new `MatchTransformationMap`
     *    where each entry is represented by an array with the first element containing
     *    the {@link MatchTarget match target} and the second element containing the
     *    {@link MatchTransformationMap.TransformationData transformation data or handler function} to
     *    be mapped to the specified target.
     * 
     *    While you *can* directly specify the arrays for each entry, it is generally recommended
     *    to use the static {@link MatchTransformationMap.entry `entry()`} method instead,
     *    which provides stronger and more useful types when constructing each map entry.
     * 
     * @see     {@link createMap `createMap()`}
     * @see     {@link entry `entry()`}
     * 
     * @group   Class Construction
     */
    constructor (
        entries?: readonly (readonly [
            MatchTarget<Contents.BaseContents<ContentsT>>,
            MatchTransformationMap.TransformationData<ContentsT>
        ])[] | null
    );
    /**
     * Construct a new `MatchTransformationMap` containing the
     * map entries returned by the designated `iterable`.
     * 
     * > [!WARNING]
     * > While you *can* construct `MatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use the static {@link createMap `createMap()`}
     * > class method instead, which provides stronger and more useful types.
     * > 
     * > If you do choose to use the class constructor to create new `MatchTransformationMap` objects,
     * > you will most likely have to rely on *type assertions* to achieve the same results as
     * > simply using the static {@link createMap `createMap()`} method.
     * 
     * @param iterable
     *    An {@link Iterable} responsible for returning the entries to add to the
     *    new `MatchTransformationMap` where each entry is represented by an array with
     *    the first element containing the {@link MatchTarget match target} and the
     *    second element containing the {@link MatchTransformationMap.TransformationData transformation data or handler function}
     *    to be mapped to the specified target.
     * 
     * @see     {@link createMap `createMap()`}
     * @see     {@link entry `entry()`}
     * 
     * @group   Class Construction
     */
    constructor (
        iterable?: Iterable<readonly [
            MatchTarget<Contents.BaseContents<ContentsT>>,
            MatchTransformationMap.TransformationData<ContentsT>
        ]> | null
    );
    constructor (
        entriesOrIterable?: (
            readonly (readonly [
                MatchTarget<Contents.BaseContents<ContentsT>>,
                MatchTransformationMap.TransformationData<ContentsT>
            ])[]
            | Iterable<readonly [
                MatchTarget<Contents.BaseContents<ContentsT>>,
                MatchTransformationMap.TransformationData<ContentsT>
            ]>
            | null
        )
    ) {

        super(entriesOrIterable);

    }

    /**
     * Create a new, empty `MatchTransformationMap`.
     * 
     * > [!TIP]
     * > While you *can* construct `MatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use this static class method instead,
     * > which provides stronger and more useful types than the class constructor.
     * 
     * @see     {@link entry `entry()`}
     * @group   Class Construction
     */
    static createMap (): MatchTransformationMap;
    /**
     * Create a new `MatchTransformationMap` containing the
     * specified `string`-based `entries`.
     * 
     * > [!TIP]
     * > While you *can* construct `MatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use this static class method instead,
     * > which provides stronger and more useful types than the class constructor.
     * 
     * @param entries
     *    An array containing the entries to add to the new `MatchTransformationMap`
     *    where each entry is represented by an array with the first element containing
     *    the {@link MatchTarget match target} and the second element containing the
     *    {@link InsertedContents transformation data or handler function} to
     *    be mapped to the specified target.
     * 
     *    While you *can* directly specify the arrays for each entry, it is generally recommended
     *    to use the static {@link MatchTransformationMap.entry `entry()`} method instead,
     *    which provides stronger and more useful types when constructing each map entry.
     * 
     * @see     {@link entry `entry()`}
     * @group   Class Construction
     */
    static createMap (
        entries?: readonly (readonly [
            MatchTarget<string>,
            string | ContentMatcherFunction<string>
        ])[] | null
    ): MatchTransformationMap<string>;
    /**
     * Create a new `MatchTransformationMap` containing the
     * specified {@link Buffer}-based `entries`.
     * 
     * > [!TIP]
     * > While you *can* construct `MatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use this static class method instead,
     * > which provides stronger and more useful types than the class constructor.
     * 
     * @param entries
     *    An array containing the entries to add to the new `MatchTransformationMap`
     *    where each entry is represented by an array with the first element containing
     *    the {@link MatchTarget match target} and the second element containing the
     *    {@link InsertedContents transformation data or handler function} to
     *    be mapped to the specified target.
     * 
     *    While you *can* directly specify the arrays for each entry, it is generally recommended
     *    to use the static {@link MatchTransformationMap.entry `entry()`} method instead,
     *    which provides stronger and more useful types when constructing each map entry.
     * 
     * @see     {@link entry `entry()`}
     * @group   Class Construction
     */
    static createMap (
        entries?: readonly (readonly [
            MatchTarget<Buffer>,
            Buffer | ContentMatcherFunction<Buffer>
        ])[] | null
    ): MatchTransformationMap<Buffer>;
    /**
     * Construct a new `MatchTransformationMap` containing the
     * `string`-based map entries returned by the designated `iterable`.
     * 
     * > [!TIP]
     * > While you *can* construct `MatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use this static class method instead,
     * > which provides stronger and more useful types than the class constructor.
     * 
     * @param iterable
     *    An {@link Iterable} responsible for returning the entries to add to the
     *    new `MatchTransformationMap` where each entry is represented by an array with
     *    the first element containing the {@link MatchTarget match target} and the
     *    second element containing the {@link InsertedContents transformation data or handler function}
     *    to be mapped to the specified target.
     * 
     * @see     {@link entry `entry()`}
     * @group   Class Construction
     */
    static createMap (
        iterable?: Iterable<readonly [
            MatchTarget<string>,
            string | ContentMatcherFunction<string>
        ]> | null
    ): MatchTransformationMap<string>;
    /**
     * Construct a new `MatchTransformationMap` containing the
     * {@link Buffer}-based map entries returned by the designated `iterable`.
     * 
     * > [!TIP]
     * > While you *can* construct `MatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use this static class method instead,
     * > which provides stronger and more useful types than the class constructor.
     * 
     * @param iterable
     *    An {@link Iterable} responsible for returning the entries to add to the
     *    new `MatchTransformationMap` where each entry is represented by an array with
     *    the first element containing the {@link MatchTarget match target} and the
     *    second element containing the {@link InsertedContents transformation data or handler function}
     *    to be mapped to the specified target.
     * 
     * @see     {@link entry `entry()`}
     * @group   Class Construction
     */
    static createMap (
        iterable?: Iterable<readonly [
            MatchTarget<Buffer>,
            Buffer | ContentMatcherFunction<Buffer>
        ]> | null
    ): MatchTransformationMap<Buffer>;
    static createMap (
        entriesOrIterable?: (
            readonly (readonly [MatchTarget, InsertedContents])[]
            | Iterable<readonly [MatchTarget, InsertedContents]>
            | null
        )
    ): MatchTransformationMap {

        return new MatchTransformationMap(entriesOrIterable);

    }


    /* Overridden Instance Methods */

    /**
     * Retrieve the {@link MatchTransformationMap.TransformationData transformation data}
     * corresponding to the specified {@link MatchTarget} in the match map.
     * 
     * @template TargetT
     *    The type of the `target` argument.
     * 
     * @param target
     *    The {@link MatchTarget} to search for in the match map.
     * 
     * @returns
     *    The {@link MatchTransformationMap.TransformationData transformation data}
     *    associated to the specified `target` in the match map.
     * 
     *    If the specified `target` has not been added to the match map
     *    or was removed by a previous call to {@link delete `delete()`},
     *    returns `undefined`.
     * 
     * @override
     * @group Map Entries
     */
    get <TargetT extends MatchTarget<Contents.BaseContents<ContentsT>>> (
        target: TargetT
    ): MatchTransformationMap.TransformationData<ContentsT, TargetT> | undefined {

        return super.get(target);

    }

    /**
     * Associate the specified {@link MatchTransformationMap.TransformationData transformation data}
     * with the designated {@link MatchTarget} in the match map.
     * 
     * If the specified `target` does not exist in the match map, a new entry containing the
     * specified `target` and `data` will be added to the match map. If the specified `target` has
     * already been added to the match map, the existing entry will be updated to the new `data`.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} used to match sequences of characters or bytes
     *                      in one or more files passing through a Gulp stream.
     * 
     * @param data          The {@link MatchTransformationMap.TransformationData transformation data}
     *                      to be associated with the specified `target`.
     * 
     * @returns             `this` object.
     * 
     * @override
     * @group Map Entries
     */
    set <TargetT extends MatchTarget<Contents.BaseContents<ContentsT>>> (
        target: TargetT,
        data: MatchTransformationMap.TransformationData<ContentsT, TargetT>
    ): this {

        return super.set(target, data);

    }

    /**
     * Iterate over the contents of the match map using the specified `callbackFn`.
     * 
     * > [!NOTE]
     * > Just as with a standard {@link Map}, the specified function will be invoked
     * > *once per entry* in the order the entries were **inserted** into the match map.
     * 
     * @template TargetT
     *    The type of the `target` argument of the specified `callbackFn`.
     * 
     * @param callbackFn
     *    The callback function used to iterate over the contents of the match map.
     * 
     *    The callback function is provided the {@link MatchTransformationMap.TransformationData transformation data}
     *    and {@link MatchTarget} comprising each map entry, as well as a reference to the map itself.
     * 
     * @param thisArg
     *    The value to use as `this` within the `callbackFn`.
     * 
     * @override
     * @group Map Entries
     */
    forEach <TargetT extends MatchTarget<Contents.BaseContents<ContentsT>>> (
        callbackFn: MatchTransformationMap.ForEachCallbackFunction<ContentsT, TargetT>,
        thisArg?: any
    ): void {
        
        super.forEach(callbackFn, thisArg);

    }
    
}
/**
 * @inheritdoc MatchTransformationMap:class
 * @group Content Matching
 */
export namespace MatchTransformationMap {

    /**
     * A type representing the data to be used when performing
     * a transformation on the contents of a file.
     * 
     * This is the type used as the *value* for the {@link MatchTransformationMap}.
     * 
     * For example, `TransformationData` refers to the data inserted
     * before the contents when using {@link core.prepend `prepend()`},
     * as well as the replacement when using {@link core.replace `replace()`}.
     * 
     * @template ContentsT  The type of the {@link Contents} being used in the map.
     * @template TargetT    The type of the {@link MatchTarget}s being used in the map.
     */
    export type TransformationData <
        ContentsT extends Contents = Contents,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>
    > = (
        | InsertedContents<Contents.BaseContents<ContentsT>, TargetT>
        | ReplacedContents<Contents.BaseContents<ContentsT>, TargetT>
    );

    /**
     * A callback function passed to a {@link MatchTransformationMap}
     * to iterate over its contents using the {@link MatchTransformationMap.forEach `forEach()`} method.
     * 
     * @template ContentsT  The type of the {@link Contents} being used in the map.
     * @template TargetT    The type of the {@link MatchTarget}s being used in the map.
     * 
     * @param data          The {@link TransformationData transformation data} associated with
     *                      the `target` in the current map entry being iterated over.
     * 
     * @param target        The {@link MatchTarget} associated with the `data` in the
     *                      current map entry being iterated over.
     * 
     * @param map           A reference to the {@link MatchTransformationMap} being iterated over.
     * 
     * @see                 {@link MatchTransformationMap.forEach The `forEach()` method}
     */
    export type ForEachCallbackFunction <
        ContentsT extends Contents = Contents,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>
    > = (
        /**
         * The {@link TransformationData transformation data} associated with
         * the `target` in the current map entry being iterated over.
         */
        data: TransformationData<ContentsT, TargetT>,
        /**
         * The {@link MatchTarget} associated with the `data` in the
         * current map entry being iterated over.
         */
        target: TargetT,
        /**
         * A reference to the {@link MatchTransformationMap} being iterated over.
         */
        map: MatchTransformationMap<ContentsT>
    ) => void;

}

/**
 * A {@link Map} of {@link MatchTarget}s to the corresponding
 * {@link MatchTransformationMap.TransformationData data} used when performing
 * a *wrapping transformation* (e.g., {@link core.wrapSelection `wrapSelection()`}).
 * 
 * > [!IMPORTANT]
 * > The order of the map entries is **not** important, and matching segments are always
 * > transformed in the order they are encountered within the contents of each individual
 * > file passing through the Gulp stream, regardless of which {@link MatchTarget} matched them
 * > (unless the {@link SearchOptions.BasicOptions.searchFromEnd `searchFromEnd`} option is used,
 * > in which case, the matching segments are transformed in the order they are encountered
 * > starting from the *end* of the file contents and working backward).
 * 
 * > [!WARNING]
 * > If a match target matches the same sequence of characters or bytes in the same
 * > file more than once, all of the subsequent duplicate matches will **not** be 
 * > transformed.
 * >
 * > If the {@link BaseOptions.BasicOptions.errorReportingLevel `errorReportingLevel`}
 * > option is set to `'moderate'` or `'strict'`, a warning or error will also be
 * > printed to the console or thrown, respectively.
 * 
 * For a map of {@link MatchTarget}s to {@link MatchTransformationMap.TransformationData transformation data}
 * suitable for *any* type of transformation, see {@link MatchTransformationMap}.
 * 
 * @template ContentsT  The type of the {@link Contents} being used in the map.
 * 
 * @see                 {@link MatchTransformationMap}
 * @group               Content Matching
 */
export class WrapMatchTransformationMap <
    ContentsT extends Contents = Contents
> extends AbstractMatchTransformationMap<ContentsT, WrapMatchTransformationMap.TransformationData<ContentsT>> {

    /* Class Construction */

    /**
     * Construct a new, empty `WrapMatchTransformationMap`.
     * 
     * > [!WARNING]
     * > While you *can* construct `WrapMatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use the static {@link createMap `createMap()`}
     * > class method instead, which provides stronger and more useful types.
     * > 
     * > If you do choose to use the class constructor to create new `WrapMatchTransformationMap` objects,
     * > you will most likely have to rely on *type assertions* to achieve the same results as
     * > simply using the static {@link createMap `createMap()`} method.
     * 
     * @see     {@link createMap `createMap()`}
     * @see     {@link entry `entry()`}
     * 
     * @group   Class Construction
     */
    constructor ();
    /**
     * Construct a new `WrapMatchTransformationMap` containing the specified `entries`.
     * 
     * > [!WARNING]
     * > While you *can* construct `WrapMatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use the static {@link createMap `createMap()`}
     * > class method instead, which provides stronger and more useful types.
     * > 
     * > If you do choose to use the class constructor to create new `WrapMatchTransformationMap` objects,
     * > you will most likely have to rely on *type assertions* to achieve the same results as
     * > simply using the static {@link createMap `createMap()`} method.
     * 
     * @param entries
     *    An array containing the entries to add to the new `MatchTransformationMap`
     *    where each entry is represented by an array with the first element containing
     *    the {@link MatchTarget match target} and the second element containing the
     *    {@link WrapMatchTransformationMap.TransformationData transformation data or handler function(s)} to
     *    be mapped to the specified target.
     * 
     *    While you *can* directly specify the arrays for each entry, it is generally recommended
     *    to use the static {@link entry `entry()`} method instead,
     *    which provides stronger and more useful types when constructing each map entry.
     * 
     * @see     {@link createMap `createMap()`}
     * @see     {@link entry `entry()`}
     * 
     * @group   Class Construction
     */
    constructor (
        entries?: readonly (readonly [
            MatchTarget<Contents.BaseContents<ContentsT>>,
            WrapMatchTransformationMap.TransformationData<ContentsT>
        ])[] | null
    );
    /**
     * Construct a new `WrapMatchTransformationMap` containing the
     * map entries returned by the designated `iterable`.
     * 
     * > [!WARNING]
     * > While you *can* construct `WrapMatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use the static {@link createMap `createMap()`}
     * > class method instead, which provides stronger and more useful types.
     * > 
     * > If you do choose to use the class constructor to create new `WrapMatchTransformationMap` objects,
     * > you will most likely have to rely on *type assertions* to achieve the same results as
     * > simply using the static {@link createMap `createMap()`} method.
     * 
     * @param iterable  An {@link Iterable} responsible for returning the entries to add to the
     *                  new `WrapMatchTransformationMap` where each entry is represented by an array with
     *                  the first element containing the {@link MatchTarget match target} and the second element containing the
     *                  {@link WrapMatchTransformationMap.TransformationData transformation data or handler function}
     *                  to be mapped to the specified target.
     * 
     * @see             {@link createMap `createMap()`}
     * @see             {@link entry `entry()`}
     * 
     * @group           Class Construction
     */
    constructor (
        iterable?: Iterable<readonly [
            MatchTarget<Contents.BaseContents<ContentsT>>,
            WrapMatchTransformationMap.TransformationData<ContentsT>
        ]> | null
    );
    constructor (
        entriesOrIterable?: (
            readonly (readonly [
                MatchTarget<Contents.BaseContents<ContentsT>>,
                WrapMatchTransformationMap.TransformationData<ContentsT>
            ])[]
            | Iterable<readonly [
                MatchTarget<Contents.BaseContents<ContentsT>>,
                WrapMatchTransformationMap.TransformationData<ContentsT>
            ]>
            | null
        )
    ) {

        super(entriesOrIterable);

    }

    /**
     * Create a new, empty `WrapMatchTransformationMap`.
     * 
     * > [!TIP]
     * > While you *can* construct `WrapMatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use this static class method instead,
     * > which provides stronger and more useful types than the class constructor.
     * 
     * @see     {@link entry `entry()`}
     * @group   Class Construction
     * 
     * @override
     */
    static createMap (): MatchTransformationMap;
    /**
     * Create a new `WrapMatchTransformationMap` containing the
     * specified `string`-based `entries`.
     * 
     * > [!TIP]
     * > While you *can* construct `WrapMatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use this static class method instead,
     * > which provides stronger and more useful types than the class constructor.
     * 
     * @param entries
     *    An array containing the entries to add to the new `WrapMatchTransformationMap`
     *    where each entry is represented by an array with the first element containing
     *    the {@link MatchTarget match target} and the second element containing the
     *    {@link WrapMatchTransformationMap.TransformationData transformation data or handler function(s)}
     *    to be mapped to the specified target.
     * 
     *    While you *can* directly specify the arrays for each entry, it is generally recommended
     *    to use the static {@link entry `entry()`} method instead,
     *    which provides stronger and more useful types when constructing each map entry.
     * 
     * @see     {@link entry `entry()`}
     * @group   Class Construction
     * 
     * @override
     */
    static createMap (
        entries?: readonly (readonly [
            MatchTarget<string>,
            string | ContentMatcherFunction<string> | WrapMatchTransformationMap.WrapContentsArray<string>
        ])[] | null
    ): WrapMatchTransformationMap<string>;
    /**
     * Create a new `WrapMatchTransformationMap` containing the
     * specified {@link Buffer}-based `entries`.
     * 
     * > [!TIP]
     * > While you *can* construct `WrapMatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use this static class method instead,
     * > which provides stronger and more useful types than the class constructor.
     * 
     * @param entries
     *    An array containing the entries to add to the new `WrapMatchTransformationMap`
     *    where each entry is represented by an array with the first element containing
     *    the {@link MatchTarget match target} and the second element containing the
     *    {@link WrapMatchTransformationMap.TransformationData transformation data or handler function(s)}
     *    to be mapped to the specified target.
     * 
     *    While you *can* directly specify the arrays for each entry, it is generally recommended
     *    to use the static {@link entry `entry()`} method instead,
     *    which provides stronger and more useful types when constructing each map entry.
     * 
     * @see     {@link entry `entry()`}
     * @group   Class Construction
     * 
     * @override
     */
    static createMap (
        entries?: readonly (readonly [
            MatchTarget<Buffer>,
            Buffer | ContentMatcherFunction<Buffer> | WrapMatchTransformationMap.WrapContentsArray<Buffer>
        ])[] | null
    ): WrapMatchTransformationMap<Buffer>;
    /**
     * Construct a new `WrapMatchTransformationMap` containing the
     * `string`-based map entries returned by the designated `iterable`.
     * 
     * > [!TIP]
     * > While you *can* construct `WrapMatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use this static class method instead,
     * > which provides stronger and more useful types than the class constructor.
     * 
     * @param iterable
     *    An {@link Iterable} responsible for returning the entries to add to the
     *    new `WrapMatchTransformationMap` where each entry is represented by an array with
     *    the first element containing the {@link MatchTarget match target} and the second element containing the
     *    {@link WrapMatchTransformationMap.TransformationData transformation data or handler function(s)}
     *    to be mapped to the specified target.
     * 
     * @see     {@link entry `entry()`}
     * @group   Class Construction
     * 
     * @override
     */
    static createMap (
        iterable?: Iterable<readonly [
            MatchTarget<string>,
            string | ContentMatcherFunction<string> | WrapMatchTransformationMap.WrapContentsArray<string>
        ]> | null
    ): WrapMatchTransformationMap<string>;
    /**
     * Construct a new `WrapMatchTransformationMap` containing the
     * {@link Buffer}-based map entries returned by the designated `iterable`.
     * 
     * > [!TIP]
     * > While you *can* construct `WrapMatchTransformationMap` objects using the constructor,
     * > it is generally recommended to use this static class method instead,
     * > which provides stronger and more useful types than the class constructor.
     * 
     * @param iterable  An {@link Iterable} responsible for returning the entries to add to the
     *                  new `WrapMatchTransformationMap` where each entry is represented by an array with
     *                  the first element containing the {@link MatchTarget match target} and the second element containing the 
     *                  {@link WrapMatchTransformationMap.TransformationData transformation data or handler function(s)}
     *                  to be mapped to the specified target.
     * 
     * @see             {@link entry `entry()`}
     * @group           Class Construction
     * 
     * @override
     */
    static createMap (
        iterable?: Iterable<readonly [
            MatchTarget<Buffer>,
            Buffer | ContentMatcherFunction<Buffer> | WrapMatchTransformationMap.WrapContentsArray<Buffer>
        ]> | null
    ): WrapMatchTransformationMap<Buffer>;
    static createMap (
        entriesOrIterable?: (
            readonly (readonly [
                MatchTarget,
                WrapMatchTransformationMap.TransformationData
            ])[]
            | Iterable<readonly [
                MatchTarget,
                WrapMatchTransformationMap.TransformationData
            ]>
            | null
        )
    ): WrapMatchTransformationMap {

        return new WrapMatchTransformationMap(entriesOrIterable);

    }


    /* Overridden Static Methods */

    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link WrapMatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * @param data          The `string` data that `target` is being mapped to.
     * 
     * @returns             A tuple representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<string>> (
        target: TargetT,
        data: string
    ): readonly [TargetT, string];
    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link WrapMatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * 
     * @param data          The `string`-based {@link ContentMatcherFunction transformation handler function}
     *                      that `target` is being mapped to.
     * 
     * @returns             A tuple representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<string>> (
        target: TargetT,
        data: ContentMatcherFunction<string, TargetT>
    ): readonly [TargetT, ContentMatcherFunction<string>];
    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link WrapMatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * 
     * @param before        The `string` data to be inserted *before* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @param after         The `string` data to be inserted *after* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @returns             A tuple representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<string>> (
        target: TargetT,
        before: string,
        after?: string
    ): readonly [TargetT, [string, string?]];
    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link WrapMatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * 
     * @param before        The `string`-based {@link ContentMatcherFunction transformation handler function}
     *                      responsible for returning the data to be inserted *before* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @param after         The `string` data to be inserted *after* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @returns             A tuple representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<string>> (
        target: TargetT,
        before: ContentMatcherFunction<string, TargetT>,
        after?: string
    ): readonly [TargetT, [ContentMatcherFunction<string>, string?]];
    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link WrapMatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * 
     * @param before        The `string` data to be inserted *before* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @param after         The `string`-based {@link ContentMatcherFunction transformation handler function}
     *                      responsible for returning the data to be inserted *after* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @returns             A tuple representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<string>> (
        target: TargetT,
        before: string,
        after?: ContentMatcherFunction<string, TargetT>
    ): readonly [TargetT, [string, ContentMatcherFunction<string>?]];
    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link WrapMatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * 
     * @param before        The `string`-based {@link ContentMatcherFunction transformation handler function}
     *                      responsible for returning the data to be inserted *before* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @param after         The `string`-based {@link ContentMatcherFunction transformation handler function}
     *                      responsible for returning the data to be inserted *after* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @returns             A tuple representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<string>> (
        target: TargetT,
        before: ContentMatcherFunction<string, TargetT>,
        after?: ContentMatcherFunction<string, TargetT>
    ): readonly [TargetT, [ContentMatcherFunction<string>, ContentMatcherFunction<string>?]];

    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link WrapMatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * @param data          The {@link Buffer} data that `target` is being mapped to.
     * 
     * @returns             A tuple representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<Buffer>> (
        target: TargetT,
        data: Buffer
    ): readonly [TargetT, Buffer];
    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link WrapMatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * 
     * @param data          The {@link Buffer}-based {@link ContentMatcherFunction transformation handler function}
     *                      that `target` is being mapped to.
     * 
     * @returns             A tuple representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<Buffer>> (
        target: TargetT,
        data: ContentMatcherFunction<Buffer, TargetT>
    ): readonly [TargetT, ContentMatcherFunction<Buffer>];
    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link WrapMatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * 
     * @param before        The {@link Buffer} data to be inserted *before* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @param after         The {@link Buffer} data to be inserted *after* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @returns             A tuple representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<Buffer>> (
        target: TargetT,
        before: Buffer,
        after?: Buffer
    ): readonly [TargetT, [Buffer, Buffer?]];
    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link WrapMatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * 
     * @param before        The {@link Buffer}-based {@link ContentMatcherFunction transformation handler function}
     *                      responsible for returning the data to be inserted *before* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @param after         The {@link Buffer} data to be inserted *after* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @returns             A tuple representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<Buffer>> (
        target: TargetT,
        before: ContentMatcherFunction<Buffer, TargetT>,
        after?: Buffer
    ): readonly [TargetT, [ContentMatcherFunction<Buffer>, Buffer?]];
    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link WrapMatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * 
     * @param before        The {@link Buffer} data to be inserted *before* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @param after         The {@link Buffer}-based {@link ContentMatcherFunction transformation handler function}
     *                      responsible for returning the data to be inserted *after* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @returns             A tuple representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<Buffer>> (
        target: TargetT,
        before: Buffer,
        after?: ContentMatcherFunction<Buffer, TargetT>
    ): readonly [TargetT, [Buffer, ContentMatcherFunction<Buffer>?]];
    /**
     * Generate a new entry for a map of {@link MatchTarget}s to
     * the corresponding {@link WrapMatchTransformationMap.TransformationData data}
     * used when performing the transformation.
     * 
     * > [!TIP]
     * > It is strongly recommended to use this static method rather
     * > than directly passing an array representing the map entry,
     * > as this method provides stronger and more useful typings.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} being mapped.
     * 
     * @param before        The {@link Buffer}-based {@link ContentMatcherFunction transformation handler function}
     *                      responsible for returning the data to be inserted *before* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @param after         The {@link Buffer}-based {@link ContentMatcherFunction transformation handler function}
     *                      responsible for returning the data to be inserted *after* sequences of characters
     *                      or bytes that match the designated `target`.
     * 
     * @returns             A tuple representing the new map entry.
     * 
     * @group               Map Entries
     */
    static entry <TargetT extends MatchTarget<Buffer>> (
        target: TargetT,
        before: ContentMatcherFunction<Buffer, TargetT>,
        after?: ContentMatcherFunction<Buffer, TargetT>
    ): readonly [TargetT, [ContentMatcherFunction<Buffer>, ContentMatcherFunction<Buffer>?]];

    static entry (
        target: MatchTarget,
        ...data: WrapMatchTransformationMap.WrapContentsArray
    ): readonly [MatchTarget, Contents | ContentMatcherFunction | WrapMatchTransformationMap.WrapContentsArray] {

        return [target, data];

    }


    /* Overridden Instance Methods */

    /**
     * Retrieve the {@link WrapMatchTransformationMap.TransformationData transformation data}
     * corresponding to the specified {@link MatchTarget} in the match map.
     * 
     * @template TargetT
     *    The type of the `target` argument.
     * 
     * @param target
     *    The {@link MatchTarget} to search for in the match map.
     * 
     * @returns
     *    The {@link WrapMatchTransformationMap.TransformationData transformation data}
     *    associated to the specified `target` in the match map.
     * 
     *    If the specified `target` has not been added to the match map
     *    or was removed by a previous call to {@link delete `delete()`},
     *    returns `undefined`.
     * 
     * @override
     * @group Map Entries
     */
    get <TargetT extends MatchTarget<Contents.BaseContents<ContentsT>>> (
        target: TargetT
    ): WrapMatchTransformationMap.TransformationData<ContentsT, TargetT> | undefined {

        return super.get(target);

    }

    /**
     * Associate the specified {@link WrapMatchTransformationMap.TransformationData transformation data}
     * with the designated {@link MatchTarget} in the match map.
     * 
     * If the specified `target` does not exist in the match map, a new entry containing the
     * specified `target` and `data` will be added to the match map. If the specified `target` has
     * already been added to the match map, the existing entry will be updated to the new `data`.
     * 
     * @template TargetT    The type of the `target` argument.
     * 
     * @param target        The {@link MatchTarget} used to match sequences of characters or bytes
     *                      in one or more files passing through a Gulp stream.
     * 
     * @param data          The {@link MatchTransformationMap.TransformationData transformation data}
     *                      to be associated with the specified `target`.
     * 
     * @returns             `this` object.
     * 
     * @override
     * @group Map Entries
     */
    set <TargetT extends MatchTarget<Contents.BaseContents<ContentsT>>> (
        key: TargetT,
        value: MatchTransformationMap.TransformationData<ContentsT, TargetT> | WrapMatchTransformationMap.WrapContentsArray<ContentsT, TargetT>
    ): this {

        return super.set(key, value);

    }

    /**
     * Iterate over the contents of the match map using the specified `callbackFn`.
     * 
     * > [!NOTE]
     * > Just as with a standard {@link Map}, the specified function will be invoked
     * > *once per entry* in the order the entries were **inserted** into the match map.
     * 
     * @template TargetT
     *    The type of the `target` argument of the specified `callbackFn`.
     * 
     * @param callbackFn
     *    The callback function used to iterate over the contents of the match map.
     * 
     *    The callback function is provided the {@link WrapMatchTransformationMap.TransformationData transformation data}
     *    and {@link MatchTarget} comprising each map entry, as well as a reference to the map itself.
     * 
     * @param thisArg
     *    The value to use as `this` within the `callbackFn`.
     * 
     * @override
     * @group Map Entries
     */
    forEach <TargetT extends MatchTarget<Contents.BaseContents<ContentsT>>> (
        callbackfn: WrapMatchTransformationMap.ForEachCallbackFunction<ContentsT, TargetT>,
        thisArg?: any
    ): void {
        
        super.forEach(callbackfn, thisArg);

    }

}
/**
 * @inheritdoc WrapMatchTransformationMap:class
 * @group Content Matching
 */
export namespace WrapMatchTransformationMap {

    /* Transformation Data */

    /**
     * A tuple type that can be set as the value of an entry
     * in a {@link WrapMatchTransformationMap} to specify
     * the {@link MatchTransformationMap.TransformationData transformation data}
     * to be inserted before and after matching segments
     * within one or more files passing through the Gulp stream.
     * 
     * Only the first element, `beforeData`, is required. If the
     * second element, `afterData`, is omitted, it will inherit
     * the value of the first element, `beforeData`.
     * 
     * @template ContentsT          The type of the {@link Contents} being used in the map.
     * @template TargetT            The type of the {@link MatchTarget}s in the map.
     * 
     * @group Transformation Data
     */
    export type WrapContentsArray <
        ContentsT extends Contents = Contents,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>
    > = [
        beforeData: MatchTransformationMap.TransformationData<ContentsT, TargetT>,
        afterData?: MatchTransformationMap.TransformationData<ContentsT, TargetT>
    ];

    /**
     * A type representing the data to be used when performing
     * a *wrapping transformation* (e.g., {@link core.wrapSelection `wrapSelection()`}).
     * 
     * This is the type used as the *value* for the {@link WrapMatchTransformationMap}.
     * 
     * @template ContentsT  The type of the {@link Contents} being used in the map.
     * @template TargetT    The type of the {@link MatchTarget}s being used in the map.
     * 
     * @group               Transformation Data
     */
    export type TransformationData <
        ContentsT extends Contents = Contents,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>
    > = (
        | MatchTransformationMap.TransformationData<ContentsT, TargetT>
        | WrapContentsArray<ContentsT, TargetT>
    );


    /* Function Types */

    /**
     * A callback function passed to a {@link WrapMatchTransformationMap}
     * to iterate over its contents using the {@link WrapMatchTransformationMap.forEach `forEach()`} method.
     * 
     * @template ContentsT  The type of the {@link Contents} being used in the map.
     * @template TargetT    The type of the {@link MatchTarget}s being used in the map.
     * 
     * @param data          The {@link TransformationData transformation data} associated with
     *                      the `target` in the current map entry being iterated over.
     * 
     * @param target        The {@link MatchTarget} associated with the `data` in the
     *                      current map entry being iterated over.
     * 
     * @param map           A reference to the {@link WrapMatchTransformationMap} being iterated over.
     * 
     * @see                 {@link WrapMatchTransformationMap.forEach The `forEach()` method}
     * @group               Function Types
     */
    export type ForEachCallbackFunction <
        ContentsT extends Contents = Contents,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>
    > = (
        /**
         * The {@link TransformationData transformation data} associated with
         * the `target` in the current map entry being iterated over.
         */
        data: TransformationData<ContentsT, TargetT>,
        /**
         * The {@link MatchTarget} associated with the `data` in the
         * current map entry being iterated over.
         */
        target: TargetT,
        /**
         * A reference to the {@link WrapMatchTransformationMap} being iterated over.
         */
        map: WrapMatchTransformationMap<ContentsT>
    ) => void;

}

/**
 * An interface type containing details about a
 * matching sequence of characters or bytes within
 * the contents of a file passing through the Gulp stream.
 * 
 * The types of details included in the interface is
 * determined by the `TargetT` type parameter.
 * 
 * For an interface containing only the details
 * for basic matches or regular expression matches,
 * see {@link MatchDetails.BasicDetails} and
 * {@link MatchDetails.RegexDetails}, respectively.
 * 
 * @template ContentsT  The {@link Contents} type of the
 *                      {@link MatchDetails.BasicDetails.match matching segment}.
 * 
 * @template TargetT    The type of the {@link MatchTarget} that was used
 *                      to match the {@link MatchDetails.BasicDetails.match matching segment}.
 * 
 * @see                 {@link MatchDetails.BasicDetails}
 * @see                 {@link MatchDetails.RegexDetails}
 * 
 * @group               Content Matching
 */
export type MatchDetails <
    ContentsT extends Contents = Contents,
    TargetT extends MatchTarget = MatchTarget<ContentsT>
> = (
    TargetT extends (MatchTarget.PatternTarget | MatchTarget.PatternTargetList)
        ? MatchDetails.RegexDetails<ContentsT>
        : MatchDetails.BasicDetails<ContentsT>
);
/**
 * @inheritdoc MatchDetails:type
 * @group Content Matching
 */
export namespace MatchDetails {

    /**
     * An interface defining the basic details about a
     * matching sequence of characters or bytes within
     * the contents of a file passing through the Gulp stream,
     * regardless of the type of {@link MatchTarget} used to match it.
     * 
     * For the interface defining the details about a
     * sequence of characters or bytes specifically matching a
     * {@link MatchTarget.PatternTarget regular expression pattern},
     * see {@link RegexDetails}.
     * 
     * @template ContentsT  The {@link Contents} type of the {@link match matching segment}.
     * 
     * @see                 {@link RegexDetails}
     */
    export interface BasicDetails <ContentsT extends Contents = Contents> {

        /**
         * The matching sequence of characters or bytes
         * within the contents of the associated file being transformed.
         */
        match: ContentsT;

        /**
         * The index of the match within the contents or
         * current chunk of the associated file being transformed.
         * 
         * For the index of the match relative to the
         * *entire* contents of the file, see {@link fileIndex}.
         * 
         * > [!IMPORTANT]
         * > When the contents of the file are being represented with a `string`,
         * > this value will be based on the number of 
         * > {@link https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/length code units}
         * > in the `string`. When the contents of the file are being represented
         * > with a {@link Buffer}, this value will be based on the number of *bytes*
         * > in the `Buffer`.
         * 
         * > [!TIP]
         * > This value will be equal to the {@link fileIndex} in all of the following situations:
         * > - The entire contents of the file were processed at once.
         * > - The chunk contains the entire contents of the file.
         * > - The chunk is the first chunk of the file.
         * 
         * @see {@link fileIndex}
         */
        index: number;

        /**
         * The index of the match within the contents of
         * the associated file being transformed.
         * 
         * For the index of the match relative to the
         * contents of the file *or* the current chunk being
         * transformed, see {@link index}.
         * 
         * > [!IMPORTANT]
         * > When the contents of the file are being represented with a `string`,
         * > this value will be based on the number of 
         * > {@link https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/length code units}
         * > in the `string`. When the contents of the file are being represented
         * > with a {@link Buffer}, this value will be based on the number of *bytes*
         * > in the `Buffer`.
         * 
         * > [!TIP]
         * > This value will be equal to the {@link index} in all of the following situations:
         * > - The entire contents of the file were processed at once.
         * > - The chunk contains the entire contents of the file.
         * > - The chunk is the first chunk of the file.
         * 
         * @see {@link index}
         */
        fileIndex: number;

    }

    /**
     * An interface defining the details about a a sequence of characters or bytes matching
     * a {@link MatchTarget.PatternTarget regular expression pattern}
     * within the contents of a file passing through the Gulp stream.
     * 
     * For the interface defining the basic details about a sequence of characters or bytes
     * matching *any* type of {@link MatchTarget}, see {@link BasicDetails}.
     * 
     * @template ContentsT  The {@link Contents} type of the {@link match matching segment}.
     * 
     * @see                 {@link BasicDetails}
     */
    export interface RegexDetails <ContentsT extends Contents = Contents>
        extends BasicDetails<ContentsT>
    {

        /**
         * An array containing any {@link https://developer.mozilla.org/docs/Web/JavaScript/Reference/Regular_expressions/Capturing_group *Capture Groups*}
         * defined in the regular expression pattern.
         * 
         * See {@link namedGroups} for an object containing any
         * {@link https://developer.mozilla.org/docs/Web/JavaScript/Reference/Regular_expressions/Named_capturing_group *Named Captured Groups*}
         * defined in the regular expression pattern.
         * 
         * @see {@link namedGroups}
         */
        groups: (ContentsT | undefined)[];

        /**
         * An object containing any {@link https://developer.mozilla.org/docs/Web/JavaScript/Reference/Regular_expressions/Named_capturing_group *Named Captured Groups*}
         * defined in the regular expression pattern.
         * 
         * See {@link groups} for an array containing any
         * {@link https://developer.mozilla.org/docs/Web/JavaScript/Reference/Regular_expressions/Capturing_group *Capture Groups*}
         * defined in the regular expression pattern.
         */
        namedGroups: Record<string, ContentsT | undefined>;

    }

}


/* Transformation Contents Handlers */

/**
 * A union type comprised of the types that can be
 * returned as the result of a *content handler function*
 * used to perform a transformation.
 * 
 * For any content handler function with this return type,
 * the handler should return a `string` or {@link Buffer} containing
 * the data to use in the associated transformation.
 * 
 * If the handler function returns any of the following values,
 * the associated transformation will **not** be applied to the
 * contents of the current file from the Gulp stream being processed:
 * - An empty `string` or `Buffer`
 * - `null`
 * - An {@link EmptyFunctionResult empty function result} 
 * 
 * This can be useful for conditionally applying transformations and
 * filtering out specific files from being modified. However, you can
 * also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} option
 * to achieve the same effect.
 * 
 * The handler function can also return a {@link Promise} to perform
 * asynchronous work, in which case, the handler function will
 * automatically be `await`ed.
 * 
 * For only the synchronous or asynchronous return types,
 * see {@link ContentHandlerResult.SyncResult} and
 * {@link ContentHandlerResult.AsyncResult}.
 * 
 * @see     {@link ContentHandlerResult.SyncResult}
 * @see     {@link ContentHandlerResult.AsyncResult}
 * 
 * @group   Transformed Content Handlers
 */
export type ContentHandlerResult <ContentsT extends Contents = Contents> = (
    | ContentHandlerResult.SyncResult<ContentsT>
    | ContentHandlerResult.AsyncResult<ContentsT>
);
/**
 * @inheritdoc ContentHandlerResult:type
 * @group Transformed Content Handlers
 */
export namespace ContentHandlerResult {

    /**
     * A union type comprised of the types that can be
     * returned as the result of a _**synchronous** content handler function_
     * used to perform a transformation.
     * 
     * For any content handler function with this return type,
     * the handler should return a `string` or {@link Buffer} containing
     * the data to use in the associated transformation.
     * 
     * If the handler function returns any of the following values,
     * the associated transformation will **not** be applied to the
     * contents of the current file from the Gulp stream being processed:
     * - An empty `string` or `Buffer`
     * - `null`
     * - An {@link EmptyFunctionResult empty function result} 
     * 
     * The asynchronous counterpart of this type whose union with this type forms
     * {@link ContentHandlerResult} is {@link AsyncResult}.
     * 
     * @template ContentsT  The {@link Contents} type used to represent the contents
     *                      of the current file from the Gulp stream being transformed.
     * 
     * @see                 {@link AsyncResult}
     */
    export type SyncResult <ContentsT extends Contents = Contents> = ContentsT | null | EmptyFunctionResult;

    /**
     * A union type comprised of the types that can be
     * returned as the result of an _**asynchronous** content handler function_
     * used to perform a transformation.
     * 
     * For any content handler function with this return type,
     * the handler function should return a {@link Promise} that resolves to
     * a `string` or `Buffer` containing the data to use
     * in the associated transformation. All such handler functions
     * will automatically be `await`ed when called.
     * 
     * If the handler function returns a `Promise` that resolves
     * to any of the following values, the associated transformation
     * will **not** be applied to the contents of the current file
     * from the Gulp stream being processed:
     * - An empty `string` or `Buffer`
     * - `null`
     * - An {@link EmptyFunctionResult empty function result}
     * 
     * The synchronous counterpart of this type whose union with this type forms
     * {@link ContentHandlerResult} is {@link SyncResult}.
     * 
     * @template ContentsT  The {@link Contents} type used to represent the contents
     *                      of the current file from the Gulp stream being transformed.
     * 
     * @see                 {@link AsyncResult}
     */
    export type AsyncResult <ContentsT extends Contents = Contents> = Promise<SyncResult<ContentsT>>;

}

/**
 * A handler function called for *content-matching transformations*,
 * or transformations that involve matching and modifying
 * specific sequences of characters or bytes within the contents
 * of files passing through the Gulp stream.
 * 
 * The handler function is called for every applicable match within the
 * contents of each file that passes through the stream
 * (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} and/or
 * {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} has been specified).
 * 
 * @template ContentsT
 *    The {@link Contents} type of the
 *    {@link MatchDetails.BasicDetails.match matching segment}.
 * 
 * @template TargetT
 *    The type of the {@link MatchTarget} that was used
 *    to match the {@link MatchDetails.BasicDetails.match matching segment}.
 * 
 * @param match
 *    The {@link MatchDetails matching segment} in the
 *    contents of the current `file` from the Gulp Stream
 *    being transformed.
 * 
 *    The type of the {@link MatchDetails.BaseOptions.match matching segment} itself is determined by the
 *    {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
 *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
 *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
 *    options.
 * 
 * @param target
 *    The {@link MatchTarget} that produced the `match`.
 * 
 * @param file
 *    A {@link Vinyl} object representing the
 *    file whose contents the `match` was found in.
 * 
 * @param chunk
 *    {@link ChunkDetails Details} about the current chunk from the current
 *    `file` from the Gulp Stream being transformed, if applicable.
 * 
 *    When the `file` is operating in {@link SrcOptions.buffer *Buffer Mode*},
 *    no value will be provided for this argument. However, when the `file` is
 *    operating in {@link SrcOptions.buffer *Stream Mode*}, this argument will
 *    instead contain a {@link ChunkDetails details object} containing information
 *    about the current chunk being transformed.
 *
 * @returns
 *    The handler function should return a `string` or {@link Buffer} containing
 *    the data to be used when transforming the current `file` from the Gulp stream.
 * 
 *    The type of data that has to be returned by the handler function
 *    is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
 *    and (if set to `'auto'`), the
 *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
 *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
 *    options.
 * 
 *    Returning any of the following values will prevent the associated transformation
 *    from being applied to the contents of the current file from the Gulp stream being processed:
 *    - An empty `string` or `Buffer`
 *    - `null`
 *    - An {@link EmptyFunctionResult empty function result}
 * 
 *    This can be useful for conditionally applying transformations and
 *    filtering out specific files from being modified. However, you can
 *    also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} option
 *    to achieve the same effect.
 * 
 *    The handler function can also return a {@link Promise} to perform
 *    asynchronous work, in which case, the handler function will
 *    automatically be `await`ed.
 * 
 * @see     {@link InsertedContentsHandler}
 * @see     {@link ReplacedContentsHandler}
 * 
 * @group   Transformed Content Handlers
 */
export type ContentMatcherFunction <
    ContentsT extends Contents = Contents,
    TargetT extends MatchTarget = MatchTarget<ContentsT>
> = (
    /**
     * The {@link MatchDetails matching segment} in the
     * contents of the current `file` from the Gulp Stream
     * being transformed.
     * 
     * The type of the {@link MatchDetails.BaseOptions.match matching segment} itself is determined by the
     * {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
     * {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     * and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     * options.
     */
    match: MatchDetails<ContentsT, TargetT>,
    /**
     * The {@link MatchTarget} that produced the `match`.
     */
    target: TargetT,
    /**
     * A {@link Vinyl} object representing the
     * file whose contents the `match` was found in.
     */
    file: Vinyl,
    /**
     * Details about the current chunk from the current
     * `file` from the Gulp Stream being transformed, if applicable.
     * 
     * When the `file` is operating in {@link SrcOptions.buffer *Buffer Mode*},
     * no value will be provided for this argument. However, when the `file` is
     * operating in {@link SrcOptions.buffer *Stream Mode*}, this argument will
     * instead contain a {@link ChunkDetails details object} containing information
     * about the current chunk being transformed.
     */
    chunk?: ChunkDetails
) => ContentHandlerResult<ContentsT>;

/**
 * A handler function called for each applicable file
 * passing through a Gulp stream responsible for returning
 * the data to be injected into one or more files.
 * 
 * The handler function is called for each file that passes through
 * the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
 * has been specified).
 * 
 * @template ContentsT
 *    The {@link Contents} type being used to represent the contents
 *    of the current `file` from the Gulp stream being transformed.
 * 
 * @param file
 *    A {@link Vinyl} object representing the current file
 *    in the Gulp stream being transformed.
 * 
 * @param contents
 *    The contents of the file as a `string` or {@link Buffer}.
 * 
 *    The type of the `contents` is determined by the
 *    {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
 *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
 *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
 *    options.
 * 
 *    The handler function does **not** have to return
 *    `contents` with the injected data.
 * 
 * @returns
 *    The handler function should return a `string` or {@link Buffer} containing
 *    the data to be injected into the corresponding file from the Gulp stream.
 * 
 *    The type of data that has to be returned by the handler function
 *    is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
 *    and (if set to `'auto'`), the
 *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
 *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
 *    options.
 * 
 *    Despite the contents of the file or current chunk being passed
 *    to the handler function as the second argument, you should only
 *    return the data for the transformation, and you do **not** need
 *    to return the contents of the file or chunk from the handler function.
 * 
 *    Returning any of the following values will prevent any data from being injected
 *    into the contents of the current file from the Gulp stream being processed:
 *    - An empty `string` or `Buffer`
 *    - `null`
 *    - An {@link EmptyFunctionResult empty function result}
 * 
 *    This can be useful for conditionally applying transformations and
 *    filtering out specific files from being modified. However, you can
 *    also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} option
 *    to achieve the same effect.
 * 
 *    The handler function can also return a {@link Promise} to perform
 *    asynchronous work, in which case, the handler function will
 *    automatically be `await`ed.
 * 
 * @see     {@link InsertedContentsHandler}
 * @see     {@link ReplacedContentsHandler}
 * @see     {@link TransformHandlerFunction}
 * 
 * @group   Transformed Content Handlers
 */
export type InjectedContentsHandler <ContentsT extends Contents = Contents> = (
    /**
     * A {@link Vinyl} object representing the current file
     * in the Gulp stream being transformed.
     */
    file: Vinyl,
    /**
     * The contents of the file as a `string` or {@link Buffer}.
     * 
     * The type of the `contents` is determined by the
     * {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
     * {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     * and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     * options.
     * 
     * The handler function does **not** have to return
     * `contents` with the injected data.
     */
    contents: ContentsT
) => ContentHandlerResult<ContentsT>;

/**
 * A handler function called for each applicable file
 * passing through a Gulp stream responsible for returning
 * the data to be inserted into one or more files.
 * 
 * The handler function is called for every applicable match within the
 * contents of each file that passes through the stream
 * (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} and/or
 * {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} has been specified).
 * 
 * @template ContentsT
 *    The {@link Contents} type used to represent the contents
 *    of the current `file` in the Gulp stream being transformed.
 * 
 * @template TargetT
 *    The type of the {@link MatchTarget} that was used
 *    to match the {@link MatchDetails.BasicDetails.match matching segment}.
 *
 * @param match
 *    The {@link MatchDetails matching segment} in the
 *    contents of the current `file` from the Gulp Stream
 *    being transformed.
 * 
 *    The type of the {@link MatchDetails.BaseOptions.match matching segment} itself is determined by the
 *    {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
 *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
 *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
 *    options.
 * 
 * @param target
 *    The {@link MatchTarget} that produced the `match`.
 * 
 * @param file
 *    A {@link Vinyl} object representing the
 *    file whose contents the `match` was found in.
 * 
 * @param chunk
 *    {@link ChunkDetails Details} about the current chunk from the current
 *    `file` from the Gulp Stream being transformed, if applicable.
 * 
 *    When the `file` is operating in {@link SrcOptions.buffer *Buffer Mode*},
 *    no value will be provided for this argument. However, when the `file` is
 *    operating in {@link SrcOptions.buffer *Stream Mode*}, this argument will
 *    instead contain a {@link ChunkDetails details object} containing information
 *    about the current chunk being transformed.
 * 
 * @returns
 *    The handler function should return a `string` or {@link Buffer} containing
 *    the data to be inserted into the current `file` from the Gulp stream.
 * 
 *    The type of data that has to be returned by the handler function
 *    is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
 *    and (if set to `'auto'`), the
 *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
 *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
 *    options.
 * 
 *    Returning any of the following values will prevent any data from being inserted
 *    into the contents of the current file from the Gulp stream being processed:
 *    - An empty `string` or `Buffer`
 *    - `null`
 *    - An {@link EmptyFunctionResult empty function result}
 * 
 *    This can be useful for conditionally applying transformations and
 *    filtering out specific files and/or matches from being modified.
 *    However, you can also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
 *    and {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} options
 *    to achieve the same effect.
 * 
 *    The handler function can also return a {@link Promise} to perform
 *    asynchronous work, in which case, the handler function will
 *    automatically be `await`ed.
 * 
 * @see     {@link InjectedContentsHandler}
 * @see     {@link ReplacedContentsHandler}
 * @see     {@link TransformHandlerFunction}
 * 
 * @group   Transformed Content Handlers
 */
export type InsertedContentsHandler <
    ContentsT extends Contents = Contents,
    TargetT extends MatchTarget = MatchTarget<ContentsT>
> = ContentMatcherFunction<ContentsT, TargetT>;

/**
 * A handler function called for each applicable file
 * passing through a Gulp stream responsible for returning
 * the data one or more matching segments are to be replaced with.
 * 
 * The handler function is called for every applicable match within the
 * contents of each file that passes through the stream
 * (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} and/or
 * {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} has been specified).
 * 
 * @template ContentsT
 *    The {@link Contents} type used to represent the contents
 *    of the current `file` in the Gulp stream being transformed.
 * 
 * @template TargetT
 *    The type of the {@link MatchTarget} that was used
 *    to match the {@link MatchDetails matching segment}.
 *
 * @param match
 *    The {@link MatchDetails matching segment} in the
 *    contents of the current `file` from the Gulp Stream
 *    being transformed.
 * 
 *    The type of the {@link MatchDetails.BaseOptions.match matching segment} itself is determined by the
 *    {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
 *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
 *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
 *    options.
 * 
 * @param target
 *    The {@link MatchTarget} that produced the `match`.
 * 
 * @param file
 *    A {@link Vinyl} object representing the
 *    file whose contents the `match` was found in.
 * 
 * @param chunk
 *    {@link ChunkDetails Details} about the current chunk from the current
 *    `file` from the Gulp Stream being transformed, if applicable.
 * 
 *    When the `file` is operating in {@link SrcOptions.buffer *Buffer Mode*},
 *    no value will be provided for this argument. However, when the `file` is
 *    operating in {@link SrcOptions.buffer *Stream Mode*}, this argument will
 *    instead contain a {@link ChunkDetails details object} containing information
 *    about the current chunk being transformed.
 * 
 * @returns
 *    The handler function should return a `string` or {@link Buffer} containing
 *    the data one or more matching segments from the current `file` from the Gulp stream
 *    are to be replaced with.
 * 
 *    The type of data that has to be returned by the handler function
 *    is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
 *    and (if set to `'auto'`), the
 *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
 *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
 *    options.
 * 
 *    Returning any of the following values will prevent any data from being replaced
 *    in the contents of the current file from the Gulp stream being processed:
 *    - An empty `string` or `Buffer`
 *    - `null`
 *    - An {@link EmptyFunctionResult empty function result}
 * 
 *    This can be useful for conditionally applying transformations and
 *    filtering out specific files and/or matches from being modified.
 *    However, you can also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
 *    and {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} options
 *    to achieve the same effect.
 * 
 *    The handler function can also return a {@link Promise} to perform
 *    asynchronous work, in which case, the handler function will
 *    automatically be `await`ed.
 * 
 * @see     {@link InjectedContentsHandler}
 * @see     {@link InsertedContentsHandler}
 * @see     {@link TransformHandlerFunction}
 * 
 * @group   Transformed Content Handlers
 */
export type ReplacedContentsHandler <
    ContentsT extends Contents = Contents,
    TargetT extends MatchTarget = MatchTarget<ContentsT>
> = ContentMatcherFunction<ContentsT, TargetT>;

/**
 * A handler function called for each applicable file
 * passing through a Gulp stream responsible for returning
 * the transformed file contents or chunk.
 * 
 * The handler function is called for each file that passes through
 * the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
 * has been specified).
 * 
 * @template ContentsT
 *    The {@link Contents} type being used to represent the contents
 *    of the current `file` from the Gulp stream being transformed.
 * 
 * @param contents
 *    The contents of the file as a `string` or {@link Buffer}.
 * 
 *    The type of the `contents` is determined by the
 *    {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
 *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
 *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
 *    options.
 * 
 * @param file
 *    A {@link Vinyl} object representing the current file
 *    in the Gulp stream being transformed.
 * 
 * @param chunk
 *    {@link ChunkDetails Details} about the current chunk from the current
 *    `file` from the Gulp Stream being transformed, if applicable.
 * 
 *    When the `file` is operating in {@link SrcOptions.buffer *Buffer Mode*},
 *    this argument will simply be `undefined`. However, when the `file` is
 *    operating in {@link SrcOptions.buffer *Stream Mode*}, this argument will
 *    instead contain a {@link ChunkDetails details object} containing information
 *    about the current chunk being transformed.
 * 
 * @returns
 *    The handler function should return a `string` or {@link Buffer} containing
 *    the data to be injected into the corresponding file from the Gulp stream.
 * 
 *    The type of data that has to be returned by the handler function
 *    is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
 *    and (if set to `'auto'`), the
 *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
 *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
 *    options.
 * 
 *    Returning a falsy value (such as `false`, an empty `string` or `Buffer`,
 *    or not returning anything at all) will prevent the contents of the current file
 *    or chunk from being transformed. This can be useful for conditionally applying
 *    transformations and filtering out specific files from being modified. However,
 *    you can also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} option
 *    to achieve the same effect.
 * 
 *    The handler function can also return a {@link Promise} to perform
 *    asynchronous work, in which case, the handler function will
 *    automatically be `await`ed.
 * 
 * @see     {@link InjectedContentsHandler}
 * @see     {@link InsertedContentsHandler}
 * @see     {@link ReplacedContentsHandler}
 * 
 * @group   Transformed Content Handlers
 */
export type TransformHandlerFunction <ContentsT extends Contents = Contents> = (
    /**
     * The contents of the file as a `string` or {@link Buffer}.
     * 
     * The type of the `contents` is determined by the
     * {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
     * {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     * and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     * options.
     */
    contents: ContentsT,
    /**
     * A {@link Vinyl} object representing the current file
     * in the Gulp stream being transformed.
     */
    file: Vinyl,
    /**
     * {@link ChunkDetails Details} about the current chunk from the current
     * `file` from the Gulp Stream being transformed, if applicable.
     * 
     * When the `file` is operating in {@link SrcOptions.buffer *Buffer Mode*},
     * this argument will simply be `undefined`. However, when the `file` is
     * operating in {@link SrcOptions.buffer *Stream Mode*}, this argument will
     * instead contain a {@link ChunkDetails details object} containing information
     * about the current chunk being transformed.
     */
    chunk?: ChunkDetails
) => ContentHandlerResult<ContentsT>;


/* Transformation Contents Types */

/**
 * The data being injected into one or more files passing through
 * a Gulp stream or a {@link InjectedContentsHandler handler function}
 * responsible for returning the data to be injected into the files.
 * 
 * @template ContentsT  The {@link Contents} type being used to represent the contents
 *                      of the current file from the Gulp stream being transformed.
 * 
 * @see                 {@link InsertedContents}
 * @see                 {@link ReplacedContents}
 * 
 * @group               File Content Transformations
 */
export type InjectedContents <ContentsT extends Contents = Contents> = ContentsT | InjectedContentsHandler<ContentsT>;

/**
 * The data being inserted into one or more files passing through
 * a Gulp stream or a {@link InsertedContentsHandler handler function}
 * responsible for returning the data to be inserted around each of the matches.
 * 
 * @template ContentsT  The {@link Contents} type being used to represent the contents
 *                      of the current file from the Gulp stream being transformed.
 * 
 * @template TargetT    The type of the {@link MatchTarget} being used to match sequences
 *                      of characters or bytes within the contents of files.
 * 
 * @see                 {@link InjectedContents}
 * @see                 {@link ReplacedContents}
 * 
 * @group               File Content Transformations
 */
export type InsertedContents <
    ContentsT extends Contents = Contents,
    TargetT extends MatchTarget = MatchTarget<ContentsT>
> = ContentsT | InsertedContentsHandler<ContentsT, TargetT>;

/**
 * The data matching segments within one or more files passing through
 * a Gulp stream should be replaced with or a {@link ReplacedContentsHandler handler function}
 * responsible for returning the replacement data for each of the matches
 * 
 * @template ContentsT  The {@link Contents} type being used to represent the contents
 *                      of the current file from the Gulp stream being transformed.
 * 
 * @template TargetT    The type of the {@link MatchTarget} being used to match sequences
 *                      of characters or bytes within the contents of files.
 * 
 * @see                 {@link InjectedContents}
 * @see                 {@link InsertedContents}
 * 
 * @group               File Content Transformations
 */
export type ReplacedContents <
    ContentsT extends Contents = Contents,
    TargetT extends MatchTarget = MatchTarget<ContentsT>
> = ContentsT | ReplacedContentsHandler<ContentsT, TargetT>;


/* Transformation Options */
// Base Option Interfaces

/**
 * The base transformation options that can be applied to
 * all types of file transformations.
 * 
 * @template ThisT  `this` type, which is primarily used to provide accurate typings for the
 *                  {@link BaseOptions.BasicOptions.optionOverrides `optionOverrides`} option.
 * 
 * @see             {@link SearchOptions}
 * @see             {@link StreamingOptions}
 * @see             {@link BaseOptions.BufferContentOptions}
 * @see             {@link BaseOptions.StringContentOptions}
 * @see             {@link BaseOptions.AutomaticContentTypeOptions}
 * @see             {@link BaseOptions.AllOptions}
 * 
 * @group           Base Options
 */
export type BaseOptions <ThisT extends AllTransformationOptions = any> = (
    | BaseOptions.BufferContentOptions<ThisT>
    | BaseOptions.StringContentOptions<ThisT>
    | BaseOptions.AutomaticContentTypeOptions<ThisT>
);
/**
 * @inheritdoc BaseOptions:type
 * @group Base Options
 * 
 * @groupDescription Transformation Options
 * Interfaces containing the transformation options making up the
 * {@link BaseOptions} interface, distinguished by the value of the
 * {@link BaseOptions.BasicOptions.contentType `contentType`} option.
 * 
 * @groupDescription Function Types
 * Function types corresponding to the callback functions passed
 * to various options from the {@link BaseOptions} interface.
 * 
 * @groupDescription File Extension Content Type Mapping
 * Members associated with mapping specific file extensions to
 * `string` or {@link Buffer}-based file transformations.
 */
export namespace BaseOptions {

    /* Transformation Option Interfaces */

    /**
     * Basic options that can be applied to all types of File Transformations
     * regardless of their {@link contentType `contentType`}.
     * 
     * @see     {@link BufferContentOptions}
     * @see     {@link StringContentOptions}
     * @see     {@link AutomaticContentTypeOptions}
     * 
     * @group   Transformation Options
     */
    export interface BasicOptions <OptionsT extends AllTransformationOptions = any>
        extends FileFilterFunction.MethodInterface,
                OptionOverridesHandler.MethodInterface<OptionsT>
    {

        /**
         * Indicates whether to use a `string` or {@link Buffer}
         * to represent the contents of the files passing through
         * the Gulp stream:
         * 
         * - `'string'`: Uses a `string` to represent the contents of each
         *   file passing through the Gulp stream.
         * 
         *   The character encoding used to convert between `string` and {@link Buffer}
         *   representations of the file contents is specified using the
         *   {@link StringContentOptions.encoding `encoding`} option.
         * 
         * - `'buffer'`: Uses a {@link Buffer} to represent the contents of each
         *   file passing through the Gulp stream.
         * 
         *   Note that when working when binary data (e.g., data that has no meaning when converted to a `string`),
         *   the {@link SrcOptions.encoding `encoding`} option must typically be set to `false` when calling
         *   {@link gulp.src `gulp.src()`} at the beginning of the Gulp stream to ensure that the
         *   file contents are received and transformed in the proper format.
         * 
         * - `'auto'`: Automatically determines whether to use a `string` or {@link Buffer} for each
         *   individual file.
         * 
         *   By default, the {@link Vinyl.extname file extension} of the file is used to determine
         *   which {@link Contents Content Type} to use to represent its contents. If the file extension has
         *   a mapping in the {@link DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP Default File Extension Content Type Map},
         *   or if the file has no file extension, the Content Type defined in the map will be used for the file.
         * 
         *   {@link FileExtensionContentTypeMap Custom File Extension Content Type Mappings} can be provided
         *   using the {@link AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`} option,
         *   which will then be merged with the {@link DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP Default File Extension Content Type Map}.
         * 
         *   A {@link ContentTypeHandler File Extension Content Type Handler Function} can also be specified
         *   using the {@link AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`} option,
         *   which can be used to individually determine the Content Type to used for each file passing through
         *   the Gulp stream.
         * 
         *   If a file has a file extension that is not matched by any of the Custom or Default File Extension
         *   Content Type Mappings and if no File Extension Content Type Handler Function is specified or the handler
         *   function does not specify a Content Type to use for the file, the contents of the file will be
         *   represented using a `Buffer`.
         * 
         * @default 'string'
         * 
         * @see     {@link StringContentOptions.encoding `encoding`}
         * @group   Content Type Management
         */
        contentType?: ContentType.OptionValue;

        /**
         * Indicates the level of error reporting that should occur
         * when performing file transformations:
         * 
         * - `'lax'`: Only fatal exceptions will be thrown.
         *   All non-fatal errors will be suppressed.
         * 
         * - `'moderate'`: Non-fatal errors will be printed to {@link process.stderr stderr}
         *   as a *warning*. Fatal exceptions will still be thrown as expected.
         * 
         * - `'strict'`: All exceptions and errors will be thrown.
         * 
         * It is generally recommended to use `'moderate'` or `'strict'`
         * to catch subtle bugs that prevent transformations from
         * working the way you expect it to. However, you may need to 
         * occassionally use `'lax'` in certain situations, particularly
         * when passing the same options object to different types of transformations
         * in order to prevent unnecessary warnings or errors.
         * 
         * 
         * ## Option Validations
         * In addition to specifying the level of error reporting, this value
         * also specifies how the options passed to transformation functions
         * should be {@link validateOptions validated} before performing
         * the corresponding transformation:
         * 
         * - `'lax'`: Only perform required validations and completely
         *   skip all optional checks.
         * 
         * - `'moderate'`: Performs both required and optional validation
         *   checks but only reports failing optional checks as *warnings*
         *   that do not prevent the transformation from being performed.
         * 
         * - `'strict'`: Performs both required and optional validation
         *   checks, throwing an error and preventing the transformation
         *   from being performed if any of them fail.
         * 
         * There are two main types of validation checks
         * that are performed on transformation options:
         * 
         * - *Required* validations are checks that must always be run
         *   on the transformation options to ensure that the transformation
         *   behaves properly. These primarily include basic type checks.
         * 
         * - *Optional* validations are checks that are not necessary to
         *   ensure that the transformation behaves properly but can be
         *   useful for catching subtle bugs and ensuring the transformation
         *   works as you expect it to. These include making sure the specified
         *   options are supported by the designated transformation and
         *   checking for incompatible option values.
         * 
         * @default 'lax'
         * @group Error Handling
         */
        errorReportingLevel?: ErrorReportingLevel;

    }

    /**
     * Basic options that can be applied to all types of File Transformations
     * specifically when the {@link BasicOptions.contentType `contentType`} option
     * is set to `'string'` or `'auto'`.
     * 
     * @template ContentTypeT   The type of the {@link contentType `contentType`} property.
     * 
     * @see                     {@link BasicOptions}
     * @see                     {@link BufferContentOptions}
     * @see                     {@link AutomaticContentTypeOptions}
     * 
     * @group                   Transformation Options
     */
    export interface StringContentOptions <OptionsT extends AllTransformationOptions = any>
        extends BasicOptions<OptionsT>
    {

        contentType?: ContentType.OptionValue.StringOption;

        /**
         * The character encoding to use for files passing through the stream.
         * 
         * This encoding is **only** used when reading from and writing to files,
         * and it has *no effect* on the `string` values passed to or
         * retrieved from transformation functions. In other words, the `string`
         * values received from and passed to transformation functions will **always**
         * be in the default encoding type (e.g., `'utf-8'`) and will automatically
         * be converted to and from the desired encoding when necessary.
         * 
         * > [!NOTE]
         * > This option is only applicable when the contents of the file being processed are being represented
         * > using a `string`. That is, anytime the {@link contentType `contentType`} option
         * > is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
         * > contents are determined to be represented using a `string`.
         * 
         * @example
         * Consider setting the `encoding` option to `'base64'`:
         * ```ts
         * { encoding: 'base64' }
         * ```
         * 
         * The file is expected to be encoded using Base64:
         * ```txt
         * SGVsbG8sIFdvcmxkIQpGb28KQmFyQmF6
         * ```
         * 
         * When reading from files passing through the stream, the contents of the files
         * will be decoded using the `'base64'` character encoding and converted into `'utf-8'`:
         * ```txt
         * Hello, World!
         * Foo
         * Bar
         * Baz
         * ```
         * 
         * When receiving file contents (e.g., through a transformation handler function),
         * as well as when passing data to transformation functions,
         * the `string` values will be in `utf-8`:
         * ```ts
         * replace(
         *     // The target(s) should be utf-8 strings
         *     // (or a regular expression)
         *     ["Bar", "Baz"],
         *     (match) => {
         *         
         *         // The file/matched contents will be a utf-8 string as well 
         *         if (match.match.endsWith("r")) {
         *             // As should the `string` values being returned
         *             return "Foo Bar";
         *         }
         * 
         *         // As should the `string` values being returned
         *         return "Bar Baz";
         * 
         *     },
         *     { encoding: 'base64', limit: false }
         * )
         * ```
         * 
         * When finally writing the transformed file contents to the file, the data will
         * then be encoded once again using the `'base64'` character encoding and written
         * to the file:
         * ```txt
         * SGVsbG8sIFdvcmxkIQpGb28KRm9vIEJhckJhciBCYXo=
         * ```
         * 
         * @default 'utf-8'
         * @group Content Type Management
         */
        encoding?: BufferEncoding;

        /**
         * Indicates if the line endings of each file should
         * be matched by all transformed data.
         * 
         * When `true`, all Carriage Return (`\r`) and Line Feed (`\n`)
         * characters are replaced to match those of the file:
         * - If the file uses CRLF Line Endings (`\r\n`), all Line Feed
         *   characters in the transformed data that don't immediately
         *   follow a Carriage Return character will have a Carriage Return
         *   injected immediately before the Line Feed character before
         *   being applied to the file contents.
         * - If the file uses LF Line Endings (`\n`), all CRLF Sequences
         *   (`\r\n`) in the transformed data will be replaced with just the
         *   Line Feed character before being applied to the file contents.
         * 
         * > [!NOTE]
         * > This option is only applicable when the contents of the file being processed are being represented
         * > using a `string`. That is, anytime the {@link contentType `contentType`} option
         * > is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
         * > contents are determined to be represented using a `string`.
         * 
         * @default false
         * @group Content Type Management
         */
        matchFileLineEndings?: boolean;

    }

    /**
     * Basic options that can be applied to all types of File Transformations
     * specifically when the {@link BasicOptions.contentType `contentType`} option
     * is set to `'buffer'` or `'auto'`.
     * 
     * @template ContentTypeT   The type of the {@link contentType `contentType`} property.
     * 
     * @see                     {@link BasicOptions}
     * @see                     {@link StringContentOptions}
     * @see                     {@link AutomaticContentTypeOptions}
     * 
     * @group                   Transformation Options
     */
    export interface BufferContentOptions <OptionsT extends AllTransformationOptions = any>
        extends BasicOptions<OptionsT>
    {

        contentType: ContentType.OptionValue.BufferOption;

    }

    /**
     * Basic options that can be applied to all types of File Transformations
     * specifically when the {@link BasicOptions.contentType `contentType`} option
     * is set to `'auto'`.
     * 
     * @template ContentTypeT   The type of the {@link contentType `contentType`} property.
     * 
     * @see                     {@link BasicOptions}
     * @see                     {@link BufferContentOptions}
     * @see                     {@link StringContentOptions}
     * 
     * @group                   Transformation Options
     */
    export interface AutomaticContentTypeOptions <OptionsT extends AllTransformationOptions = any>
        extends BasicOptions<OptionsT>,
                ContentTypeHandler.MethodInterface
    {

        contentType: 'auto';

        /**
         * A mapping of {@link FileExtension file extensions} to the corresponding
         * {@link ContentType} indicating whether to use a `string` or {@link Buffer}
         * to represent the contents of files with the given file extension.
         * 
         * Files without a file extension are represented using an {@link NoFileExtension empty string}.
         * 
         * > [!NOTE]
         * > This option is only applicable when the {@link contentType `contentType`} option
         * > is set to `'auto'`.
         * 
         * > [!TIP] 
         * > If you need more flexibility over how to represent the contents of different
         * > types of files passing through the Gulp Stream,
         * > use the {@link contentTypeHandler `contentTypeHandler`} option.
         * 
         * @see     {@link contentTypeHandler `contentTypeHandler`}
         * @group   Content Type Management
         */
        fileExtensionContentTypes?: FileExtensionContentTypeMap;

    }

    /**
     * An interface containing all of the possible
     * {@link BaseOptions}, regardless of the specified
     * {@link BasicOptions.contentType `contentType`}.
     * 
     * This interface is effectively an intersection of
     * the {@link BasicOptions}, {@link StringContentOptions},
     * {@link BufferContentOptions}, and
     * {@link AutomaticContentTypeOptions} interfaces.
     * 
     * @see {@link BasicOptions}
     * @see {@link BufferContentOptions}
     * @see {@link StringContentOptions}
     * @see {@link AutomaticContentTypeOptions}
     * @see {@link AllTransformationOptions}
     * 
     * @group Transformation Options
     */
    export interface AllOptions
        extends BasicOptions<AllTransformationOptions>,
                Omit<BufferContentOptions, keyof BasicOptions>,
                Omit<StringContentOptions, keyof BasicOptions>,
                Omit<AutomaticContentTypeOptions, keyof BasicOptions>
    {};
    /**
     * @inheritdoc AllOptions:interface
     * @group Transformation Options
     */
    export namespace AllOptions {

        /**
         * An array containing the names of all of the possible
         * {@link BaseOptions}, regardless of the specified
         * {@link BasicOptions.contentType `contentType`}.
         * In other words, an array containing the keys
         * of the {@link AllOptions} interface.
         */
        export const OPTION_NAMES = [
            'contentType', 'contentTypeHandler', 'encoding',
            'errorReportingLevel', 'fileExtensionContentTypes', 
            'fileFilter', 'matchFileLineEndings', 'optionOverrides'
        ] as const satisfies readonly (keyof AllOptions)[];

    }


    /* Function Types */

    /**
     * A function responsible for filtering out files passing
     * through a Gulp stream and conditionally apply transformations.
     * 
     * Functions of this type are primarily intended to be passed to the
     * {@link BasicOptions.fileFilter `fileFilter`} option.
     * 
     * > [!IMPORTANT]
     * > Filtering out a file will cause it to be passed
     * > along through the stream *unmodified*, and it does **not**
     * > completely discard the file or cause it to be missing from the output.
     * 
     * @param file
     *    A {@link Vinyl} object representing the current file
     *    in the Gulp stream being processed.
     * 
     * @returns
     *    The filter function should return `true` to indicate
     *    that `file` should be transformed or return `false`
     *    to indicate that it should not.
     * 
     *    Returning `undefined` or nothing at all has the same
     *    effect as returning `true`.
     * 
     *    The filter function may also return a {@link Promise} to perform
     *    asynchronous work, in which case, the filter function will
     *    automatically be `await`ed.
     * 
     * @see     {@link ContentTypeHandler}
     * @see     {@link OptionOverridesHandler}
     * @see     {@link BasicOptions.fileFilter The `fileFilter` option}
     * 
     * @group   Function Types
     */
    export type FileFilterFunction = (
        /**
         * A {@link Vinyl} object representing the current file
         * in the Gulp stream being processed.
         */
        file: Vinyl
    ) => FilterResult;
    /**
     * @inheritdoc FileFilterFunction:type
     * @group Function Types
     */
    export namespace FileFilterFunction {

        /**
         * An interface containing an optional {@link FileFilterFunction}.
         * 
         * > [!TIP]
         * > Interfaces of this type are used to ensure that TypeScript
         * > displays the proper signature for the {@link fileFilter `fileFilter`} option
         */
        export interface MethodInterface {

            /**
             * A {@link FileFilterFunction function} that will be used to filter out
             * files passing through the Gulp stream and conditionally apply transformations.
             * 
             * > [!IMPORTANT]
             * > Filtering out a file will cause it to be passed
             * > along through the stream *unmodified*, and it does **not**
             * > completely discard the file or cause it to be missing from the output.
             * 
             * @param file
             *    A {@link Vinyl} object representing the current file
             *    in the Gulp stream being processed.
             * 
             * @returns
             *    The filter function should return `true` to indicate
             *    that `file` should be transformed or return `false`
             *    to indicate that it should not.
             * 
             *    Returning `undefined` or nothing at all has the same
             *    effect as returning `true`.
             * 
             *    The filter function may also return a {@link Promise} to perform
             *    asynchronous work, in which case, the filter function will
             *    automatically be `await`ed.
             * 
             * @see     {@link FileFilterFunction}
             * @group   Transformation Filtering
             */
            fileFilter? (
                file: Vinyl
            ): FilterResult;

        }

    }

    /**
     * A handler function responsible for determining whether to use
     * a `string` or {@link Buffer} to represent the contents
     * of each file from a Gulp stream being transformed.
     * 
     * Functions of this type are primarily intended to be passed to the
     * {@link AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`} option.
     * 
     * > [!TIP]
     * > If you only need to map {@link Vinyl.extname File Extensions}
     * > to specific {@link ContentType Content Types},
     * > see {@link FileExtensionContentTypeMap}s instead.
     * 
     * @param file
     *    A {@link Vinyl} object representing the current file
     *    in the Gulp stream being processed.
     * 
     * @returns
     *    The handler function should return `'string'` to indicate
     *    that a `string` is to be used to represent the contents
     *    of `file` or `'buffer'` to indicate that a {@link Buffer}
     *    should be used.
     * 
     *    Returning `undefined` or nothing at all indicates that the
     *    default {@link Contents} should be used, which is determined
     *    by the file extension of the `file`.
     * 
     *    The handler function may also return a {@link Promise} to perform
     *    asynchronous work, in which case, the handler function will
     *    automatically be `await`ed.
     * 
     * @see     {@link AutomaticContentTypeOptions.contentTypeHandler The `contentTypeHandler` option}
     * @group   Function Types
     */
    export type ContentTypeHandler = (
        /**
         * A {@link Vinyl} object representing the current file
         * in the Gulp stream being processed.
         */
        file: Vinyl
    ) => ContentTypeHandler.Result;
    /**
     * @inheritdoc ContentTypeHandler:type
     * @group Function Types
     * 
     * @groupDescription Return Types
     * Union types containing the values permitted
     * to be returned by a {@link ContentTypeHandler} function.
     */
    export namespace ContentTypeHandler {

        /**
         * An interface containing an optional {@link ContentTypeHandler}.
         * 
         * > [!TIP]
         * > Interfaces of this type are used to ensure that TypeScript
         * > displays the proper signature for the {@link contentTypeHandler `contentTypeHandler`} option
         */
        export interface MethodInterface {

            /**
             * A {@link ContentTypeHandler function} that will be used to determine whether
             * to use a `string` or {@link Buffer} to represent the contents of each file
             * from a Gulp stream being transformed.
             * 
             * > [!NOTE]
             * > This option is only applicable when the {@link contentType `contentType`} option
             * > is set to `'auto'`.
             * 
             * > [!TIP]
             * > If you only need to map {@link Vinyl.extname File Extensions}
             * > to specific {@link ContentType Content Types}, use the 
             * > {@link AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`} option.
             * 
             * @param file
             *    A {@link Vinyl} object representing the current file
             *    in the Gulp stream being processed.
             * 
             * @returns
             *    The handler function should return `'string'` to indicate that a
             *    `string` is to be used to represent the contents of `file` or
             *    `'buffer'` to indicate that a {@link Buffer} should be used.
             * 
             *    Returning `undefined` or nothing at all indicates that the
             *    default {@link Contents} should be used, which is determined
             *    by the file extension of the `file`.
             * 
             *    If you only need to map {@link Vinyl.extname File Extensions}
             *    to specific {@link ContentType Content Types},
             *    see {@link fileExtensionContentTypes `fileExtensionContentTypes`}.
             * 
             *    The handler function may also return a {@link Promise} to perform
             *    asynchronous work, in which case, the handler function will
             *    automatically be `await`ed.
             * 
             * @see     {@link ContentTypeHandler}
             * @see     {@link AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
             * 
             * @group   Content Type Management
             */
            contentTypeHandler? (
                file: Vinyl
            ): Result;

        }


        /* Return Types */

        /**
         * A union type comprised of the types that can be
         * returned as the result of a _**synchronous** content type handler function_.
         * 
         * The handler function should return `'string'` to indicate
         * that a `string` is to be used to represent the contents
         * of `file` or `'buffer'` to indicate that a {@link Buffer}
         * should be used.
         * 
         * Returning `undefined` or nothing at all indicates that the
         * default {@link Contents} type should be used, which is determined
         * by the file extension of the `file`.
         * 
         * {@link AsyncResult} is the asynchronous counterpart of this type
         * whose union with this type forms {@link Result}.
         * 
         * @see {@link AsyncResult}
         * @see {@link Result}
         * 
         * @group Return Types
         */
        export type SyncResult = ContentType | EmptyFunctionResult;

        /**
         * A union type comprised of the types that can be
         * returned as the result of an _**asynchronous** content type handler function_.
         * 
         * The handler function should return a {@link Promise} that resolves to
         * a `'string'` to indicate that a `string` is to be used to represent
         * the contents of `file` or `'buffer'` to indicate that a {@link Buffer}
         * should be used.
         * 
         * Returning a promise that resolves to `undefined` or nothing at all
         * indicates that the default {@link Contents} type should be used, which is determined
         * by the file extension of the `file`.
         * 
         * {@link SyncResult} is the synchronous counterpart of this type
         * whose union with this type forms {@link Result}.
         * 
         * @see {@link SyncResult}
         * @see {@link Result}
         * 
         * @group Return Types
         */
        export type AsyncResult = Promise<SyncResult>;

        /**
         * A union type comprised of the types that can be
         * returned as the result of an _content type handler function_.
         * 
         * The handler function should return `'string'` to indicate
         * that a `string` is to be used to represent the contents
         * of `file` or `'buffer'` to indicate that a {@link Buffer}
         * should be used.
         * 
         * Returning `undefined` or nothing at all indicates that the
         * default {@link Contents} should be used, which is determined
         * by the file extension of the `file`.
         * 
         * The handler function may also return a {@link Promise} to perform
         * asynchronous work, in which case, the handler function will
         * automatically be `await`ed.
         * 
         * The synchronous and asynchronous-specific subsets of this type
         * are {@link SyncResult} and {@link AsyncResult}, respectively.
         * 
         * @see {@link SyncResult}
         * @see {@link AsyncResult}
         * 
         * @group Return Types
         */
        export type Result = SyncResult | AsyncResult;
    }

    /**
     * A handler function responsible for overriding one
     * or more {@link OverridableOptions transformation options}
     * for specific files from the Gulp stream being transformed.
     * 
     * Functions of this type are primarily intended to be passed to the
     * {@link BasicOptions.optionOverrides `optionOverrides`} option.
     * 
     * > [!IMPORTANT]
     * > While {@link OverridableOptions most transformation options are supported},
     * > the following options are *not* supported and cannot be overridden:
     * > - {@link BaseOptions.BasicOptions.contentType `contentType`}
     * > - {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     * > - {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     * > - {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     * > - {@link BaseOptions.BasicOptions.optionOverrides `optionOverrides`}
     * 
     * @template OptionsT
     *    The {@link AllTransformationOptions transformation options} available to
     *    the transformation being performed.
     * 
     *    The eligible transformation options that can be overridden
     *    will be derived from this type.
     * 
     * @param file
     *    A {@link Vinyl} object representing the current file
     *    in the Gulp stream being transformed.
     * 
     * @returns
     *    The handler function should return an object containing
     *    the {@link OverridableOptions transformation options} to
     *    use for the current `file` being transformed only.
     * 
     *    Any options not specified in the returned object will use the
     *    values passed to the transformation function or fall
     *    back to the default values.
     * 
     *    Returning `null`, `undefined`, or nothing at all indicates that the
     *    transformation options passed to the transformation function
     *    should be used for the current `file` being transformed.
     * 
     *    The handler function may also return a {@link Promise} to perform
     *    asynchronous work, in which case, the handler function will
     *    automatically be `await`ed.
     * 
     * @see {@link BasicOptions.optionOverrides The `optionOverrides` option}
     * @group Function Types
     */
    export type OptionOverridesHandler <OptionsT extends AllTransformationOptions = AllTransformationOptions> = (
        /**
         * A {@link Vinyl} object representing the current file
         * in the Gulp stream being transformed.
         */
        file: Vinyl
    ) => OptionOverridesHandler.Result<OptionsT>;
    /**
     * @inheritdoc OptionOverridesHandler:type
     * @group Function Types
     * 
     * @groupDescription Return Types
     * Union types containing the values permitted
     * to be returned by an {@link OptionOverridesHandler} function.
     */
    export namespace OptionOverridesHandler {

        /**
         * An interface containing an optional {@link OptionOverridesHandler}.
         * 
         * > [!TIP]
         * > Interfaces of this type are used to ensure that TypeScript
         * > displays the proper signature for the {@link optionOverrides `optionOverrides`} option.
         * 
         * @template OptionsT
         *    The {@link AllTransformationOptions transformation options} available to
         *    the transformation being performed.
         * 
         *    The eligible transformation options that can be overridden
         *    will be derived from this type.
         */
        export interface MethodInterface <OptionsT extends AllTransformationOptions = AllTransformationOptions> {

            /**
             * A handler function responsible for overriding one
             * or more {@link OverridableOptions transformation options}
             * for specific files from the Gulp stream being transformed.
             * 
             * > [!IMPORTANT]
             * > While {@link OverridableOptions most transformation options are supported},
             * > the following options are *not* supported and cannot be overridden:
             * > - {@link BasicOptions.contentType `contentType`}
             * > - {@link BasicOptions.fileFilter `fileFilter`}
             * > - {@link AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
             * > - {@link AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
             * > - `optionOverrides`
             * 
             * @param file
             *    A {@link Vinyl} object representing the current file
             *    in the Gulp stream being transformed.
             * 
             * @returns
             *    The handler function should return an object containing
             *    the {@link OverridableOptions transformation options} to
             *    use for the current `file` being transformed only.
             * 
             *    Any options not specified in the returned object will use the
             *    values passed to the transformation function or fall
             *    back to the default values.
             * 
             *    Returning `null`, `undefined`, or nothing at all indicates that the
             *    transformation options passed to the transformation function
             *    should be used for the current `file` being transformed.
             * 
             *    The handler function may also return a {@link Promise} to perform
             *    asynchronous work, in which case, the handler function will
             *    automatically be `await`ed.
             * 
             * @group Function Types
             */
            optionOverrides? (
                file: Vinyl
            ): Result<OptionsT>;

        }


        /* Return Types */

        /**
         * A union type comprised of the types that can be
         * returned as the result of a _**synchronous** option overrides handler function_.
         * 
         * The handler function should return an object containing
         * the {@link OverridableOptions transformation options} to
         * use for the current `file` being transformed only.
         * 
         * Any options not specified in the returned object will use the
         * values passed to the transformation function or fall
         * back to the default values.
         * 
         * Returning `null`, `undefined`, or nothing at all indicates that the
         * transformation options passed to the transformation function
         * should be used for the current `file` being transformed.
         * 
         * {@link AsyncResult} is the asynchronous counterpart of this type
         * whose union with this type forms {@link Result}.
         * 
         * @template OptionsT
         *    The {@link AllTransformationOptions transformation options} available to
         *    the transformation being performed.
         * 
         *    The eligible transformation options that can be overridden
         *    will be derived from this type.
         * 
         * @see {@link AsyncResult}
         * @see {@link Result}
         * 
         * @group Return Types
         */
        export type SyncResult <OptionsT extends AllTransformationOptions = AllTransformationOptions> = (
            | OverridableOptions<OptionsT>
            | null
            | EmptyFunctionResult
        );
        
        /**
         * A union type comprised of the types that can be
         * returned as the result of an _**asynchronous** option overrides handler function_.
         * 
         * The handler function should return a {@link Promise} that resolves to
         * an object containing the {@link OverridableOptions transformation options} to
         * use for the current `file` being transformed only.
         * 
         * Any options not specified in the returned object will use the
         * values passed to the transformation function or fall
         * back to the default values.
         * 
         * Returning a promise that resolves to `null`, `undefined`, or nothing at all
         * indicates that the transformation options passed to the transformation function
         * should be used for the current `file` being transformed.
         * 
         * {@link SyncResult} is the synchronous counterpart of this type
         * whose union with this type forms {@link Result}.
         * 
         * @template OptionsT
         *    The {@link AllTransformationOptions transformation options} available to
         *    the transformation being performed.
         * 
         *    The eligible transformation options that can be overridden
         *    will be derived from this type.
         * 
         * @see {@link SyncResult}
         * @see {@link Result}
         * 
         * @group Return Types
         */
        export type AsyncResult <OptionsT extends AllTransformationOptions = AllTransformationOptions> = Promise<SyncResult<OptionsT>>;

        /**
         * A union type comprised of the types that can be
         * returned as the result of an _option overrides handler function_.
         * 
         * The handler function should return an object containing
         * the {@link OverridableOptions transformation options} to
         * use for the current `file` being transformed only.
         * 
         * Any options not specified in the returned object will use the
         * values passed to the transformation function or fall
         * back to the default values.
         * 
         * Returning `null`, `undefined`, or nothing at all indicates that the
         * transformation options passed to the transformation function
         * should be used for the current `file` being transformed.
         * 
         * The handler function may also return a {@link Promise} to perform
         * asynchronous work, in which case, the handler function will
         * automatically be `await`ed.
         * 
         * The synchronous and asynchronous-specific subsets of this type
         * are {@link SyncResult} and {@link AsyncResult}, respectively.
         * 
         * @template OptionsT
         *    The {@link AllTransformationOptions transformation options} available to
         *    the transformation being performed.
         * 
         *    The eligible transformation options that can be overridden
         *    will be derived from this type.
         * 
         * @see {@link SyncResult}
         * @see {@link AsyncResult}
         * 
         * @group Return Types
         */
        export type Result <OptionsT extends AllTransformationOptions = AllTransformationOptions> = (
            | SyncResult<OptionsT>
            | AsyncResult<OptionsT>
        );

    }


    /* Miscellaneous Types */

    /**
     * A `string` union type used to indicate the level of
     * error reporting that should occur when performing file transformations:
     * 
     * - `'lax'`: Only fatal exceptions will be thrown.
     *   All non-fatal errors will be suppressed.
     * 
     * - `'moderate'`: Non-fatal errors will be printed to {@link process.stderr stderr}
     *   as a *warning*. Fatal exceptions will still be thrown as expected.
     * 
     * - `'strict'`: All exceptions and errors will be thrown.
     * 
     * Values of this type are primarily intended to be passed to the
     * {@link BasicOptions.errorReportingLevel `errorReportingLevel`} option.
     * 
     * 
     * ## Option Validations
     * In addition to specifying the level of error reporting, this value
     * also specifies how the options passed to transformation functions
     * should be {@link validateOptions validated} before performing
     * the corresponding transformation:
     * 
     * - `'lax'`: Only perform required validations and completely
     *   skip all optional checks.
     * 
     * - `'moderate'`: Performs both required and optional validation
     *   checks but only reports failing optional checks as *warnings*
     *   that do not prevent the transformation from being performed.
     * 
     * - `'strict'`: Performs both required and optional validation
     *   checks, throwing an error and preventing the transformation
     *   from being performed if any of them fail.
     * 
     * It is generally recommended to use `'moderate'` or `'strict'`
     * to catch subtle bugs that prevent transformations from
     * working the way you expect it to. However, you may need to 
     * occassionally use `'lax'` in certain situations, particularly
     * when passing the same options object to different types of transformations
     * in order to prevent unnecessary warnings or errors.
     * 
     * 
     * ### Types of Option Validations
     * There are two main types of validation checks
     * that are performed on transformation options:
     * 
     * - *Required* validations are checks that must always be run
     *   on the transformation options to ensure that the transformation
     *   behaves properly. These primarily include basic type checks.
     * 
     * - *Optional* validations are checks that are not necessary to
     *   ensure that the transformation behaves properly but can be
     *   useful for catching subtle bugs and ensuring the transformation
     *   works as you expect it to. These include making sure the specified
     *   options are supported by the designated transformation and
     *   checking for incompatible option values.
     */
    export type ErrorReportingLevel = 'lax' | 'moderate' | 'strict';

    /**
     * A subset of {@link AllTransformationOptions} containing only the members that can be
     * *overridden* using the {@link BasicOptions.optionOverrides `optionOverrides`} option.
     * 
     * @template OptionsT
     *    The {@link AllTransformationOptions options object} whose members
     *    this type will be a subset of.
     * 
     *    Defaults to the base `AllTransformationOptions` object.
     */
    export type OverridableOptions <OptionsT extends AllTransformationOptions = AllTransformationOptions> = (
        // Force TypeScript to distribute the conditional type over each member of the union
        OptionsT extends any
            ? Omit<
                OptionsT,
                'contentType' | 'contentTypeHandler' | 'fileExtensionContentTypes' | 'fileFilter' | 'optionOverrides'
            >
            : never
    );


    /* File Extension Content Type Mapping */

    /**
     * A `string` type representing the {@link Vinyl.extname File Extension},
     * of a file, including the leading `.` character.
     * 
     * For the type used to represent files with
     * no file extension, see {@link NoFileExtension}.
     * 
     * For a union type containing both this type
     * and {@link NoFileExtension}, see {@link FileExtensionOption}.
     * 
     * @see     {@link NoFileExtension}
     * @see     {@link FileExtensionOption}
     * 
     * @group   File Extension Content Type Mapping
     */
    export type FileExtension = `.${string}`;

    /**
     * A `string` type representing the absence
     * of a file extension on a file.
     * 
     * For the type used to represent files with
     * a specific file extension, see {@link FileExtension}.
     * 
     * For a union type containing both this type
     * and {@link FileExtension}, see {@link FileExtensionOption}.
     * 
     * @see     {@link FileExtension}
     * @see     {@link FileExtensionOption}
     * 
     * @group   File Extension Content Type Mapping
     */
    export type NoFileExtension = "";

    /**
     * A union of {@link FileExtension} and {@link NoFileExtension},
     * which represents the available options a given file
     * has for its file extension.
     * 
     * @see     {@link FileExtension}
     * @see     {@link NoFileExtension}
     * 
     * @group   File Extension Content Type Mapping
     */
    export type FileExtensionOption = FileExtension | NoFileExtension;

    /**
     * An object type containing a mapping of {@link FileExtension file extensions}
     * to the corresponding {@link ContentType} indicating whether to use a `string`
     * or {@link Buffer} to represent the contents of files with the given file extension.
     * 
     * Files without a file extension are represented using an {@link NoFileExtension empty string}.
     * 
     * For the list of default file extension content type mappings,
     * see {@link DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP}.
     * 
     * @see     {@link DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP}
     * @group   File Extension Content Type Mapping
     */
    export type FileExtensionContentTypeMap = Partial<Record<FileExtensionOption, ContentType>>;

    /**
     * The default {@link FileExtensionContentTypeMap} used to determine
     * whether a `string` or {@link Buffer} is to used to represent the
     * contents of files of various types and file extensions.
     * 
     * > [!TIP]
     * > For the full list of default mappings, see
     * > [`config/default-file-extension-content-types.json`](../../config/default-file-extension-content-types.json).
     * 
     * @see     {@link FileExtensionContentTypeMap}
     * @group   File Extension Content Type Mapping
     */
    export const DEFAULT_FILE_EXTENSION_CONTENT_TYPE_MAP = defaultFileExtensionContentTypes as FileExtensionContentTypeMap;

}

/**
 * Options that can be applied to transformation functions involved
 * with tranforming one or more matching sequences of characters or
 * bytes within the contents of files passing through the Gulp stream.
 * 
 * These options can *only* be applied to the following transformations:
 * - {@link core.insertBefore `insertBefore()`}
 * - {@link core.insertAfter `insertAfter()`}
 * - {@link core.wrapSelection `wrapSelection()`}
 * - {@link core.replace `replace()`}
 * 
 * @template ContentsT      The {@link Contents} type being used to represent the contents
 *                          of the current file from the Gulp stream being transformed.
 * 
 * @template TargetT        The type of the {@link MatchTarget} being used
 *                          to match sequences of characters or bytes within
 *                          the contents of files passing through the Gulp stream.
 * 
 * @template ThisT          `this` type, which is primarily used to provide accurate typings for the
 *                          {@link BaseOptions.BasicOptions.optionOverrides `optionOverrides`} option.
 * 
 * @see                     {@link BaseOptions}
 * @see                     {@link StreamingOptions}
 * @see                     {@link SearchOptions.StringContentOptions}
 * @see                     {@link SearchOptions.BufferContentOptions}
 * @see                     {@link SearchOptions.AutomaticContentTypeOptions}
 * @see                     {@link SearchOptions.AllOptions}
 * 
 * @group                   Base Options
 */
export type SearchOptions <
    ContentsT extends Contents = Contents,
    TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>,
    ThisT extends AllTransformationOptions = any
> = (
      SearchOptions.BufferContentOptions<ContentsT, TargetT, ThisT>
    | SearchOptions.StringContentOptions<ContentsT, TargetT, ThisT>
    | SearchOptions.AutomaticContentTypeOptions<ContentsT, TargetT, ThisT>
);
/**
 * @inheritdoc SearchOptions:type
 * @group Base Options
 * 
 * @groupDescription Transformation Options
 * Interfaces containing the transformation options making up the
 * {@link SearchOptions} interface, distinguished by the value of the
 * {@link BaseOptions.BasicOptions.contentType `contentType`} option.
 * 
 * @groupDescription Function Types
 * Function types corresponding to the callback functions passed
 * to various options from the {@link SearchOptions} interface.
 * 
 * @groupDescription Content Matching Limits
 * Types that can be used to limit the number of matches
 * that can be made using a given {@link MatchTarget}
 * against the contents of a particular file passing through
 * a Gulp stream.
 */
export namespace SearchOptions {

    /* Main Option Interfaces */

    /**
     * Options that can be applied to transformations involved
     * with transforming one or more matching sequences of characters or
     * bytes within the contents of files passing through the Gulp stream,
     * regardless of its {@link BaseOptions.BasicOptions.contentType `contentType`}.
     * 
     * @template ContentsT      The {@link Contents} type being used to represent the contents
     *                          of the current file from the Gulp stream being transformed.
     * 
     * @template TargetT        The type of the {@link MatchTarget} being used
     *                          to match sequences of characters or bytes within
     *                          the contents of files passing through the Gulp stream.
     * 
     * @see                     {@link StringContentOptions}
     * @see                     {@link BufferContentOptions}
     * @see                     {@link AutomaticContentTypeOptions}
     * @see                     {@link AllOptions}
     * 
     * @group                   Transformation Options
     */
    export interface BasicOptions <
        ContentsT extends Contents = Contents,
        TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>
    > extends MatchFilterFunction.MethodInterface<ContentsT, TargetT> {

        /**
         * Restricts the number of matches the given transformation
         * can make using the specfied {@link MatchTarget}
         * against the contents of a particular file
         * passing through the Gulp stream.
         * 
         * For example, specifying `2` indicates that *up to* **two**
         * matches can be made in each eligible file passing through
         * the Gulp stream.
         * 
         * To indicate that the transformation should have {@link NoLimit no limit}
         * to the number of matches that it can make in each file,
         * any of the following can be used:
         * - A negative `number` or `0`.
         * - `Infinity` or `NaN`
         * - `false`
         * - `null`
         * - `undefined`
         * 
         * > [!IMPORTANT]
         * > Unlike most transformation options, omitting this option
         * > and explicitly specifying `undefined` does **not** have the same behavior.
         * 
         * @default 1
         * @group Search and Replace Behavior
         */
        limit?: Limit;

        /**
         * Indicates if the transformation should search for
         * matching sequences of characters or bytes starting from the *end* of
         * the contents of the file, rather than starting from the *front*.
         * 
         * @default false
         * @group Search and Replace Behavior
         */
        searchFromEnd?: boolean;

    };

    /**
     * Options that can be applied to transformation functions involved
     * with tranforming one or more matching sequences of characters or
     * bytes within the contents of files passing through the Gulp stream,
     * specifically when its {@link BaseOptions.BasicOptions.contentType `contentType`}
     * is set to `'string'` or `'auto'`.
     * 
     * For basic search options that can be used regardless of its
     * {@link BaseOptions.BasicOptions.contentType `contentType`}, see {@link BasicOptions}
     * 
     * @template ContentsT      The {@link Contents} type being used to represent the contents
     *                          of the current file from the Gulp stream being transformed.
     * 
     * @template TargetT        The type of the {@link MatchTarget} being used
     *                          to match sequences of characters or bytes within
     *                          the contents of files passing through the Gulp stream.
     * 
     * @template ThisT          `this` type, which is primarily used to provide accurate typings for the
     *                          {@link BaseOptions.BasicOptions.optionOverrides `optionOverrides`} option.
     * 
     * @see                     {@link BasicOptions}
     * @see                     {@link BufferContentOptions}
     * @see                     {@link AutomaticContentTypeOptions}
     * @see                     {@link AllOptions}
     * 
     * @group                   Transformation Options
     */
    export interface StringContentOptions <
        ContentsT extends Contents = Contents,
        TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>,
        OptionsT extends AllTransformationOptions = any
    > extends BaseOptions.StringContentOptions<OptionsT>,
              BasicOptions<ContentsT, TargetT>
    {

        /**
         * Indicates if the search for sequences of characters or bytes
         * should be performed *case-insensitively*.
         * 
         * This option applies to matches found using both
         * {@link MatchTarget.DirectTarget direct match targets},
         * as well as {@link MatchTarget.PatternTarget regular expression patterns}.
         * 
         * > [!NOTE]
         * > This option is only applicable when the contents of the file being processed are being represented
         * > using a `string`. That is, anytime the {@link BaseOptions.BasicOptions.contentType `contentType`} option
         * > is set to `'string'`, or if `contentType` is set to `'auto'` and the associated file's
         * > contents are determined to be represented using a `string`.
         * 
         * @default false
         * @group Search and Replace Behavior
         */
        caseInsensitive?: boolean;

    }

    /**
     * Options that can be applied to transformation functions involved
     * with tranforming one or more matching sequences of characters or
     * bytes within the contents of files passing through the Gulp stream,
     * specifically when its {@link BaseOptions.BasicOptions.contentType `contentType`}
     * is set to `'buffer'` or `'auto'`.
     * 
     * For basic search options that can be used regardless of its
     * {@link BaseOptions.BasicOptions.contentType `contentType`}, see {@link BasicOptions}
     * 
     * @template ContentsT      The {@link Contents} type being used to represent the contents
     *                          of the current file from the Gulp stream being transformed.
     * 
     * @template TargetT        The type of the {@link MatchTarget} being used
     *                          to match sequences of characters or bytes within
     *                          the contents of files passing through the Gulp stream.
     * 
     * @template ThisT          `this` type, which is primarily used to provide accurate typings for the
     *                          {@link BaseOptions.BasicOptions.optionOverrides `optionOverrides`} option.
     * 
     * @see                     {@link BasicOptions}
     * @see                     {@link StringContentOptions}
     * @see                     {@link AutomaticContentTypeOptions}
     * @see                     {@link AllOptions}
     * 
     * @group                   Transformation Options
     */
    export interface BufferContentOptions <
        ContentsT extends Contents = Contents,
        TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>,
        OptionsT extends AllTransformationOptions = any
    > extends BaseOptions.BufferContentOptions<OptionsT>, BasicOptions<ContentsT, TargetT> {}

    /**
     * Options that can be applied to transformation functions involved
     * with tranforming one or more matching sequences of characters or
     * bytes within the contents of files passing through the Gulp stream,
     * specifically when its {@link BaseOptions.BasicOptions.contentType `contentType`}
     * is set to `'auto'`.
     * 
     * For basic search options that can be used regardless of its
     * {@link BaseOptions.BasicOptions.contentType `contentType`}, see {@link BasicOptions}
     * 
     * @template ContentsT      The {@link Contents} type being used to represent the contents
     *                          of the current file from the Gulp stream being transformed.
     * 
     * @template TargetT        The type of the {@link MatchTarget} being used
     *                          to match sequences of characters or bytes within
     *                          the contents of files passing through the Gulp stream.
     * 
     * @template ThisT          `this` type, which is primarily used to provide accurate typings for the
     *                          {@link BaseOptions.BasicOptions.optionOverrides `optionOverrides`} option.
     * 
     * @see                     {@link BasicOptions}
     * @see                     {@link StringContentOptions}
     * @see                     {@link BufferContentOptions}
     * @see                     {@link AllOptions}
     * 
     * @group                   Transformation Options
     */
    export interface AutomaticContentTypeOptions <
        ContentsT extends Contents = Contents,
        TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>,
        OptionsT extends AllTransformationOptions = any
    > extends BaseOptions.AutomaticContentTypeOptions<OptionsT>, 
              BasicOptions<ContentsT, TargetT> {}

    /**
     * An interface containing all of the possible
     * {@link SearchOptions}, regardless of the specified
     * {@link BaseOptions.BasicOptions.contentType `contentType`}.
     * 
     * This interface is effectively an intersection of
     * the {@link BasicOptions}, {@link StringContentOptions},
     * {@link BufferContentOptions}, and
     * {@link AutomaticContentTypeOptions} interfaces.
     * 
     * @see     {@link BasicOptions}
     * @see     {@link BufferContentOptions}
     * @see     {@link StringContentOptions}
     * @see     {@link AutomaticContentTypeOptions}
     * @see     {@link AllTransformationOptions}
     * 
     * @group   Transformation Options
     */
    export interface AllOptions
        extends Omit<BaseOptions, 'contentTypeHandler' | 'optionOverrides'>,
                BaseOptions.OptionOverridesHandler.MethodInterface<AllTransformationOptions>,
                BasicOptions,
                Omit<StringContentOptions, keyof BaseOptions.BasicOptions | keyof BasicOptions>,
                Omit<BufferContentOptions, keyof BaseOptions.BasicOptions | keyof BasicOptions>,
                Omit<AutomaticContentTypeOptions, keyof BaseOptions.BasicOptions | keyof BasicOptions> {};
    /**
     * @inheritdoc AllOptions:interface
     * @group Transformation Options
     */
    export namespace AllOptions {

        /**
         * An array containing the names of all of the possible
         * {@link SearchOptions}, regardless of the specified
         * {@link BaseOptions.BasicOptions.contentType `contentType`}.
         * In other words, an array containing the keys
         * of the {@link AllOptions} interface.
         */
        export const OPTION_NAMES = (BaseOptions.AllOptions.OPTION_NAMES as readonly (keyof AllOptions)[]).concat([
            'caseInsensitive', 'limit', 'matchFilter', 'searchFromEnd'
        ] as const satisfies readonly (Exclude<keyof AllOptions, keyof BaseOptions.AllOptions>)[]);

    }


    /* Function Types */

    /**
     * A function responsible for filtering out matching segments
     * from the contents of one or more files passing through
     * the Gulp stream and conditionally applying transformations.
     * 
     * Functions of this type are primarily intended to be passed to the
     * {@link BasicOptions.matchFilter `matchFilter`} option.
     * 
     * > [!IMPORTANT]
     * > Filtering out a match will cause it to be passed
     * > along through the stream *unmodified*, and it does **not**
     * > completely discard the match or cause it to be missing from the output.
     * 
     * @template ContentsT
     *    The {@link Contents} type being used to represent the contents
     *    of the current `file` from the Gulp stream being transformed.
     * 
     * @template TargetT
     *    The type of the {@link MatchTarget} being used
     *    to match segments within the contents of files.
     * 
     * @param match
     *    The {@link MatchDetails matching segment} in the
     *    contents of the current `file` from the Gulp Stream
     *    being transformed.
     * 
     *    The type of the {@link MatchDetails.match matching segment} itself is determined by the
     *    {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
     *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *    options.
     * 
     * @param target
     *    The {@link MatchTarget} that produced the `match`.
     * 
     * @param file
     *    A {@link Vinyl} object representing the
     *    file whose contents the `match` was found in.
     * 
     * @param chunk
     *    {@link ChunkDetails Details} about the current chunk from the current
     *    `file` from the Gulp Stream being transformed, if applicable.
     * 
     *    When the `file` is operating in {@link SrcOptions.buffer *Buffer Mode*},
     *    no value will be provided for this argument. However, when the `file` is
     *    operating in {@link SrcOptions.buffer *Stream Mode*}, this argument will
     *    instead contain a {@link ChunkDetails details object} containing information
     *    about the current chunk being transformed.
     * 
     * @returns
     *    The filter function should return `true` to indicate
     *    that `match` should be transformed or return `false`
     *    to indicate that it should not.
     * 
     *    Returning `undefined` or nothing at all has the same
     *    effect as returning `true`.
     * 
     *    The filter function may also return a {@link Promise} to perform
     *    asynchronous work, in which case, the filter function will
     *    automatically be `await`ed.
     * 
     * 
     * @see     {@link BasicOptions.matchFilter The `matchFilter` option} 
     * @group   Function Types
     */
    export type MatchFilterFunction <
        ContentsT extends Contents = Contents,
        TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>
    > = (
        /**
         * The {@link MatchDetails matching segment} in the
         * contents of the current `file` from the Gulp Stream
         * being transformed.
         * 
         * The type of the {@link MatchDetails.match matching segment} itself is determined by the
         * {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
         * {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
         * and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
         * options.
         */
        match: MatchDetails<ContentsT, TargetT>,
        /**
         * The {@link MatchTarget} that produced the `match`.
         */
        target: TargetT,
        /**
         * A {@link Vinyl} object representing the
         * file whose contents the `match` was found in.
         */
        file: Vinyl,
        /**
         * Details about the current chunk from the current
         * `file` from the Gulp Stream being transformed, if applicable.
         * 
         * When the `file` is operating in {@link SrcOptions.buffer *Buffer Mode*},
         * no value will be provided for this argument. However, when the `file` is
         * operating in {@link SrcOptions.buffer *Stream Mode*}, this argument will
         * instead contain a {@link ChunkDetails details object} containing information
         * about the current chunk being transformed.
         */
        chunk?: ChunkDetails
    ) => FilterResult;
    /**
     * @inheritdoc MatchFilterFunction:type
     * @group Function Types
     */
    export namespace MatchFilterFunction {

        /**
         * An interface containing an optional {@link MatchFilterFunction}.
         * 
         * > [!TIP]
         * > Interfaces of this type are used to ensure that TypeScript
         * > displays the proper signature for the {@link matchFilter `matchFilter`} option.
         * 
         * @template ContentsT      The {@link Contents} type being used to represent the contents
         *                          of the current file from the Gulp stream being transformed.
         * 
         * @template TargetT        The type of the {@link MatchTarget} being used
         *                          to match sequences of characters or bytes within
         *                          the contents of files passing through the Gulp stream.
         * 
         * @group                   Transformation Filtering
         */
        export interface MethodInterface <
            ContentsT extends Contents = Contents,
            TargetT extends MatchTarget = MatchTarget<ContentsT>
        > {

            /**
             * A {@link MatchFilterFunction function} responsible for filtering
             * out matching segments from the contents of one or more files passing
             * through the Gulp stream and conditionally applying transformations.
             * 
             * > [!IMPORTANT]
             * > Note that filtering out a match will cause it to be passed
             * > along through the stream *unmodified*, and it does **not**
             * > completely discard the match or cause it to be missing from the output.
             * 
             * @returns
             *    The filter function should return `true` to indicate
             *    that `match` should be transformed or return `false`
             *    to indicate that it should not.
             *              
             *    Returning `undefined` or nothing at all has the same
             *    effect as returning `true`.
             *              
             *    The filter function may also return a {@link Promise} to perform
             *    asynchronous work, in which case, the filter function will
             *    automatically be `await`ed.
             */
            matchFilter? (
                /**
                 * The {@link MatchDetails matching segment} in the
                 * contents of the current `file` from the Gulp Stream
                 * being transformed.
                 * 
                 * The type of the {@link MatchDetails.match matching segment} itself is determined by the
                 * {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
                 * {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
                 * and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
                 * options.
                 */
                match: MatchDetails<ContentsT, TargetT>,
                /**
                 * The {@link MatchTarget} that produced the `match`.
                 */
                target: TargetT,
                /**
                 * A {@link Vinyl} object representing the
                 * file whose contents the `match` was found in.
                 */
                file: Vinyl,
                /**
                 * Details about the current chunk from the current
                 * `file` from the Gulp Stream being transformed, if applicable.
                 * 
                 * When the `file` is operating in {@link SrcOptions.buffer *Buffer Mode*},
                 * no value will be provided for this argument. However, when the `file` is
                 * operating in {@link SrcOptions.buffer *Stream Mode*}, this argument will
                 * instead contain a {@link ChunkDetails details object} containing information
                 * about the current chunk being transformed.
                 */
                chunk?: ChunkDetails
            ): FilterResult;

        }

    }


    /* Content Matching Limits */

    /**
     * A type representing a restriction on the number of matches
     * that can be made using a given {@link MatchTarget} against the contents
     * of a particular file passing through the Gulp stream,
     * along with the option to {@link NoLimit specify no limit}
     * to the number of matches that can be made.
     * 
     * For example, specifying `2` indicates that *up to* **two**
     * matches can be made in each eligible file passing through
     * the Gulp stream.
     * 
     * To indicate that there should be {@link NoLimit no limit} to the number of
     * matches that can be made, any of the following values can be used:
     * - A negative `number` or `0`.
     * - `Infinity` or `NaN`
     * - `false`
     * - `null`
     * - `undefined`
     * 
     * @see     {@link NoLimit}
     * @group   Content Matching Limits
     */
    export type Limit = number | NoLimit;

    /**
     * A union type comprised of the various types that can be used
     * to indicate that there should be no {@link Limit limit}
     * to the number of matches that can be made using a given
     * {@link MatchTarget} against the contents of a particular
     * file passing through the Gulp stream. 
     * 
     * To indicate that there should be no limit to the number of
     * matches that can be made, any of the following values can be used:
     * - A negative `number` or `0`.
     * - `Infinity` or `NaN`
     * - `false`
     * - `null`
     * - `undefined`
     * 
     * Note that this type does *not* include `number`,
     * which includes `Infinity` and `NaN`.
     * 
     * @see     {@link Limit}
     * @group   Content Matching Limits
     */
    export type NoLimit = false | null | undefined | 0 | -1;

}


/**
 * Options that can be applied to transformation functions capable
 * of working with {@link SrcOptions.buffer file streams} that operate
 * on the contents of files in *chunks* rather than buffering the entire
 * contents into memory and operating on the entire file at once.
 * 
 * These options can be applied to any transformation *except* for the following:
 * - {@link core.prepend `prepend()`}
 * - {@link core.append `append()`}
 * - {@link core.wrapContents `wrapContents()`}
 * 
 * > [!NOTE]
 * > These options are only applicable when operating
 * > in {@link SrcOptions.buffer *Streaming Mode*}.
 * 
 * @template ContentsT          The {@link Contents} type being used to represent the contents
 *                              of the current file from the Gulp stream being transformed.
 * 
 * @template ChunkBehaviorT     The type of the
 *                              {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`} option.
 * 
 * @see                         {@link BaseOptions}
 * @see                         {@link SearchOptions}
 * @see                         {@link StreamingOptions.BasicOptions}
 * @see                         {@link StreamingOptions.DefaultOptions}
 * @see                         {@link StreamingOptions.BufferingOptions}
 * @see                         {@link StreamingOptions.LengthOptions}
 * @see                         {@link StreamingOptions.ContentOptions}
 * @see                         {@link StreamingOptions.HandlerOptions}
 * 
 * @group                       Base Options
 */
export type StreamingOptions <
    ContentsT extends Contents = Contents,
    ChunkBehaviorT extends StreamingOptions.ChunkBehavior | undefined = StreamingOptions.ChunkBehavior | undefined
> = (
      StreamingOptions.DefaultOptions<ContentsT>
    | StreamingOptions.BufferingOptions<ContentsT>
    | StreamingOptions.LengthOptions<ContentsT>
    | StreamingOptions.ContentOptions<ContentsT>
    | StreamingOptions.HandlerOptions<ContentsT>
) & { chunkBehavior?: ChunkBehaviorT };
/**
 * @inheritdoc StreamingOptions:type
 * @group Base Options
 * 
 * @groupDescription Transformation Options
 * Interfaces containing the transformation options making up the
 * {@link Streaming} interface, distinguished by the value of the
 * {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`} option.
 * 
 * @groupDescription Function Types
 * Function types corresponding to the callback functions passed
 * to various options from the {@link StreamingOptions} interface.
 */
export namespace StreamingOptions {

    /* Main Option Interfaces */

    /**
     * Basic streaming options that can be applied to any transformation
     * function capable of working with {@link SrcOptions.buffer file streams}
     * that operate on the contents of files in *chunks*, regardless of
     * its {@link BasicOptions.chunkBehavior `chunkBehavior`}.
     * 
     * @template ContentsT          The {@link Contents} type being used to represent the contents
     *                              of the current file from the Gulp stream being transformed.
     * 
     * @template ChunkBehaviorT     The type of the
     *                              {@link chunkBehavior `chunkBehavior`} option.
     * 
     * @see                         {@link BufferingOptions}
     * @see                         {@link LengthOptions}
     * @see                         {@link ContentOptions}
     * @see                         {@link HandlerOptions}
     * 
     * @group                       Transformation Options
     */
    export interface BasicOptions <
        ContentsT extends Contents = Contents,
        ChunkBehaviorT extends ChunkBehavior | undefined = ChunkBehavior | undefined
    > extends ChunkFilterFunction.MethodInterface<ContentsT> {

        /**
         * A {@link ChunkBehavior `string` value} indicating how to produce the chunks of data
         * to be transformed when working with {@link SrcOptions.buffer file streams}.
         * 
         * > [!NOTE]
         * > This option is only applicable when operating
         * > in {@link SrcOptions.buffer *Streaming Mode*}.
         * 
         * @default ChunkBehavior.DEFAULT
         * @group File Content Streaming
         */
        chunkBehavior?: ChunkBehaviorT extends ChunkBehavior ? ChunkBehaviorT : ChunkBehavior.DEFAULT;

    };

    /**
     * Streaming options that can be applied to transformation
     * functions capable of working with {@link SrcOptions.buffer file streams}
     * that operate on the contents of files in *chunks*, specifically
     * when their {@link BasicOptions.chunkBehavior `chunkBehavior`} is set to
     * {@link ChunkBehavior.DEFAULT `DEFAULT`}, `undefined`, or has been *omitted*.
     * 
     * @template ContentsT  The {@link Contents} type being used to represent the contents
     *                      of the current file from the Gulp stream being transformed.
     * 
     * @see                 {@link BasicOptions}
     * @see                 {@link LengthOptions}
     * @see                 {@link ContentOptions}
     * @see                 {@link HandlerOptions}
     * 
     * @group               Transformation Options
     */
    export interface DefaultOptions <ContentsT extends Contents = Contents>
        extends BasicOptions<ContentsT, ChunkBehavior.DEFAULT> {}

    /**
     * Streaming options that can be applied to transformation
     * functions capable of working with {@link SrcOptions.buffer file streams}
     * that operate on the contents of files in *chunks*, specifically
     * when their {@link BasicOptions.chunkBehavior `chunkBehavior`} is set to
     * {@link ChunkBehavior.BUFFER_CONTENTS `BUFFER_CONTENTS`}.
     * 
     * @template ContentsT  The {@link Contents} type being used to represent the contents
     *                      of the current file from the Gulp stream being transformed.
     * 
     * @see                 {@link BasicOptions}
     * @see                 {@link DefaultOptions}
     * @see                 {@link LengthOptions}
     * @see                 {@link ContentOptions}
     * @see                 {@link HandlerOptions}
     * 
     * @group               Transformation Options
     */
    export interface BufferingOptions <ContentsT extends Contents = Contents>
        extends BasicOptions<ContentsT, ChunkBehavior.BUFFER_CONTENTS> 
    {

        chunkBehavior: ChunkBehavior.BUFFER_CONTENTS;

        /**
         * Limits the total size of the buffered chunks to the 
         * specified **number of bytes**.
         * 
         * If omitted, chunks received from the stream will be
         * buffered until the entire contents of the file have been loaded into memory.
         * 
         * > [!NOTE]
         * > This option is only applicable when operating
         * > in {@link SrcOptions.buffer *Streaming Mode*}.
         * 
         * @group File Content Streaming
         */
        maxChunkBufferSize?: number;

    }

    /**
     * Streaming options that can be applied to transformation
     * functions capable of working with {@link SrcOptions.buffer file streams}
     * that operate on the contents of files in *chunks*, specifically
     * when their {@link BasicOptions.chunkBehavior `chunkBehavior`} is set to
     * {@link ChunkBehavior.REQUIRE_SIZE `REQUIRE_SIZE`}.
     * 
     * @template ContentsT  The {@link Contents} type being used to represent the contents
     *                      of the current file from the Gulp stream being transformed.
     * 
     * @see                 {@link BasicOptions}
     * @see                 {@link DefaultOptions}
     * @see                 {@link BufferingOptions}
     * @see                 {@link ContentOptions}
     * @see                 {@link HandlerOptions}
     * 
     * @group               Transformation Options
     */
    export interface LengthOptions <ContentsT extends Contents = Contents>
        extends BasicOptions<ContentsT, ChunkBehavior.REQUIRE_SIZE> 
    {

        chunkBehavior: ChunkBehavior.REQUIRE_SIZE;
        
        /**
         * The *minimum* length of each chunk to be processed.
         * 
         * > [!NOTE]
         * > This option is only applicable when operating
         * > in {@link SrcOptions.buffer *Streaming Mode*}.
         * 
         * > [!NOTE]
         * > If combined with {@link maxChunkLength `maxChunkLength`},
         * > the processed chunk will be of a length between `minChunklength` and `maxChunkLength`.
         * > However, if only `minChunkLength` is used, the processed chunks
         * > will be permitted to be of any length greater than or equal to `minChunkLength`.
         * 
         * @see     {@link maxChunkLength `maxChunkLength`}
         * @group   File Content Streaming
         */
        minChunkLength?: number;
        
        /**
         * The *maximum* length of each chunk to be processed.
         * 
         * > [!NOTE]
         * > This option is only applicable when operating
         * > in {@link SrcOptions.buffer *Streaming Mode*}.
         * 
         * > [!NOTE]
         * > If combined with {@link minChunkLength `minChunkLength`},
         * > the processed chunk will be of a length between `minChunklength` and `maxChunkLength`.
         * > However, if only `maxChunkLength` is used, the processed chunks
         * > will be permitted to be of any length less than or equal to `maxChunkLength`.
         * 
         * @see     {@link minChunkLength `minChunkLength`}
         * @group   File Content Streaming
         */
        maxChunkLength?: number;

    }

    /**
     * Streaming options that can be applied to transformation
     * functions capable of working with {@link SrcOptions.buffer file streams}
     * that operate on the contents of files in *chunks*, specifically
     * when their {@link BasicOptions.chunkBehavior `chunkBehavior`} is set to
     * {@link ChunkBehavior.REQUIRE_CONTENTS `REQUIRE_CONTENTS`}.
     * 
     * @template ContentsT  The {@link Contents} type being used to represent the contents
     *                      of the current file from the Gulp stream being transformed.
     * 
     * @see                 {@link BasicOptions}
     * @see                 {@link DefaultOptions}
     * @see                 {@link BufferingOptions}
     * @see                 {@link LengthOptions}
     * @see                 {@link HandlerOptions}
     * 
     * @group               Transformation Options
     */
    export interface ContentOptions <ContentsT extends Contents = Contents>
        extends BasicOptions<ContentsT, ChunkBehavior.REQUIRE_CONTENTS> 
    {

        chunkBehavior: ChunkBehavior.REQUIRE_CONTENTS;

        /**
         * A {@link MatchTarget `string`, `Buffer`, or regular expression}
         * corresponding to the beginning of each chunk to be processed.
         * 
         * > [!NOTE]
         * > This option is only applicable when operating
         * > in {@link SrcOptions.buffer *Streaming Mode*}.
         * 
         * > [!NOTE]
         * > This option can be combined with the {@link chunkEnd `chunkEnd`}
         * > and/or {@link requiredChunkContents `requiredChunkContents`} options.
         * 
         * > [!TIP]
         * > Whether or not the very first chunk to be processed
         * > can have *any* beginning sequence of characters or bytes is
         * > determined by the {@link anyFirstChunkStart `anyFirstChunkStart`} option,
         * > while the {@link allowOnlyChunkStart `allowOnlyChunkStart`} option can be used
         * > to control whether or not a chunk can contain *only* the 
         * > specified {@link chunkStart `chunkStart`} value.
         * 
         * @see     {@link anyFirstChunkStart `anyFirstChunkStart`}
         * @see     {@link allowOnlyChunkStart `allowOnlyChunkStart`}
         * @see     {@link requiredChunkContents `requiredChunkContents`}.
         * @see     {@link chunkEnd `chunkEnd`}
         * 
         * @group   File Content Streaming
         */
        chunkStart?: MatchTarget<ContentsT>;
        /**
         * Indicates if the very first chunk to processed can have
         * a sequence of characters or bytes other than those specified by
         * {@link chunkStart `chunkStart`}.
         * 
         * @default false
         * 
         * @see     {@link chunkStart `chunkStart`}
         * @see     {@link anyLastChunkEnd `anyLastChunkEnd`}
         * @see     {@link allowOnlyChunkStart `allowOnlyChunkStart`}
         * 
         * @group   File Content Streaming
         */
        anyFirstChunkStart?: boolean;
        /**
         * Indicates if the very first chunk to processed can contain
         * *only* the sequence of characters or bytes specified by
         * {@link chunkStart `chunkStart`}.
         * 
         * @default false
         * 
         * @see     {@link chunkStart `chunkStart`}
         * @see     {@link anyFirstChunkStart `anyFirstChunkStart`}
         * @see     {@link allowOnlyChunkEnd `allowOnlyChunkEnd`}
         * 
         * @group   File Content Streaming
         */
        allowOnlyChunkStart?: boolean;

        /**
         * A {@link MatchTarget `string`, `Buffer`, or regular expression}
         * corresponding to the end of each chunk to be processed.
         * 
         * > [!NOTE]
         * > This option is only applicable when operating
         * > in {@link SrcOptions.buffer *Streaming Mode*}.
         * 
         * > [!NOTE]
         * > This option can be combined with the {@link chunkStart `chunkStart`}
         * > and/or {@link requiredChunkContents `requiredChunkContents`} options.
         * 
         * > [!NOTE]
         * > Whether or not the very last chunk to be processed
         * > can have *any* ending sequence of bytes is
         * > determined by the {@link anyLastChunkEnd `anyLastChunkEnd`} option,
         * > while the {@link allowOnlyChunkEnd `allowOnlyChunkEnd`} option can be used
         * > to control whether or not a chunk can contain *only* the 
         * > specified {@link chunkEnd `chunkEnd`}.
         * 
         * @see     {@link anyLastChunkEnd `anyLastChunkEnd`}
         * @see     {@link allowOnlyChunkEnd `allowOnlyChunkEnd`}
         * @see     {@link requiredChunkContents `requiredChunkContents`}
         * @see     {@link chunkStart `chunkStart`}
         * 
         * @group   File Content Streaming
         */
        chunkEnd?: MatchTarget<ContentsT>;
        /**
         * Indicates if the very last chunk to be processed can have
         * a sequence of characters or bytes other than those specified by
         * {@link chunkEnd `chunkEnd`}.
         * 
         * @default false
         * 
         * @see {@link chunkEnd `chunkEnd`}
         * @see {@link allowOnlyChunkEnd `allowOnlyChunkEnd`}
         * @see {@link anyFirstChunkStart `anyFirstChunkStart`}
         */
        anyLastChunkEnd?: boolean;
        /**
         * Indicates if the very last chunk to be processed can contain
         * *only* the sequence of characters or bytes specified by
         * {@link chunkEnd `chunkEnd`}.
         * 
         * @default false
         * 
         * @see     {@link chunkEnd `chunkEnd`}
         * @see     {@link anyLastChunkEnd `anyLastChunkEnd`}
         * @see     {@link allowOnlyChunkStart `allowOnlyChunkStart`}
         * 
         * @group   File Content Streaming
         */
        allowOnlyChunkEnd?: boolean;
        
        /**
         * A {@link MatchTarget `string`, `Buffer`, or regular expression}
         * corresponding to a required segment within each chunk to be processed.
         * 
         * > [!NOTE]
         * > This option is only applicable when operating
         * > in {@link SrcOptions.buffer *Streaming Mode*}.
         * 
         * > [!NOTE]
         * > This option can be combined with {@link ContentOptions.chunkStart `chunkStart`} the
         * > and/or {@link ContentOptions.chunkEnd `chunkEnd`} options.
         * 
         * @see     {@link chunkStart `chunkStart`}
         * @see     {@link chunkEnd `chunkEnd`}
         * 
         * @group   File Content Streaming
         */
        requiredChunkContents?: MatchTarget<ContentsT>;

    }

    /**
     * Streaming options that can be applied to transformation
     * functions capable of working with {@link SrcOptions.buffer file streams}
     * that operate on the contents of files in *chunks*, specifically
     * when their {@link BasicOptions.chunkBehavior `chunkBehavior`} is set to
     * {@link ChunkBehavior.USE_HANDLER `USE_HANDLER`}.
     * 
     * @template ContentsT  The {@link Contents} type being used to represent the contents
     *                      of the current file from the Gulp stream being transformed.
     * 
     * @see                 {@link BasicOptions}
     * @see                 {@link DefaultOptions}
     * @see                 {@link BufferingOptions}
     * @see                 {@link LengthOptions}
     * @see                 {@link ContentOptions}
     * 
     * @group               Transformation Options
     */
    export interface HandlerOptions <ContentsT extends Contents = Contents>
        extends BasicOptions<ContentsT, ChunkBehavior.USE_HANDLER>,
                Required<ChunkHandlerFunction.MethodInterface<ContentsT>>
    {

        chunkBehavior: ChunkBehavior.USE_HANDLER;

    }

    /**
     * An interface containing all of the possible
     * {@link StreamingOptions}, regardless of the specified
     * {@link BasicOptions.chunkBehavior `chunkBehavior`}.
     * 
     * This interface is effectively an intersection of
     * the {@link BasicOptions}, {@link DefaultOptions},
     * {@link BufferingOptions}, {@link LengthOptions},
     * {@link ContentOptions}, and {@link HandlerOptions} interfaces.
     * 
     * @see     {@link BasicOptions}
     * @see     {@link DefaultOptions}
     * @see     {@link BufferingOptions}
     * @see     {@link LengthOptions}
     * @see     {@link ContentOptions}
     * @see     {@link HandlerOptions}
     * @see     {@link AllTransformationOptions}
     * 
     * @group   Transformation Options
     */
    export interface AllOptions
        extends BasicOptions,
                Omit<DefaultOptions, keyof BasicOptions>,
                Omit<BufferingOptions, keyof BasicOptions>,
                Omit<LengthOptions, keyof BasicOptions>,
                Omit<ContentOptions, keyof BasicOptions>,
                Partial<Omit<HandlerOptions, keyof BasicOptions | 'chunkHandler'>>,
                ChunkHandlerFunction.MethodInterface {}
    /**
     * @inheritdoc AllOptions:interface
     * @group Transformation Options
     */
    export namespace AllOptions {

        /**
         * An array containing the names of all of the possible
         * {@link StreamingOptions}, regardless of the specified
         * {@link BasicOptions.chunkBehavior `chunkBehavior`}.
         * In other words, an array containing the keys
         * of the {@link AllOptions} interface.
         */
        export const OPTION_NAMES = [
            'allowOnlyChunkEnd', 'allowOnlyChunkStart', 'anyFirstChunkStart',
            'anyLastChunkEnd', 'chunkBehavior', 'chunkEnd', 'chunkFilter',
            'chunkHandler', 'chunkStart', 'maxChunkBufferSize', 'maxChunkLength',
            'minChunkLength', 'requiredChunkContents'
        ] as const satisfies readonly (keyof AllOptions)[];

    }


    /* Function Types */

    /**
     * A function responsible for filtering out chunks
     * of the contents of one or more files passing through
     * the Gulp stream and conditionally applying transformations.
     * 
     * > [!TIP]
     * > Functions of this type are primarily intended to be passed to the
     * > {@link BasicOptions.chunkFilter `chunkFilter`} option.
     * 
     * > [!NOTE]
     * > The filter function will only be invoked when working
     * > in {@link SrcOptions.buffer *Streaming Mode*}.
     * 
     * > [!IMPORTANT]
     * > Filtering out a chunk will cause it to be passed
     * > along through the stream *unmodified*, and it does **not**
     * > completely discard the chunk or cause it to be omitted from
     * > the output file.
     * 
     * > [!TIP]
     * > For a handler function used to determine how to process incoming
     * > chunks from the Gulp stream, see {@link ChunkHandlerFunction}.
     * 
     * @template ContentsT 
     *    The {@link Contents} type being used to represent the contents
     *    of the current file from the Gulp stream being transformed.
     * 
     * @param chunk
     *    The contents of the chunk being evaluated as a `string` or {@link Buffer}.
     * 
     *    The type of the `contents` is determined by the
     *    {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
     *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *    options.
     * 
     * @param details
     *    {@link ChunkDetails Details} about the chunk being evaluated.
     * 
     * @returns
     *    The filter function should return `true` to indicate
     *    that `chunk` should be transformed or return `false`
     *    to indicate that it should not.
     * 
     *    Returning `undefined` or nothing at all has the same
     *    effect as returning `true`.
     * 
     *    The filter function may also return a {@link Promise} to perform
     *    asynchronous work, in which case, the filter function will
     *    automatically be `await`ed.
     * 
     * @see     {@link ChunkHandlerFunction}
     * @see     {@link BasicOptions.chunkFilter The `chunkFilter` option}
     * 
     * @group   Function Types
     */
    export type ChunkFilterFunction <ContentsT extends Contents = Contents> = (
        /**
         * The contents of the chunk being evaluated
         * as a `string` or {@link Buffer}.
         * 
         * The type of the `contents` is determined by the
         * {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
         * {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
         * and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
         * options.
         */
        chunk: ContentsT,
        /**
         * {@link ChunkDetails Details} about the chunk being evaluated.
         */
        details: ChunkDetails
    ) => FilterResult;
    /**
     * @inheritdoc ChunkFilterFunction:type
     * @group Function Types
     */
    export namespace ChunkFilterFunction {

        /**
         * An interface containing an optional {@link ChunkFilterFunction}.
         * 
         * > [!TIP]
         * > Interfaces of this type are used to ensure that TypeScript
         * > displays the proper signature for the {@link chunkFilter `chunkFilter`} option.
         * 
         * @template ContentsT  The {@link Contents} type being used to represent the contents
         *                      of the current file from the Gulp stream being transformed.
         */
        export interface MethodInterface <ContentsT extends Contents = Contents> {

            /**
             * A function responsible for filtering out chunks
             * of the contents of one or more files passing through
             * the Gulp stream and conditionally applying transformations.
             * 
             * > [!NOTE]
             * > The filter function will only be invoked when working
             * > in {@link SrcOptions.buffer *Streaming Mode*}.
             * 
             * > [!IMPORTANT]
             * > Filtering out a chunk will cause it to be passed
             * > along through the stream *unmodified*, and it does **not**
             * > completely discard the chunk or cause it to be missing from
             * > the output file.
             * 
             * > [!TIP]
             * > For a handler function used to determine how to process incoming
             * > chunks from the Gulp stream, see the
             * > {@link ChunkHandlerFunction.MethodInterface.chunkHandler `chunkHandler`} option.
             * 
             * @param chunk
             *    The contents of the chunk being evaluated as a `string` or {@link Buffer}.
             * 
             *    The type of the `contents` is determined by the
             *    {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
             *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
             *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
             *    options.
             * 
             * @param details
             *    {@link ChunkDetails Details} about the chunk being evaluated.
             * 
             * @returns
             *    The filter function should return `true` to indicate
             *    that `chunk` should be transformed or return `false`
             *    to indicate that it should not.
             * 
             *    Returning `undefined` or nothing at all has the same
             *    effect as returning `true`.
             * 
             *    The filter function may also return a {@link Promise} to perform
             *    asynchronous work, in which case, the filter function will
             *    automatically be `await`ed.
             * 
             * @see     {@link ChunkHandlerFunction.MethodInterface.chunkHandler `chunkHandler`}
             * @group   File Content Streaming
             */
            chunkFilter? (
                /**
                 * The contents of the chunk being evaluated
                 * as a `string` or {@link Buffer}.
                 * 
                 * The type of the `contents` is determined by the
                 * {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
                 * {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
                 * and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
                 * options.
                 */
                chunk: ContentsT,
                /**
                 * {@link ChunkDetails Details} about the chunk being evaluated.
                 */
                details: ChunkDetails
            ): FilterResult;

        }

    }

    /**
     * A handler function responsible for producing the chunks of data
     * to be transformed when working in {@link SrcOptions.buffer *Streaming Mode*}.
     * 
     * > [!TIP]
     * > Functions of this type are primarily intended to be passed to the
     * > {@link HandlerOptions.chunkHandler `chunkHandler`} option.
     * 
     * > [!NOTE]
     * > The handler function will only be invoked when working
     * > in {@link SrcOptions.buffer *Streaming Mode*} and will be
     * > called for **each raw chunk** received from the Gulp stream being processed.
     * 
     * > [!IMPORTANT]
     * > *Skipping* a chunk will cause it to be passed
     * > along through the stream *unmodified*, and it does **not**
     * > completely discard the chunk or cause it to be omitted from
     * > the output file.
     * 
     * > [!TIP]
     * > For a filter function used to filter out chunks from the Gulp stream
     * > from being transformed, see {@link ChunkFilterFunction}.
     * 
     * @template ContentsT
     *    The {@link Contents} type being used to represent the contents
     *    of the current file from the Gulp stream being transformed.
     * 
     * @param chunk
     *    The contents of the raw chunk received from the stream
     *    currently being processed as a `string` or {@link Buffer}.
     * 
     *    The type of the `contents` is determined by the
     *    {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
     *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *    options.
     * 
     * @param details
     *    {@link ChunkDetails Details} about the `chunk` being processed.
     * 
     * @returns
     *    The handler function can return one of several types of values
     *    to determine how the chunk being tranformed should be produced:
     *                      
     *    - A `boolean` where `true` indicates that the entire `chunk` should
     *      be transformed as-is, while `false` indicates that the entire `chunk`
     *      should be *skipped* and immediately passed along through the
     *      rest of the stream.
     * 
     *    - A `number` representing the number of **bytes** of the current `chunk`
     *      to be *transformed*. The remainder of the raw chunk will be *skipped* and
     *      and immediately passed along through the rest of the stream following
     *      the transformed chunk.
     * 
     *      If a negative `number` is provided, the absolute value of the
     *      number will be interpreted as the number of **bytes** of the
     *      current `chunk` starting from the *end* to be transformed.
     *      The contents of the raw chunk up to the transformed bytes
     *      will be *skipped* and passed along through the rest of the stream
     *      before the transformed chunk.
     * 
     *    - A {@link ChunkHandlerFunction.ResultDetails ResultDetails} object specifying
     *      how the chunk to be transformed should be produced. Any of the 
     *      bytes in the raw chunk that were not specified to be transformed
     *      will be *skipped* and passed along through the rest of the stream,
     *      maintaining the order from the stream with the transformed chunk.
     * 
     *    Returning `undefined` or nothing at all has the same
     *    effect as returning `true`.
     * 
     *    The filter function may also return a {@link Promise} to perform
     *    asynchronous work, in which case, the handler function will
     *    automatically be `await`ed.
     * 
     * @see     {@link ChunkFilterFunction}
     * @see     {@link HandlerOptions.chunkHandler The `chunkHandler` option}
     * 
     * @group   Function Types
     */
    export type ChunkHandlerFunction <ContentsT extends Contents = Contents> = (
        /**
         * The contents of the raw chunk received from the stream
         * currently being processed as a `string` or {@link Buffer}.
         * 
         * The type of the `contents` is determined by the
         * {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
         * {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
         * and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
         * options.
         */
        chunk: ContentsT,
        /**
         * {@link ChunkDetails Details} about the `chunk` being processed.
         */
        details: ChunkDetails
    ) => ChunkHandlerFunction.Result;
    /**
     * @inheritdoc ChunkHandlerFunction:type
     * @group Function Types
     */
    export namespace ChunkHandlerFunction {

        /* Return Types */

        /**
         * An interface specifying how a chunk to be transformed
         * should be produced from a raw chunk.
         * 
         * Any of the bytes in the raw chunk that were not specified to be transformed
         * will be *skipped* and passed along through the rest of the stream,
         * maintaining the order from the stream with the transformed chunk.
         * 
         * > [!IMPORTANT]
         * > *Skipping* a chunk will cause it to be passed
         * > along through the stream *unmodified*, and it does **not**
         * > completely discard the chunk or cause it to be omitted from
         * > the output file.
         * 
         * @see     {@link Result}
         * @group   Return Types
         */
        export interface ResultDetails {

            /**
             * The index of the *first byte* (inclusive)
             * of the chunk to be transformed.
             * 
             * Any of the bytes of the raw chunk up to `start`
             * will either be *buffered* for future chunks or *skipped*
             * and passed along through the rest of the stream,
             * depending on the value of {@link bufferBeforeStart}.
             * 
             * Defaults to `0`, meaning the transformed chunk will
             * start at the beginning of the raw chunk received
             * from the stream.
             * 
             * @default 0
             * 
             * @see {@link end}
             * @see {@link bufferBeforeStart}
             */
            start?: number;
            /**
             * Indicates if any bytes up to (but not including) `start`
             * should be *buffered* for use in future chunks.
             * 
             * When `false`, all of the bytes up to `start` will
             * be *skipped* and passed along through the rest of the stream.
             * 
             * @default false
             * 
             * @see {@link start}
             * @see {@link bufferAfterEnd}
             */
            bufferBeforeStart?: boolean;
            
            /**
             * The index of the *last byte* (inclusive)
             * of the chunk to be transformed.
             * 
             * Any of the bytes of the raw chunk after `end`
             * will either be *buffered* for future chunks or *skipped*
             * and passed along through the rest of the stream,
             * depending on the value of {@link bufferAfterEnd}.
             * 
             * Defaults to one less than the length of the chunk, meaning
             * that the transformed chunk will end at the
             * end of the raw chunk received from the stream.
             * 
             * @see {@link start}
             * @see {@link bufferAfterEnd}
             */
            end?: number;
            /**
             * Indicates if any bytes after (and including) `end`
             * should be *buffered* for use in future chunks.
             * 
             * When `false`, all of the bytes after `end` will
             * be *skipped* and passed along through the rest of the stream.
             * 
             * @default false
             * 
             * @see {@link end}
             * @see {@link bufferBeforeStart}
             */
            bufferAfterEnd?: boolean;

        }

        /**
         * A union type comprised of the types that may be
         * returned from a *synchronous* {@link ChunkHandlerFunction chunk handler function}.
         * 
         * The handler function may return one of several types of values
         * to determine how the chunk being tranformed should be produced:
         * 
         * - A `boolean` where `true` indicates that the entire `chunk` should
         *   be transformed as-is, while `false` indicates that the entire `chunk`
         *   should be *skipped* and immediately passed along through the
         *   rest of the stream.
         * 
         * - A `number` representing the number of **bytes** of the current `chunk`
         *   to be *transformed*. The remainder of the raw chunk will be *skipped* and
         *   and immediately passed along through the rest of the stream following
         *   the transformed chunk.
         * 
         *   If a negative `number` is provided, the absolute value of the
         *   number will be interpreted as the number of **bytes** of the
         *   current `chunk` starting from the *end* to be transformed.
         *   The contents of the raw chunk up to the transformed bytes
         *   will be *skipped* and passed along through the rest of the stream
         *   before the transformed chunk.
         * 
         * - A {@link ResultDetails ResultDetails} object specifying
         *   how the chunk to be transformed should be produced. Any of the 
         *   bytes in the raw chunk that were not specified to be transformed
         *   will be *skipped* and passed along through the rest of the stream,
         *   maintaining the order from the stream with the transformed chunk.
         * 
         * Returning `undefined` or nothing at all has the same
         * effect as returning `true`.
         * 
         * > [!IMPORTANT]
         * > *Skipping* a chunk will cause it to be passed
         * > along through the stream *unmodified*, and it does **not**
         * > completely discard the chunk or cause it to be omitted from
         * > the output file.
         * 
         * > [!TIP]
         * > The asynchronous counterpart of this type whose union with
         * > this type forms {@link Result} is {@link AsyncResult}.
         * 
         * @see     {@link ResultDetails}
         * @see     {@link Result}
         * @see     {@link AsyncResult}
         * 
         * @group   Return Types
         */
        export type SyncResult = boolean | number | ResultDetails | EmptyFunctionResult;
        /**
         * A union type comprised of the types that may be
         * returned from an *asynchronous* {@link ChunkHandlerFunction chunk handler function}.
         * 
         * The handler function may return a {@link Promise} that resolves to
         * one of several types of values to determine how the chunk being
         * tranformed should be produced:
         * 
         * - A `boolean` where `true` indicates that the entire `chunk` should
         *   be transformed as-is, while `false` indicates that the entire `chunk`
         *   should be *skipped* and immediately passed along through the
         *   rest of the stream.
         * 
         * - A `number` representing the number of **bytes** of the current `chunk`
         *   to be *transformed*. The remainder of the raw chunk will be *skipped* and
         *   and immediately passed along through the rest of the stream following
         *   the transformed chunk.
         * 
         *   If a negative `number` is provided, the absolute value of the
         *   number will be interpreted as the number of **bytes** of the
         *   current `chunk` starting from the *end* to be transformed.
         *   The contents of the raw chunk up to the transformed bytes
         *   will be *skipped* and passed along through the rest of the stream
         *   before the transformed chunk.
         * 
         * - A {@link ResultDetails ResultDetails} object specifying
         *   how the chunk to be transformed should be produced. Any of the 
         *   bytes in the raw chunk that were not specified to be transformed
         *   will be *skipped* and passed along through the rest of the stream,
         *   maintaining the order from the stream with the transformed chunk.
         * 
         * Returning a Promise that resolves to `undefined` or nothing at all
         * has the same effect as returning a promise that resolves to `true`.
         * 
         * > [!IMPORTANT]
         * > *Skipping* a chunk will cause it to be passed
         * > along through the stream *unmodified*, and it does **not**
         * > completely discard the chunk or cause it to be omitted from
         * > the output file.
         * 
         * > [!TIP]
         * > The synchronous counterpart of this type whose union with
         * > this type forms {@link Result} is {@link SyncResult}.
         * 
         * @see     {@link ResultDetails}
         * @see     {@link Result}
         * @see     {@link SyncResult}
         * 
         * @group   Return Types
         */
        export type AsyncResult = Promise<SyncResult>;
        /**
         * A union type comprised of the types that may be
         * returned from a {@link ChunkHandlerFunction chunk handler function}.
         * 
         * The handler function may return one of several types of values
         * to determine how the chunk being tranformed should be produced:
         * 
         * - A `boolean` where `true` indicates that the entire `chunk` should
         *   be transformed as-is, while `false` indicates that the entire `chunk`
         *   should be *skipped* and immediately passed along through the
         *   rest of the stream.
         * 
         * - A `number` representing the number of **bytes** of the current `chunk`
         *   to be *transformed*. The remainder of the raw chunk will be *skipped* and
         *   and immediately passed along through the rest of the stream following
         *   the transformed chunk.
         * 
         *   If a negative `number` is provided, the absolute value of the
         *   number will be interpreted as the number of **bytes** of the
         *   current `chunk` starting from the *end* to be transformed.
         *   The contents of the raw chunk up to the transformed bytes
         *   will be *skipped* and passed along through the rest of the stream
         *   before the transformed chunk.
         * 
         * - A {@link ResultDetails ResultDetails} object specifying
         *   how the chunk to be transformed should be produced. Any of the 
         *   bytes in the raw chunk that were not specified to be transformed
         *   will be *skipped* and passed along through the rest of the stream,
         *   maintaining the order from the stream with the transformed chunk.
         * 
         * Returning `undefined` or nothing at all has the same
         * effect as returning `true`.
         * 
         * The handler function may also return a {@link Promise} to perform
         * asynchronous work, in which case, the handler function will
         * automatically be `await`ed.
         * 
         * > [!IMPORTANT]
         * > *Skipping* a chunk will cause it to be passed
         * > along through the stream *unmodified*, and it does **not**
         * > completely discard the chunk or cause it to be omitted from
         * > the output file.
         * 
         * > [!TIP]
         * > For only the synchronous or asynchronous return types,
         * > see {@link SyncResult} and {@link AsyncResult}.
         * 
         * @see     {@link ResultDetails}
         * @see     {@link SyncResult}
         * @see     {@link AsyncResult}
         * 
         * @group   Return Types
         */
        export type Result = SyncResult | AsyncResult;


        /* Method Interface */

        /**
         * An interface containing an optional {@link ChunkHandlerFunction}.
         * 
         * Interfaces of this type are used to ensure that TypeScript
         * displays the proper signature for the {@link chunkHandler `chunkHandler`} option.
         * 
         * @template ContentsT  The {@link Contents} type being used to represent the contents
         *                      of the current file from the Gulp stream being transformed.
         */
        export interface MethodInterface <ContentsT extends Contents = Contents> {

            /**
             * A handler function responsible for producing the chunks of data
             * to be transformed when working in {@link SrcOptions.buffer *Streaming Mode*}.
             * 
             * > [!NOTE]
             * > The handler function will only be invoked when working
             * > in {@link SrcOptions.buffer *Streaming Mode*} and will be
             * > called for **each raw chunk** received from the Gulp stream being processed.
             * 
             * > [!IMPORTANT]
             * > *Skipping* a chunk will cause it to be passed
             * > along through the stream *unmodified*, and it does **not**
             * > completely discard the chunk or cause it to be omitted from
             * > the output file.
             * 
             * > [!TIP]
             * > For a filter function used to filter out chunks from the Gulp stream
             * > from being transformed, see the
             * > {@link ChunkFilterFunction.MethodInterface.chunkFilter `chunkFilter`} option.
             * 
             * @param chunk
             *    The contents of the chunk being evaluated as a `string` or {@link Buffer}.
             * 
             *    The type of the `contents` is determined by the
             *    {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
             *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
             *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
             *    options.
             * 
             * @param details
             *    {@link ChunkDetails Details} about the chunk being evaluated.
             * 
             * @returns
             *    The handler function can return one of several types of values
             *    to determine how the chunk being tranformed should be produced:
             *              
             *    - A `boolean` where `true` indicates that the entire `chunk` should
             *      be transformed as-is, while `false` indicates that the entire `chunk`
             *      should be *skipped* and immediately passed along through the
             *      rest of the stream.
             * 
             *    - A `number` representing the number of **bytes** of the current `chunk`
             *      to be *transformed*. The remainder of the raw chunk will be *skipped* and
             *      and immediately passed along through the rest of the stream following
             *      the transformed chunk.
             * 
             *      If a negative `number` is provided, the absolute value of the
             *      number will be interpreted as the number of **bytes** of the
             *      current `chunk` starting from the *end* to be transformed.
             *      The contents of the raw chunk up to the transformed bytes
             *      will be *skipped* and passed along through the rest of the stream
             *      before the transformed chunk.
             * 
             *    - A {@link ChunkHandlerFunction.ResultDetails ResultDetails} object specifying
             *      how the chunk to be transformed should be produced. Any of the 
             *      bytes in the raw chunk that were not specified to be transformed
             *      will be *skipped* and passed along through the rest of the stream,
             *      maintaining the order from the stream with the transformed chunk.
             * 
             *    Returning `undefined` or nothing at all has the same
             *    effect as returning `true`.
             * 
             *    The filter function may also return a {@link Promise} to perform
             *    asynchronous work, in which case, the handler function will
             *    automatically be `await`ed.
             * 
             * @see     {@link ChunkFilterFunction.MethodInterface.chunkFilter `chunkFilter`}
             * @group   File Content Streaming
             */
            chunkHandler? (
                /**
                 * The contents of the raw chunk received from the stream
                 * currently being processed as a `string` or {@link Buffer}.
                 * 
                 * The type of the `contents` is determined by the
                 * {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`), the
                 * {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
                 * and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
                 * options.
                 */
                chunk: ContentsT,
                /**
                 * {@link ChunkDetails Details} about the `chunk` being processed.
                 */
                details: ChunkDetails
            ): Result;

        }

    }


    /* Miscellaneous Types */

    /**
     * An enumeration type defining the different options
     * for producing the chunks of data when working 
     * with {@link SrcOptions.buffer file streams}.
     */
    export enum ChunkBehavior {

        /**
         * The default chunking behavior employed by Node,
         * which produces chunks of a fixed size
         * (except for the final chunk).
         */
        DEFAULT = 'default',
        
        /**
         * Produces chunks whose size fits within the
         * {@link LengthOptions specified range}.
         * 
         * @see {@link LengthOptions}
         */
        REQUIRE_SIZE = 'require-size',
        
        /**
         * Produces chunks containing the
         * {@link ContentOptions specified contents}.
         * 
         * @see {@link ContentOptions}
         */
        REQUIRE_CONTENTS = 'require-contents',

        /**
         * Produces chunks using the
         * {@link HandlerOptions.chunkHandler specified handler function}.
         * 
         * {@link HandlerOptions}
         */
        USE_HANDLER = 'use-handler',

        /**
         * Buffer all of the chunks produced by the Gulp stream
         * into memory, allowing the full file contents to
         * be processed all at once.
         * 
         * Note that in most cases, it usually makes more
         * sense to use {@link SrcOptions.buffer *Buffer Mode*}
         * rather than use this option.
         * 
         * If needed, the {@link BufferingOptions.maxChunkBufferSize `maxChunkBufferSize`}
         * option can be used to limit the total size of the buffered chunks.
         * 
         * {@link BufferingOptions}
         */
        BUFFER_CONTENTS = 'buffer-contents'

    }

}


// Group Option Interfaces

/**
 * Options that can be applied to transformations
 * that *inject* data into the contents of one or more
 * files passing through the Gulp stream.
 * 
 * These options can be applied to the following transformations:
 * - {@link core.prepend `prepend()`}
 * - {@link core.append `append()`}
 * - {@link core.wrapContents `wrapContents()`}
 * 
 * See {@link InsertionOptions}, {@link ReplacementOptions},
 * and {@link TransformerOptions} for the options that can
 * be passed to the other transformation functions.
 * 
 * @template ContentTypeT   The type of the {@link BaseOptions.BasicOptions.contentType `contentType`}
 *                          property.
 * 
 *                          The available options are determined by the value of this type parameter.
 * 
 * @see                     {@link InsertionOptions}
 * @see                     {@link ReplacementOptions}
 * @see                     {@link TransformerOptions}
 * 
 * @category                Group Options
 */
export type InjectionOptions <
    ContentTypeT extends ContentType.OptionValue | undefined = undefined,
    ContentsT extends Contents.BaseContents<Contents<ContentTypeT>> = Contents.BaseContents<Contents<ContentTypeT>>
> = BaseOptions<BaseOptions & { contentType?: ContentTypeT }>;

/**
 * Options that can be applied to transformations
 * that *insert* data into the contents of one or more
 * files passing through the Gulp stream.
 * 
 * These options can be applied to the following transformations:
 * - {@link core.insertBefore `insertBefore()`}
 * - {@link core.insertAfter `insertAfter()`}
 * - {@link core.wrapSelection `wrapSelection()`}
 * 
 * See {@link InjectionOptions}, {@link ReplacementOptions},
 * and {@link TransformerOptions} for the options that can
 * be passed to the other transformation functions.
 * 
 * @template ContentTypeT   The type of the {@link InsertionOptions.contentType `contentType`}
 *                          property.
 * 
 *                          The available options are determined by the value of this type parameter.
 * 
 * @template ContentsT      The {@link Contents} type being used to represent the contents
 *                          of the current `file` from the Gulp stream being transformed.
 * 
 * @template TargetT        The type of the {@link MatchTarget} being used
 *                          to match segments within the contents of files.
 * 
 * @see                     {@link InjectionOptions}
 * @see                     {@link ReplacementOptions}
 * @see                     {@link TransformerOptions}
 * 
 * @category                Group Options
 */
export type InsertionOptions <
    ContentTypeT extends ContentType.OptionValue | undefined = undefined,
    ContentsT extends Contents.BaseContents<Contents<ContentTypeT>> = Contents.BaseContents<Contents<ContentTypeT>>,
    TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>,
    ChunkBehaviorT extends StreamingOptions.ChunkBehavior | undefined = StreamingOptions.ChunkBehavior | undefined
> = (
    SearchOptions<
        ContentsT,
        TargetT,
        SearchOptions<ContentsT, TargetT> & StreamingOptions<ContentsT, ChunkBehaviorT> & { contentType?: ContentTypeT }
    >
    & StreamingOptions<
        ContentsT,
        ChunkBehaviorT
    >
);

/**
 * Options that can be applied to transformations
 * that *replace* data in the contents of one or more
 * files passing through the Gulp stream.
 * 
 * These options can currently only be applied to the
 * {@link core.replace `replace()`} transformation.
 * 
 * See {@link InjectionOptions}, {@link InsertionOptions},
 * and {@link TransformerOptions} for the options that can
 * be passed to the other transformation functions.
 * 
 * @template ContentTypeT   The type of the {@link InsertionOptions.contentType `contentType`}
 *                          property.
 * 
 *                          The available options are determined by the value of this type parameter.
 * 
 * @template ContentsT      The {@link Contents} type being used to represent the contents
 *                          of the current `file` from the Gulp stream being transformed.
 * 
 * @template TargetT        The type of the {@link MatchTarget} being used
 *                          to match segments within the contents of files.
 * 
 * @see                     {@link InjectionOptions}
 * @see                     {@link InsertionOptions}
 * @see                     {@link TransformerOptions}
 * 
 * @category                Group Options
 */
export type ReplacementOptions <
    ContentTypeT extends ContentType.OptionValue | undefined = undefined,
    ContentsT extends Contents.BaseContents<Contents<ContentTypeT>> = Contents.BaseContents<Contents<ContentTypeT>>,
    TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>,
    ChunkBehaviorT extends StreamingOptions.ChunkBehavior | undefined = StreamingOptions.ChunkBehavior | undefined
> = (
    SearchOptions<
        ContentsT,
        TargetT,
        SearchOptions<ContentsT, TargetT> & StreamingOptions<ContentsT, ChunkBehaviorT> & { contentType?: ContentTypeT }
    >
    & StreamingOptions<ContentsT, ChunkBehaviorT>
);

/**
 * Options that can be applied to transformations
 * that *transform* data in the contents of one or more
 * files passing through the Gulp stream.
 * 
 * These options can currently only be applied to the
 * {@link core.transform `transform()`} transformation.
 * 
 * See {@link InjectionOptions}, {@link InsertionOptions},
 * and {@link ReplacementOptions} for the options that can
 * be passed to the other transformation functions.
 * 
 * @template ContentTypeT   The type of the {@link InsertionOptions.contentType `contentType`}
 *                          property.
 * 
 *                          The available options are determined by the value of this type parameter.
 * 
 * @template ContentsT      The {@link Contents} type being used to represent the contents
 *                          of the current `file` from the Gulp stream being transformed.
 * 
 * @see                     {@link InjectionOptions}
 * @see                     {@link InsertionOptions}
 * @see                     {@link ReplacementOptions}
 * 
 * @category                Group Options
 */
export type TransformerOptions <
    ContentTypeT extends ContentType.OptionValue | undefined = undefined,
    ContentsT extends Contents.BaseContents<Contents<ContentTypeT>> = Contents.BaseContents<Contents<ContentTypeT>>,
    ChunkBehaviorT extends StreamingOptions.ChunkBehavior | undefined = StreamingOptions.ChunkBehavior
> = (
    BaseOptions<
        BaseOptions & StreamingOptions<ContentsT, ChunkBehaviorT> & { contentType?: ContentTypeT }
    >
    & StreamingOptions<ContentsT, ChunkBehaviorT>
);


// Aggregate Options

/**
 * A union type representing the options that can be applied
 * to the various types of transformations.
 * 
 * See {@link AllTransformationOptions} for an *intersection* type
 * containing all of the possible transformation options.
 * 
 * @template ContentTypeT   The type of the {@link InsertionOptions.contentType `contentType`}
 *                          property.
 * 
 *                          The available options are determined by the value of this type parameter.
 * 
 * @template ContentsT      The {@link Contents} type being used to represent the contents
 *                          of the current `file` from the Gulp stream being transformed.
 * 
 * @template TargetT        The type of the {@link MatchTarget} being used
 *                          to match segments within the contents of files.
 * 
 * @see                     {@link InjectionOptions}
 * @see                     {@link InsertionOptions}
 * @see                     {@link ReplacementOptions}
 * @see                     {@link TransformerOptions}
 * @see                     {@link AllTransformationOptions}
 * 
 * @category Aggregate Options
 */
export type TransformationOptions <
    ContentTypeT extends ContentType.OptionValue | undefined = undefined,
    ContentsT extends Contents.BaseContents<Contents<ContentTypeT>> = Contents.BaseContents<Contents<ContentTypeT>>,
    TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>,
    ChunkBehaviorT extends StreamingOptions.ChunkBehavior | undefined = StreamingOptions.ChunkBehavior
> = (
      InjectionOptions<ContentTypeT, ContentsT>
    | InsertionOptions<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT>
    | ReplacementOptions<ContentTypeT, ContentsT, TargetT, ChunkBehaviorT>
    | TransformerOptions<ContentTypeT, ContentsT, ChunkBehaviorT>
);

/**
 * An intersection type containing all of the possible options
 * that can be applied to the various types of transformations.
 * 
 * See {@link TransformationOptions} for a *union* type
 * of the different transformation options.
 * 
 * @see                     {@link InjectionOptions}
 * @see                     {@link InsertionOptions}
 * @see                     {@link ReplacementOptions}
 * @see                     {@link TransformerOptions}
 * @see                     {@link TransformationOptions}
 * 
 * @category Aggregate Options
 */
export interface AllTransformationOptions
    extends SearchOptions.AllOptions,
            StreamingOptions.AllOptions {}
/**
 * @inheritdoc AllTransformationOptions
 * @category Aggregate Options
 */
export namespace AllTransformationOptions {

    export const OPTION_NAMES = ([] as (keyof AllTransformationOptions)[]).concat(
        SearchOptions.AllOptions.OPTION_NAMES,
        StreamingOptions.AllOptions.OPTION_NAMES
    );

}


/* Transformation Events */

/**
 * An enumeration defining the {@link TransformationEventName names}
 * of all of the *Transformation Events* that can be emitted
 * by transformation functions.
 * 
 * In general, Transformation Events will always be emitted
 * in the following order:
 * 
 * 1. {@link TRANSFORMATION_START}
 * 2. {@link BEFORE_FILE_TRANSFORMATION}
 * 3. {@link BEFORE_MATCH_TRANSFORMATION}
 * 4. {@link AFTER_MATCH_TRANSFORMATION}
 * 5. {@link AFTER_FILE_TRANSFORMATION}
 * 6. {@link TRANSFORMATION_END}
 * 
 * > [!IMPORTANT]
 * > Only the {@link TRANSFORMATION_START} event is guaranteed to be emitted
 * > for a given transformation function. All other events may or may
 * > not be emitted depending on the specified options and files passing
 * > through the Gulp stream.
 * 
 * @see             {@link TransformationEventName}
 * 
 * @category        Transformation Events
 * @sortStrategy    source-order
 */
export enum TransformationEvent {

    /**
     * An event emitted before a transformation function first
     * begins operating on a Gulp stream.
     * 
     * The {@link TransformationTransformationEventHandler event handler}
     * is passed the {@link TransformationName name}
     * of the transformation function that is starting.
     * 
     * @event
     * @see {@link TRANSFORMATION_END}
     */    
    TRANSFORMATION_START = 'transformationStart',

    /**
     * An event emitted before a transformation function first
     * begins operating on a file from a Gulp stream.
     * 
     * The {@link FileTransformationEventHandler event handler} is passed several arguments, including:
     * 
     * - The {@link TransformationName name} of the transformation function.
     * 
     * - The file being transformed.
     * 
     * - The contents of the file or chunk being transformed, formatted according
     *   to the specified options.
     * 
     * - Details about the current {@link ChunkDetails chunk} being transformed, if applicable.
     * 
     * > [!IMPORTANT]
     * > This event is emitted *after* any {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     * > has been run and only if the filter function specifies that the file can be transformed.
     * 
     * @event
     * @see {@link AFTER_FILE_TRANSFORMATION}
     * @see {@link BEFORE_MATCH_TRANSFORMATION}
     */
    BEFORE_FILE_TRANSFORMATION = 'beforeFileTransformation',

    /**
     * An event emitted before a transformation function first
     * begins operating on a matching sequence of characters
     * or bytes in the contents of a file from a Gulp stream.
     * 
     * The {@link MatchTransformationEventHandler event handler} is passed several arguments, including:
     * 
     * - The {@link TransformationName name} of the transformation function.
     * 
     * - {@link MatchDetails Details} about the matching sequence of
     *   characters or bytes being transformed.
     * 
     * - The {@link MatchTarget match target} that matched the sequence
     *   of characters or bytes being transformed.
     * 
     * - The file containing the matching data being transformed.
     * 
     * - The contents of the file or chunk being transformed, formatted according
     *   to the specified options.
     * 
     * - Details about the current {@link ChunkDetails chunk} being transformed, if applicable.
     * 
     * > [!IMPORTANT]
     * > This event is emitted *after* any {@link SearchOptions.BasicOptions.matchFilter `matchFilter`}
     * > has been run and only if the filter function specifies that the match can be transformed.
     * 
     * @event
     * @see {@link AFTER_MATCH_TRANSFORMATION}
     * @see {@link BEFORE_FILE_TRANSFORMATION}
     */
    BEFORE_MATCH_TRANSFORMATION = 'beforeMatchTransformation',
    
    /**
     * An event emitted after a transformation function
     * finishes operating on a matching sequence of characters
     * or bytes in the contents of a file from a Gulp stream.
     * 
     * The {@link MatchTransformationEventHandler event handler} is passed several arguments, including:
     * 
     * - The {@link TransformationName name} of the transformation function.
     * 
     * - {@link MatchDetails Details} about the matching sequence of
     *   characters or bytes that was transformed.
     * 
     * - The {@link MatchTarget match target} that matched the sequence
     *   of characters or bytes that was transformed.
     * 
     * - The file containing the transformed matching data.
     * 
     * - The contents of the file or chunk that was transformed,
     *   formatted according to the specified options.
     * 
     * - Details about the transformed {@link ChunkDetails chunk}, if applicable.
     * 
     * > [!IMPORTANT]
     * > If a {@link SearchOptions.BasicOptions.matchFilter `matchFilter`}
     * > has been specified that filters out a matching sequence of characters
     * > or bytes, this event will **not** be emitted for that match.
     * 
     * @event
     * @see {@link BEFORE_MATCH_TRANSFORMATION}
     * @see {@link AFTER_FILE_TRANSFORMATION}
     */
    AFTER_MATCH_TRANSFORMATION = 'afterMatchTransformation',

    /**
     * An event emitted after a transformation function
     * finishes operating on a file from a Gulp stream.
     * 
     * The {@link FileTransformationEventHandler event handler} is passed several arguments, including:
     * 
     * - The {@link TransformationName name} of the transformation function.
     * 
     * - The file that was transformed.
     * 
     * - The transformed contents of the file, formatted according
     *   to the specified options.
     * 
     * - Details about the current {@link ChunkDetails chunk} that
     *   was transformed, if applicable.
     * 
     * > [!IMPORTANT]
     * > If a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     * > has been specified that filters out a file, this event
     * > will **not** be emitted for that file.
     * 
     * @event
     * @see {@link BEFORE_FILE_TRANSFORMATION}
     * @see {@link AFTER_MATCH_TRANSFORMATION}
     */
    AFTER_FILE_TRANSFORMATION = 'afterFileTransformation',
    
    /**
     * An event emitted after a transformation function
     * finishes operating on a Gulp stream.
     * 
     * The {@link TransformationTransformationEventHandler event handler}
     * is passed the {@link TransformationName name}
     * of the transformation function that has finished.
     * 
     * > [!IMPORTANT] This event is only emitted if the transformation function
     * > was *successful*.
     * >
     * > If an error is thrown, this event will **not** be emitted for the transformation.
     * 
     * @event
     * @see {@link TRANSFORMATION_START}
     */    
    TRANSFORMATION_END = 'transformationEnd'

}

/**
 * A union of the different {@link TransformationEvent Transformation Events}
 * that can occur, along with their `string` names.
 * 
 * In other words, `TransformationEventName` accepts both the
 * {@link TransformationEvent} enumeration constants,
 * as well as the `string` values they correspond to.
 * 
 * @see         {@link TransformationEvent}
 * @category    Transformation Events
 */
export type TransformationEventName = TransformationEvent | `${TransformationEvent}`;


// Event Handler Functions

/**
 * A handler function that can be used to listen for and
 * respond to {@link TransformationEvent.TRANSFORMATION_START TRANSFORMATION_START}
 * and {@link TransformationEvent.TRANSFORMATION_END TRANSFORMATION_END} events.
 * 
 * @template TransformationT    The type of the `transformation` argument.
 * 
 * @param transformation        The {@link TransformationName name} of the transformation
 *                              that is starting or ending.
 * 
 * @see                         {@link FileTransformationEventHandler}
 * @see                         {@link MatchTransformationEventHandler}
 * 
 * @category                    Transformation Event Handlers
 */
export type TransformationTransformationEventHandler <TransformationT extends TransformationName = TransformationName> = (
    /**
     * The {@link TransformationName name} of the transformation
     * that is starting or ending.
     */
    transformation: TransformationT
) => void;

/**
 * A handler function that can be used to listen for and
 * respond to {@link TransformationEvent.BEFORE_FILE_TRANSFORMATION BEFORE_FILE_TRANSFORMATION}
 * and {@link TransformationEvent.AFTER_FILE_TRANSFORMATION AFTER_FILE_TRANSFORMATION} events.
 * 
 * @template TransformationT    The type of the `transformation` argument.
 * 
 * @param transformation        The {@link TransformationName name} of the transformation
 *                              currently being performed.
 * 
 * @param file                  A {@link Vinyl} object representing the file
 *                              in the Gulp stream currently being transformed.
 * 
 * @param contents              The {@link Contents contents} of the current `file`
 *                              being transformed.
 * 
 * @param chunk                 {@link ChunkDetails Details} about the current chunk
 *                              from `file` being processed, if applicable.
 * 
 * @see                         {@link TransformationTransformationEventHandler}
 * @see                         {@link MatchTransformationEventHandler}
 * 
 * @category                    Transformation Event Handlers
 */
export type FileTransformationEventHandler <TransformationT extends TransformationName = TransformationName> = (
    /**
     * The {@link TransformationName name} of the transformation
     * that is starting or ending.
     */
    transformation: TransformationT,
    /**
     * A {@link Vinyl} object representing the file
     * in the Gulp stream currently being transformed.
     */
    file: Vinyl,
    /**
     * The {@link Contents contents} of the current `file`
     * being transformed.
     */
    contents: Contents,
    /**
     * {@link ChunkDetails Details} about the current chunk
     * from `file` being processed, if applicable.
     */
    chunk?: ChunkDetails
) => void;

/**
 * A handler function that can be used to listen for and
 * respond to {@link TransformationEvent.BEFORE_MATCH_TRANSFORMATION BEFORE_MATCH_TRANSFORMATION}
 * and {@link TransformationEvent.AFTER_MATCH_TRANSFORMATION AFTER_MATCH_TRANSFORMATION} events.
 * 
 * @template TransformationT    The type of the `transformation` argument.
 * 
 * @param transformation        The {@link TransformationName name} of the transformation
 *                              currently being performed.
 * 
 * @param match                 {@link MatchDetails Details} about the matching sequence
 *                              of characters or bytes from the current `file` being transformed.
 * 
 * @param target                The {@link MatchTarget match target} that matched the sequence
 *                              of characters or bytes in the current `file`.
 * 
 * @param file                  A {@link Vinyl} object representing the file
 *                              in the Gulp stream currently being transformed.
 * 
 * @param contents              The {@link Contents contents} of the current `file`
 *                              being transformed.
 * 
 * @param chunk                 {@link ChunkDetails Details} about the current chunk
 *                              from `file` being processed, if applicable.
 * 
 * @see                         {@link TransformationTransformationEventHandler}
 * @see                         {@link FileTransformationEventHandler}
 * 
 * @category                    Transformation Event Handlers
 */
export type MatchTransformationEventHandler <
    TransformationT extends TransformationName = TransformationName,
    ContentsT extends Contents = Contents
> = (
    /**
     * The {@link TransformationName name} of the transformation
     * that is starting or ending.
     */
    transformation: TransformationT,
    /**
     * {@link MatchDetails Details} about the matching sequence
     * of characters or bytes from the current `file` being transformed.
     */
    match: MatchDetails<ContentsT>,
    /**
     * The {@link MatchTarget match target} that matched the sequence
     * of characters or bytes in the current `file`.
     */
    target: MatchTarget<ContentsT>,
    /**
     * A {@link Vinyl} object representing the file
     * in the Gulp stream currently being transformed.
     */
    file: Vinyl,
    /**
     * The {@link Contents contents} of the current `file`
     * being transformed.
     */
    contents: Contents,
    /**
     * {@link ChunkDetails Details} about the current chunk
     * from `file` being processed, if applicable.
     */
    chunk?: ChunkDetails
) => void;

/**
 * An Event Map of {@link TransformationEvent Transformation Events}
 * to an array containing the arguments of the
 * corresponding event handler function.
 * 
 * @see         {@link TransformationEvent}
 * @see         {@link TransformationEventName}
 * @see         {@link TransformationTransformationEventHandler}
 * @see         {@link FileTransformationEventHandler}
 * @see         {@link MatchTransformationEventHandler}
 * 
 * @category    Transformation Event Handlers
 */
export type TransformationEventMap <TransformationT extends TransformationName = TransformationName> = {
    [E in TransformationEventName]: (
        E extends (TransformationEvent.TRANSFORMATION_START | TransformationEvent.TRANSFORMATION_END | `${TransformationEvent.TRANSFORMATION_START | TransformationEvent.TRANSFORMATION_END}`)
            ? Parameters<TransformationTransformationEventHandler<TransformationT>>
            : E extends (TransformationEvent.BEFORE_FILE_TRANSFORMATION | TransformationEvent.AFTER_FILE_TRANSFORMATION | `${TransformationEvent.BEFORE_FILE_TRANSFORMATION | TransformationEvent.AFTER_FILE_TRANSFORMATION}`)
                ? Parameters<FileTransformationEventHandler<TransformationT>>
                : E extends (TransformationEvent.BEFORE_MATCH_TRANSFORMATION | TransformationEvent.AFTER_MATCH_TRANSFORMATION | `${TransformationEvent.BEFORE_MATCH_TRANSFORMATION | TransformationEvent.AFTER_MATCH_TRANSFORMATION}`)
                    ? Parameters<MatchTransformationEventHandler<TransformationT>>
                    : never
    )
};


// Event Emitters

/**
 * @inheritdoc TransformationEventEmitter:class
 * @category Transformation Event Emitters
 */
export interface TransformationEventEmitter <TransformationT extends TransformationName = TransformationName>
    extends EventEmitter<TransformationEventMap<TransformationT>>
{

    // emit <K> (
    //     eventName: K,
    //     ...args: K extends TransformationEventName
    //         ? TransformationEventMap<TransformationT>[K]
    //         : never
    // ): boolean;

}
/**
 * A *{@link TransformationEvent Transformation Event} Emitter* capable
 * of {@link EventEmitter emitting events} at various stages of
 * the process of performing a transformation on the contents 
 * of a file passing through a Gulp stream.
 * 
 * As with the base {@link EventEmitter}, the `TransformationEventEmitter`
 * can be used as both an interface and as class.
 * 
 * > [!IMPORTANT]
 * > When using the `TransformationEventEmitter` *class*,
 * > all events emitted using the {@link emit `emit()`} method 
 * > will *also* be emitted on the {@link pluginEvents Plugin Event Emitter}.
 * 
 * @category Transformation Event Emitters
 */
export class TransformationEventEmitter <TransformationT extends TransformationName = TransformationName>
    extends EventEmitter<TransformationEventMap<TransformationT>>
    implements TransformationEventEmitter<TransformationT>
{

    /**
     * Construct a new `TransformationEventEmitter`.
     * 
     * @param options   {@link TransformationEventEmitter.EventEmitterOptions Options} that can be used
     *                  to customize the behavior of the transformation event emitter.
     */
    constructor ( options?: TransformationEventEmitter.EventEmitterOptions ) {

        super(options);

    }

    /**
     * Emit an event named `eventName` and synchronously call each of the listeners
     * registered for the event, in the order they were registered,
     * passing the supplied `args` to each.
     * 
     * > [!IMPORTANT]
     * > If this method is invoked on any `TransformationEventEmitter` instance
     * > other than the {@link pluginEvents Plugin Event Emitter}, the specified
     * > event and supplied arguments will automatically be emitted on the
     * > Plugin Event Emitter as well.
     * 
     * @param eventName     A `string` containing the name of the event being emitted.
     * 
     * @param args          Arguments to be passed to each of the registered listener functions.
     * 
     * @returns             `true` if at least one listener received the emitted event
     *                      or `false` if no listeners are currently registered for
     *                      the emitted event.
     * 
     * @see                 {@link https://nodejs.org/api/events.html#emitteremiteventname-args | NPM Documentation}
     * @override
     */
    emit <K> (
        eventName: K,
        ...args: K extends TransformationEventName
            ? TransformationEventMap<TransformationT>[K]
            : never
    ): boolean {
        
        const result = super.emit(eventName, ...args);

        if (this !== pluginEvents)
            pluginEvents.emit(eventName, ...args);

        return result;

    }

}
/**
 * @inheritdoc TransformationEventEmitter:class
 * @category Transformation Event Emitters
 */
export namespace TransformationEventEmitter {

    /**
     * Options that can be set during the construction of
     * {@link TransformationEventEmitter} objects to customize their behavior.
     * 
     * This interface is effectively a copy of the non-exported `EventEmitterOptions`
     * from the {@link https://nodejs.org/api/events.html | `node:events`} module.
     * 
     * @see {@link https://nodejs.org/api/events.html#class-eventemitter | NPM Documentation}
     */
    export interface EventEmitterOptions {

        /**
         * Enables {@link https://nodejs.org/api/events.html#capture-rejections-of-promises automatic capturing of promise rejection}.
         * 
         * @default false
         */
        captureRejections?: boolean | undefined;

    }

}

/**
 * The {@link TransformationEventEmitter} responsible for
 * emitting events for the entire plugin.
 * 
 * > [!IMPORTANT]
 * > In general, you should not have to emit events
 * > on this object directly, as any call to the 
 * > {@link TransformationEventEmitter.emit `emit()`} method on
 * > any other `TrasformationEventEmitter` will automatically emit
 * > the event on this object as well.
 * 
 * @category Transformation Event Emitters
 */
export const pluginEvents = new TransformationEventEmitter();


export interface _typeImports {

    BaseOptions: BaseOptions;
    SearchOptions: SearchOptions;

}