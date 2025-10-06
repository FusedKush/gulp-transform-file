/**
 * Common private types and helper functions that are
 * dependent on other common first-party modules.
 * 
 * See `public-dependent` and `common-dependent` for common
 * *private* types and helper functions that are dependent
 * on other common first-party modules.
 * 
 * See `private-standalone` for common private types and
 * helper functions that are **not** dependent on other
 * common first-party modules.
 * 
 * **This module is only intended to be used internally.**
 * Third-party code should **never** directly import
 * this module or any of its exported members.
 */
declare module "./private-dependent.js";

import { type Transform } from "node:stream";
import { type newTransformStream, type processTransformedData } from "../internal/utils.js";
import { type newGulpTransformationStream } from "../internal/core.js";
import { promisify, type Promisable } from "./private-standalone.js";
// import { type Contents, type ContentType, BaseOptions, MatchTarget } from "./public-dependent.js";
import type { ChunkDetails, DataType, TransformationName } from "./public-standalone.js";
import { assertIsContentType, TransformationTypeError, type TransformationError } from "./common-dependent.js";
import type Vinyl from "vinyl";




/**
 * A handler function responsible for processing each
 * chunk of data passing through a {@link Transform} stream.
 * 
 * The handler function is nearly identical to the
 * {@link Transform.prototype._transform `transform()`} method
 * specified in the {@link Transform} constructor, with the exception
 * of simply returning the transformed chunk or throwing 
 * any errors rather than passing the result or error to a
 * callback function.
 * 
 * Handler functions of this type are primarily passed
 * to the {@link newTransformStream `newTransformStream()`}
 * and {@link newGulpTransformationStream `newGulpTransformationStream()`} functions.
 * 
 * @template ChunkT             The type of the `chunk` argument.
 * 
 * @template ChunkEncodingT     The type of the `encoding` argument, which is automatically
 *                              inferred from the `ChunkT` argument.
 * 
 * @returns                     The handler function should return the transformed chunk.
 * 
 *                              Returning `null` indicates that the current `chunk` should
 *                              be *discarded* and will not be sent forward through the stream.
 * 
 *                              The handler function can also return a promise in order to
 *                              perform asynchronous work, in which case the handler
 *                              will automatically be `await`ed.
 * 
 *                              Note that returning `undefined` or nothing at all
 *                              is **not** supported, which was done to prevent the handler
 *                              functions from accidentially discarding the chunk because
 *                              it simply forgot to return something.
 * 
 * @see                         {@link newTransformStream `newTransformStream()`}
 * @see                         {@link InternalTransformationFunction}
 * @see                         {@link InternalTransformationHandler}
 * @see                         {@link Transform.prototype._transform `transform()`}
 * 
 * @internal
 */
export type TransformStreamHandler <
    ChunkT = any,
    ChunkEncodingT extends BufferEncoding | "buffer" | undefined = (
        ChunkT extends string
            ? BufferEncoding
            : ChunkT extends Buffer
                ? "buffer"
                : undefined
    )
> = (
    /**
     * The contents of the current chunk in the stream being processed.
     */
    chunk: ChunkT,
    /**
     * The value of this argument is based on the
     * type of the `chunk` argument:
     * 
     * - If `chunk` is a `string`, this value contains
     *   the {@link BufferEncoding character encoding}
     *   of the `string`.
     * 
     * - If `chunk` is a {@link Buffer}, this value will
     *   contain the value `'buffer'`.
     * 
     * - If `chunk` is of any other type,
     *   this argument will be `undefined`.
     */
    encoding: ChunkEncodingT
) => ChunkT | null | Promise<ChunkT | null>;


/* Type Checking & Assertions */
// Data Type Checking

/**
 * Get a `string` containing the {@link DataType} of `data`,
 * potentially with a {@link DataType.PrefixedString prefix}.
 * 
 * To get the {@link ContentType} of arbitrary data,
 * see {@link getContentType `getContentType()`}.
 * 
 * @param data              The data whose {@link DataType} is being determined.
 * 
 * @param includePrefix     Indicates if a {@link DataType.PrefixedString prefix} should be included
 *                          in the returned `string` if applicable.
 * 
 *                          Defaults to `false`.
 * 
 * @returns                 The {@link DataType} of the specified `data`,
 *                          potentially including a {@link DataType.PrefixedString prefix}.
 * 
 * @see                     {@link getContentType `getContentType()`}
 * 
 * @internal
 */
export function getDataType ( data: unknown, includePrefix?: boolean ): DataType.PrefixedString;
/**
 * Get a `string` containing the {@link DataType} of `data`.
 * 
 * To get the {@link ContentType} of arbitrary data,
 * see {@link getContentType `getContentType()`}.
 * 
 * @param data              The data whose {@link DataType} is being determined.
 * 
 * @param includePrefix     Indicates if a {@link DataType.PrefixedString prefix} should be included
 *                          in the returned `string` if applicable.
 * 
 *                          Defaults to `false`.
 * 
 * @returns                 The {@link DataType} of the specified `data`.
 * 
 * @see                     {@link getContentType `getContentType()`}
 * 
 * @internal
 */
export function getDataType ( data: unknown, includePrefix: false ): DataType;
export function getDataType ( data: unknown, includePrefix: boolean = true ): DataType | DataType.PrefixedString {

    return (
        typeof data == 'undefined'
            ? 'undefined'
            : typeof data != 'object'
                ? `${includePrefix ? 'a ' : ''}${typeof data}` as DataType.TypeofOperatorResult | DataType.TypeofOperatorResult.PrefixedResultString
                : data?.constructor?.name && data.constructor.name != 'Object'
                    ? `'${data.constructor.name}'`
                    : (data !== null ? `${includePrefix ? 'an ' : ''}object` : 'null')
    );

}




export const isPattern = (
    data: unknown
): data is RegExp => (
    data instanceof RegExp
    // || (
    //     typeof data == 'object'
    //     && data !== null
    //     && typeof Symbol.match != 'undefined'
    //     && data[Symbol.match] == true
    // )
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
export const isPatternOrArray = (
    data: unknown,
    checkArrayValues: boolean = false
): data is (RegExp | RegExp[]) => (
    isPattern(data)
    || (
        Array.isArray(data)
        && (
            !checkArrayValues
            || data.every((value) => isPattern(value))
        )
    )
);


/* Public Export Augmentations */

declare module "./public-dependent.js" {

    export namespace ContentType {

        /**
         * A union type comprised of {@link DataType} members that
         * correspond to each {@link ContentType}. 
         * 
         * @see {@link ContentType}
         * @see {@link DataType}
         * 
         * @private
         */
        export type DataType = 'string' | typeof Buffer;
        
        /**
         * @inheritdoc OptionValue:type
         * @private
         */
        export namespace OptionValue {
            
            /**
             * Extract the {@link ContentType} from the
             * {@link BaseOptions.contentType `contentType`} 
             * property of `T`.
             * 
             * If `T` is `undefined` or the {@link ContentType Content Type}
             * could not be inferred from `T`, returns `string`.
             * 
             * @template T  The transformation options object or `undefined`.
             * 
             * @private
             */
            export type ExtractFromOptions <T extends BaseOptions | undefined> = (
                T extends { contentType?: infer ContentTypeT; }
                    ? ContentTypeT extends ContentType.OptionValue
                        ? ContentTypeT
                        : 'string'
                    : 'string'
            );
    
            /**
             * A subset of {@link ContentType.OptionValue} that only includes options that
             * support files whose contents can be represented using `string`s (`'string'` or `'auto'`).
             * 
             * @template ContentTypeT
             *    An optional {@link ContentType.OptionValue} type in which
             *    all of the options that support files whose contents
             *    can be represented using `string`s will be extracted.
             * 
             *    If omitted or set to the base `ContentType.OptionValue`,
             *    all of the base options that support files whose contents
             *    can be represented using `string`s will be returned.
             * 
             * @see {@link BufferOption}
             * @private
             */
            export type StringOption <ContentTypeT extends ContentType.OptionValue = ContentType.OptionValue> = Exclude<ContentTypeT, 'buffer'>;
            
            /**
             * A subset of {@link ContentType.OptionValue} that only includes options that
             * support files whose contents can be represented using {@link Buffer}s (`'buffer'` or `'auto'`).
             * 
             * @template ContentTypeT
             *    An optional {@link ContentType.OptionValue} type in which
             *    all of the options that support files whose contents
             *    can be represented using {@link Buffer}s will be extracted.
             * 
             *    If omitted or set to the base `ContentType.OptionValue`,
             *    all of the base options that support files whose contents
             *    can be represented using {@link Buffer}s will be returned.
             * 
             * @see {@link StringOption}
             * @private
             */
            export type BufferOption <ContentTypeT extends ContentType.OptionValue = ContentType.OptionValue> = Exclude<ContentTypeT, 'string'>;

        }

    }

    export namespace MatchTarget {

        /**
         * A subset of {@link MatchTarget} that only includes `string` values.
         * 
         * @template TargetT
         *    An optional {@link MatchTarget} type in which
         *    all of the `string` values will be extracted.
         * 
         *    If omitted or set to the base `MatchTarget`,
         *    all of the base match targets with `string`
         *    values will be returned.
         * 
         * @see     {@link BufferTarget}
         * 
         * @group   Helper Types
         * @private
         */
        export type StringTarget <TargetT extends MatchTarget = MatchTarget> = (
              Extract<TargetT, MatchTarget<string>>
            | (TargetT extends MatchTarget.DirectTargetList<infer T>
                ? (T extends string ? T[] : never)
                : never)
        );

        /**
         * A subset of {@link MatchTarget} that only includes {@link Buffer} values.
         * 
         * @template TargetT
         *    An optional {@link MatchTarget} type in which
         *    all of the {@link Buffer} values will be extracted.
         * 
         *    If omitted or set to the base `MatchTarget`,
         *    all of the base match targets with `Buffer`
         *    values will be returned.
         * 
         * @see     {@link StringTarget}
         * 
         * @group   Helper Types
         * @private
         */
        export type BufferTarget <TargetT extends MatchTarget = MatchTarget> = (
              Extract<TargetT, MatchTarget<Buffer>>
            | (TargetT extends MatchTarget.DirectTargetList<infer T>
                ? (T extends Buffer ? T[] : never)
                : never)
        );

        /**
         * A subset of {@link MatchTarget} that only includes the members
         * that can correspond to a single, specific target
         * within the contents of one or more files. In order words,
         * this is a union type consisting of
         * {@link DirectTarget} and {@link PatternTarget}.
         * 
         * The counterpart of this type whose union with this
         * type can be used to form {@link MatchTarget} is {@link MultiTarget}.
         * 
         * @template ContentsT  The {@link Contents} type of the match target.
         * 
         * @template TargetT
         *    The type of the {@link MatchTarget} being filtered.
         * 
         *    Defaults to the base `MatchTarget` for `ContentsT`.
         * 
         * @see     {@link MultiTarget}
         * @see     {@link DirectTarget}
         * @see     {@link PatternTarget}
         * 
         * @group   Helper Types
         * @private
         */
        export type SingleTarget <
            ContentsT extends Contents = Contents,
            TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>
        > = Extract<
            TargetT,
            DirectTarget<ContentsT> | PatternTarget
        >;

        /**
         * A subset of {@link MatchTarget} that only includes the members
         * that can correspond to a list of multiple, distinct targets
         * within the contents of one or more files. In order words,
         * this is a union type consisting of {@link TargetList} and {@link PatternTargetList}.
         * 
         * The counterpart of this type whose union with this
         * type can be used to form {@link MatchTarget} is {@link SingleTarget}.
         * 
         * @template ContentsT
         *    The {@link Contents} type of the match targets.
         * 
         * @template TargetT
         *    The type of the {@link MatchTarget} being filtered.
         * 
         *    Defaults to the base `MatchTarget` for `ContentsT`.
         * 
         * @see     {@link SingleTarget}
         * @see     {@link TargetList}
         * @see     {@link DirectTargetList}
         * @see     {@link PatternTargetList}
         * 
         * @group   Helper Types
         * @private
         */
        export type MultiTarget <
            ContentsT extends Contents = Contents,
            TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>
        > = Extract< TargetT, TargetList<ContentsT> >;

    }

}