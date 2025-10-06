/**
 * Common public types and helper functions that are not
 * dependent on any other common first-party modules.
 * 
 * See {@link common/private-standalone} for common *private* types
 * and helper functions that are not dependent on any
 * other common first-party modules.
 * 
 * See {@link common/public-dependent} and {@link common/common-dependent}
 * for common public types and helper functions that **are** dependent
 * on other common first-party modules.
 * 
 * > [!WARNING] **This module is only intended to be used internally.**
 * > 
 * > Third-party code should **never** directly import
 * > this module or any of its exported members,
 * > and all public members should be imported
 * > through the Core API instead.
 * 
 * @module
 */
declare module "./public-standalone.js";

import type Vinyl from "vinyl";
import type gulp from "gulp";
import { type SrcOptions } from "vinyl-fs"
import { inspect, styleText, type InspectOptions } from "node:util";
import { Promisable } from "./private-standalone.js";
import core from "../core/index.js";
import defaultFileExtensionContentTypes from "../../config/default-file-extension-content-types.json" with { type: "json" };
import EventEmitter from "node:events";


/* Transformations */

/**
 * A type alias for the stream type returned by all of the
 * transformation functions exposed by the plugin.
 * 
 * @group Transformations
 */
export type TransformedStream = NodeJS.ReadWriteStream;

/**
 * An enumeration defining the different APIs exposed by the plugin.
 * 
 * @group Transformations
 */
export enum TransformationApi {

    /**
     * The Core API for the plugin containing the main transformation functions,
     * plugin and transformation configuration, and all supporting types and members.
     */
    CORE = 'Core',
    
    /**
     * The Bulk API provides the ability to programatically perform multiple transformations
     * to files at once using a common set of settings.
     */
    BULK = 'Bulk',

    /**
     * The Aliases API exposes alternative methods of transforming files using the functions
     * exported by the {@link CORE Core API}, which are provided to accommodate
     * and support different coding styles.
     */
    ALIASES = 'Aliases',

    /**
     * The Shims API provides support shims to aid in the transition
     * from other supported Gulp plugins to `gulp-transform-file`.
     */
    SHIMS = 'Shims'

};

type TransformNameCollectionHelper <
    ArrayT extends string[],
    ResultT extends string[] = [],
    NamesT extends string = never
> = (
    ArrayT extends [infer T, ...infer U]
        ? T extends string
            ? U extends string[]
                ? T extends NamesT
                    ? TransformNameCollectionHelper<U, ResultT, NamesT>
                    : TransformNameCollectionHelper<U, [...ResultT, T], NamesT | T>
                : ResultT
            : ResultT
        : ResultT
);

/**
 * An interface representing a collection of `string` arrays
 * representing the names of transformation functions for
 * a particular {@link TransformationApi Transformation API}.
 * 
 * @template InjectionTransformationsT      The type of the {@link injectionTransformations} property.
 * @template InsertionTransformationsT      The type of the {@link insertionTransformations} property.
 * @template ReplacementTransformationsT    The type of the {@link replacementTransformations} property.
 * @template TransformTransformationsT      The type of the {@link transformTransformations} property.
 * 
 * @see                                     {@link TRANSFORMATIONS}
 * @see                                     {@link TransformationName}
 * 
 * @category                                Transformations
 */
interface TransformationNameCollection <
    InjectionTransformationsT extends string[] = string[],
    InsertionTransformationsT extends string[] = string[],
    ReplacementTransformationsT extends string[] = string[],
    TransformTransformationsT extends string[] = string[]
> {

    /**
     * An array of `string`s representing the names of all of
     * the transformation functions exposed by the
     * associated {@link TransformationApi Transformation API}.
     * 
     * @see {@link injectionTransformations}
     * @see {@link insertionTransformations}
     * @see {@link replacementTransformations}
     * @see {@link transformTransformations}
     */
    transformations: (
        string[] extends [
            ...InjectionTransformationsT,
            ...InsertionTransformationsT,
            ...ReplacementTransformationsT,
            ...TransformTransformationsT
        ]
            ? string[]
            : TransformNameCollectionHelper<[
                ...InjectionTransformationsT,
                ...InsertionTransformationsT,
                ...ReplacementTransformationsT,
                ...TransformTransformationsT
            ]>
    );

    /**
     * An array of `string`s representing the names of the
     * transformation functions exposed by the associated
     * {@link TransformationApi Transformation API} that
     * are used to *inject* data before or after the contents
     * of one or more files passing through the Gulp stream.
     * 
     * @see {@link insertionTransformations}
     * @see {@link replacementTransformations}
     * @see {@link transformTransformations}
     */
    injectionTransformations: InjectionTransformationsT;
    /**
     * An array of `string`s representing the names of the
     * transformation functions exposed by the associated
     * {@link TransformationApi Transformation API} that
     * are used to *insert* data before or after one or more
     * matching segments within the contents of one or more
     * files passing through the Gulp stream.
     * 
     * @see {@link injectionTransformations}
     * @see {@link replacementTransformations}
     * @see {@link transformTransformations}
     */
    insertionTransformations: InsertionTransformationsT;
    /**
     * An array of `string`s representing the names of the
     * transformation functions exposed by the associated
     * {@link TransformationApi Transformation API} that
     * are used to completely *replace* one or more
     * matching segments within the contents of one or more
     * files passing through the Gulp stream.
     * 
     * @see {@link injectionTransformations}
     * @see {@link insertionTransformations}
     * @see {@link transformTransformations}
     */
    replacementTransformations: ReplacementTransformationsT;
    /**
     * An array of `string`s representing the names of the
     * transformation functions exposed by the associated
     * {@link TransformationApi Transformation API} that
     * are used to completely *transform* the contents of one or more
     * files passing through the Gulp stream.
     * 
     * @see {@link injectionTransformations}
     * @see {@link insertionTransformations}
     * @see {@link replacementTransformations}
     */
    transformTransformations: TransformTransformationsT;

};

/**
 * An object containing the names of all of the transformation functions
 * exposed by the various {@link TransformationApi Transformation APIs}.
 * 
 * For union types corresponding to the various {@link TransformationNameCollection properties}
 * in the object for each {@link TransformationApi}, see {@link TransformationName}.
 * 
 * @see     {@link TransformationName}
 * @group   Transformations
 */
export const TRANSFORMATIONS = Object.freeze({

    [TransformationApi.CORE]: {
        injectionTransformations: ['prepend', 'append', 'wrapContents'],
        insertionTransformations: ['insertBefore', 'insertAfter', 'wrapSelection'],
        replacementTransformations: ['replace'],
        transformTransformations: ['transform'],
        transformations: [
            'prepend', 'append', 'wrapContents',
            'insertBefore', 'insertAfter', 'wrapSelection',
            'replace',
            'transform'
        ]
    } as const satisfies TransformationNameCollection<
        ['prepend', 'append', 'wrapContents'],
        ['insertBefore', 'insertAfter', 'wrapSelection'],
        ['replace'],
        ['transform']
    >,

    [TransformationApi.BULK]: {
        injectionTransformations: [],
        insertionTransformations: [],
        replacementTransformations: [],
        transformTransformations: [],
        transformations: []
    } as const satisfies TransformationNameCollection<[], [], [], []>,
    
    [TransformationApi.ALIASES]: {
        injectionTransformations: [
            'before', 'beforeEach',
            'after', 'afterEach',
            'wrap', 'wrapEach'
        ],
        insertionTransformations: [
            'before', 'beforeEach',
            'after', 'afterEach',
            'insert', 'insertEach',
            'insertBeforeEach', 'insertAfterEach',
            'wrap', 'wrapEach'
        ],
        replacementTransformations: ['replaceEach'],
        transformTransformations: [],
        transformations: [
            'before', 'beforeEach',
            'after', 'afterEach',
            'insert', 'insertEach',
            'insertBeforeEach', 'insertAfterEach',
            'wrap', 'wrapEach',
            'replaceEach'
        ]
    },

    [TransformationApi.SHIMS]: {
        injectionTransformations: ['append', 'prepend', 'wrap'],
        insertionTransformations: ['before', 'after', 'beforeEach', 'afterEach'],
        replacementTransformations: ['replace'],
        transformTransformations: ['transform'],
        transformations: [
            'append', 'prepend', 'wrap',
            'before', 'after', 'beforeEach',
            'afterEach', 'replace', 'transform'
        ]
    } as const satisfies TransformationNameCollection<
        ['append', 'prepend', 'wrap'],
        ['before', 'after', 'beforeEach', 'afterEach'],
        ['replace'],
        ['transform']
    >

} as const satisfies Record<TransformationApi, TransformationNameCollection>);

/**
 * A union type comprised of the names of the transformation functions
 * exposed by the various {@link TransformationApi Transformation APIs}.
 * 
 * For an object containing the names of all of the transformation functions
 * exposed by each API, see {@link TRANSFORMATIONS}.
 * 
 * @template ApiT
 *    The {@link TransformationApi} whose transformation function names
 *    are to be returned.
 * 
 *    If omitted, the names of the transformation functions exposed
 *    by *all* of the different {@link TransformationApi Transformation APIs}
 *    will be returned instead.
 * 
 * @see     {@link TRANSFORMATIONS}
 * @see     {@link TransformationName.InjectionName}
 * @see     {@link TransformationName.InsertionName}
 * @see     {@link TransformationName.ReplacementName}
 * @see     {@link TransformationName.TransformName}
 * 
 * @group   Transformations
 */
export type TransformationName <ApiT extends TransformationApi = TransformationApi> = (typeof TRANSFORMATIONS)[ApiT]['transformations'][number];
/**
 * @inheritdoc TransformationName:type
 * @group Transformations
 */
export namespace TransformationName {

    /**
     * A subset of the {@link TransformationName} union containing
     * only the members whose corresponding Transformation Functions
     * are used to *inject* data before or after the contents
     * of one or more files passing through the Gulp stream.
     * 
     * @template ApiT 
     *    The {@link TransformationApi} whose transformation function names
     *    are to be returned.
     * 
     *    If omitted, the names of the transformation functions exposed
     *    by *all* of the different {@link TransformationApi Transformation APIs}
     *    will be returned instead.
     * 
     * @see     {@link TransformationName}
     * @see     {@link InsertionName}
     * @see     {@link ReplacementName}
     * @see     {@link TransformName}
     * 
     * @group   Transformations
     */
    export type InjectionName <ApiT extends TransformationApi = TransformationApi> = (typeof TRANSFORMATIONS)[ApiT]['injectionTransformations'][number];

    /**
     * A subset of the {@link TransformationName} union containing
     * only the members whose corresponding Transformation Functions
     * are used to *insert* data before or after one or more
     * matching segments within the contents of one or more
     * files passing through the Gulp stream.
     * 
     * @template ApiT 
     *    The {@link TransformationApi} whose transformation function names
     *    are to be returned.
     * 
     *    If omitted, the names of the transformation functions exposed
     *    by *all* of the different {@link TransformationApi Transformation APIs}
     *    will be returned instead.
     * 
     * @see     {@link TransformationName}
     * @see     {@link InjectionName}
     * @see     {@link ReplacementName}
     * @see     {@link TransformName}
     * 
     * @group   Transformations
     */
    export type InsertionName <ApiT extends TransformationApi = TransformationApi> = (typeof TRANSFORMATIONS)[ApiT]['insertionTransformations'][number];

    /**
     * A subset of the {@link TransformationName} union containing
     * only the members whose corresponding Transformation Functions
     * are used to completely *replace* one or more
     * matching segments within the contents of one or more
     * files passing through the Gulp stream.
     * 
     * @template ApiT 
     *    The {@link TransformationApi} whose transformation function names
     *    are to be returned.
     * 
     *    If omitted, the names of the transformation functions exposed
     *    by *all* of the different {@link TransformationApi Transformation APIs}
     *    will be returned instead.
     * 
     * @see     {@link TransformationName}
     * @see     {@link InjectionName}
     * @see     {@link InsertionName}
     * @see     {@link TransformName}
     * 
     * @group   Transformations
     */
    export type ReplacementName <ApiT extends TransformationApi = TransformationApi> = (typeof TRANSFORMATIONS)[ApiT]['replacementTransformations'][number];

    /**
     * A subset of the {@link TransformationName} union containing
     * only the members whose corresponding Transformation Functions
     * are used to completely *transform* the contents of one or more
     * files passing through the Gulp stream.
     * 
     * @template ApiT 
     *    The {@link TransformationApi} whose transformation function names
     *    are to be returned.
     * 
     *    If omitted, the names of the transformation functions exposed
     *    by *all* of the different {@link TransformationApi Transformation APIs}
     *    will be returned instead.
     * 
     * @see     {@link TransformationName}
     * @see     {@link InjectionName}
     * @see     {@link InsertionName}
     * @see     {@link ReplacementName}
     * 
     * @group   Transformations
     */
    export type TransformName <ApiT extends TransformationApi = TransformationApi> = (typeof TRANSFORMATIONS)[ApiT]['transformTransformations'][number];

}


/* Type-Types */

/**
 * An internal map of the string values
 * that can be returned by the `typeof` operator
 * to the corresponding type.
 * 
 * @see {@link DataType.TypeofOperatorType}
 * @see {@link DataType.TypeofOperatorResult}
 * @see {@link DataType.TypeofOperatorType}
 */
type TypeofOperatorMap = {
    'bigint': bigint,
    'boolean': boolean,
    'number': number,
    'function': ( ...args: any[] ) => any,
    'object': object,
    'string': string,
    'symbol': symbol,
    'undefined': undefined,
};

/**
 * A union type comprised of `string` values
 * corresponding to various types, including `'null'`, 
 * the values returned from the `typeof` operator,
 * and the names of classes.
 */
export type DataType = DataType.PrimitiveTypeString | DataType.ClassNameString;
export namespace DataType {

    /**
     * A union type comprised of the types corresponding to
     * each of the {@link TypeofOperatorResult}s returned
     * by the `typeof` operator.
     * 
     * For the `string` values returned by the
     * `typeof` operator themselves, see {@link TypeofOperatorResult}.
     * 
     * @template T  The {@link TypeofOperatorResult} whose
     *              corresponding type is being determined.
     * 
     *              Defaults to all of the {@link TypeofOperatorResult}s,
     *              which returns a union of all of the corresponding types.
     * 
     * @see         {@link TypeofOperatorResult}
     */
    export type TypeofOperatorType <T extends TypeofOperatorResult = TypeofOperatorResult> = (
        Pick<TypeofOperatorMap, T>[keyof Pick<TypeofOperatorMap, T>]
    );

    /**
     * A union type comprised of the `string` values
     * returned by the `typeof` operator.
     * 
     * For the corresponding types for each of
     * the `TypeofOperatorResult`s, see {@link TypeofOperatorType}.
     * 
     * @template T  The type whose {@link TypeofOperatorType}
     *              is being determined.
     * 
     *              Defaults to `any`, which returns a union
     *              of all of the potential string values.
     * 
     * @see         {@link TypeofOperatorType}
     */
    export type TypeofOperatorResult <T = any> = (
        keyof {
            [K in keyof TypeofOperatorMap as T extends TypeofOperatorMap[K] ? K : never]: TypeofOperatorMap[K];
        }
    );
    export namespace TypeofOperatorResult {

        /**
         * A union of `string` values representing 
         * the *Prefixed* {@link TypeofOperatorResult}s
         * returned by the `typeof` operator.
         * 
         * @see {@link TypeofOperatorResult}
         */
        export type PrefixedResultString = (
            'undefined' | `an object` | `a ${Exclude<TypeofOperatorResult, 'object' | 'undefined'>}`
        );

    }

    export type PrimitiveTypeString = DataType.TypeofOperatorResult | 'null';

    /**
     * A `string` type used to represent a class
     * with the name of the class surrounded
     * by *single quotes* (`'`).
     * 
     * @example
     * 'Buffer'
     * 'Map'
     * 'TypeError'
     * 
     * @see {@link DataType}
     */
    export type ClassType = object;

    export type ClassNameString = `'${string}'` | `"${string}"`;

    /**
     * A union of `string` values representing 
     * the *Prefixed* {@link DataType}s corresponding
     * to various types.
     * 
     * @see {@link DataType}
     */
    export type PrefixedString = TypeofOperatorResult.PrefixedResultString | ClassNameString;

    export type TypeSpec = PrimitiveTypeString | ClassType;

}


/* Streaming Mode Content Chunks */

/**
 * Contains details about a single chunk containing
 * some or all of the contents of a file passing
 * through the Gulp Stream.
 * 
 * @categoryDescription Class Configuration
 * Class constants used to configure the `ChunkDetails` class.
 * 
 * @categoryDescription Class Construction
 * Functions used to construct new instances
 * of the `ChunkDetails` class.
 * 
 * @categoryDescription Chunk Dimensions
 * Details about the size of the chunks making up
 * the contents of a given file.
 * 
 * @categoryDescription Chunk Position
 * Details about the position of a given chunk within
 * the contents of the file it belongs to.
 * 
 * @categoryDescription Chunk Attributes
 * `boolean` attributes about a given chunk relative to the
 * rest of the contents of the file it belongs to.
 */
export class ChunkDetails {
    
    /* Class Constants */

    /**
     * The number used for the first chunk of a file.
     * 
     * This value indicates whether the chunks are numbered
     * using 0-based numbering (0, 1, 2, ...)
     * or 1-based numbering (1, 2, 3, ...).
     * 
     * @category Class Configuration
     */
    static readonly FIRST_CHUNK_NUM = 1 as const satisfies 0 | 1;


    /* Instance Properties */

    /**
     * The size of the chunk in **bytes**.
     * 
     * This value corresponds with the size
     * of the {@link Buffer} or `string` containing
     * the contents of the chunk.
     * 
     * @see {@link offset}
     * @category Chunk Dimensions
     */
    readonly size: number;
    /**
     * The *estimated* total number of chunks comprising
     * the contents of the associated file.
     * 
     * > [!WARNING]
     * > Because the size of chunks can vary greatly
     * > based on the specified options and the very
     * > nature of the streams themselves, **this value
     * > is generally only a _best guess_ of how many chunks
     * > it will take to represent the complete contents
     * > of the associated file.**
     * > 
     * > The two exceptions to this rule are:
     * > 1.   When the chunk is the {@link isLastChunk *last* chunk}
     * >      within a file, in which case, this value will be
     * >      an accurate count of the number of chunks it took
     * >      to represent the complete contents of the associated file.
     * > 
     * > 2.   When the chunk is the {@link isOnlyChunk *only* chunk}
     * >      within a file, in which case, this value will always be
     * >      equal to `1`.
     * 
     * @see {@link chunkNum}
     * @see {@link chunksRemaining}
     * @see {@link isLastChunk}
     * @see {@link isOnlyChunk}
     * 
     * @category Chunk Dimensions
     */
    readonly totalChunks: number;
    /**
     * The *estimated* number of chunks remaining
     * within the contents of the associated file.
     * 
     * > [!WARNING]
     * > Because the size of chunks can vary greatly
     * > based on the specified options and the very
     * > nature of the streams themselves, **this value
     * > is generally only a *best guess* of how many more chunks
     * > it will take to represent the complete contents
     * > of the associated file.**
     * > 
     * > The exception to this rule is when the chunk is the
     * > {@link isLastChunk *last*} or {@link isOnlyChunk *only* chunk}
     * > within a file, in which case, this value will always
     * > be equal to `0`.
     * 
     * @see {@link chunkNum}
     * @see {@link totalChunks}
     * @see {@link isLastChunk}
     * @see {@link isOnlyChunk}
     * 
     * @category Chunk Dimensions
     */
    readonly chunksRemaining: number;

    /**
     * The offset of the chunk relative to
     * its position in the contents of the file in **bytes**.
     * 
     * E.g., `0` indicates that the chunk is located at
     * the very beginning of the file, while `1024` indicates
     * that the first byte in the chunk is located after
     * `1023` bytes in the contents of the file.
     * 
     * @see {@link size}
     * @category Chunk Position
     */
    readonly offset: number;
    /**
     * The number of the chunk within the contents
     * of the associated file.
     * 
     * This value starts at {@link ChunkDetails.FIRST_CHUNK_NUM `FIRST_CHUNK_NUM`}
     * and is incremented by one for each successive chunk within a file.
     * 
     * When the chunk is the {@link isFirstChunk *first* chunk} within a file,
     * this value will be equal to {@link ChunkDetails.FIRST_CHUNK_NUM `FIRST_CHUNK_NUM`}.
     * 
     * When the chunk is the {@link isLastChunk *last* chunk} within a file,
     * This value will be equal to {@link totalChunks}.
     * 
     * @see {@link ChunkDetails.FIRST_CHUNK_NUM `FIRST_CHUNK_NUM`}
     * @see {@link totalChunks}
     * @see {@link chunksRemaining}
     * @see {@link isFirstChunk}
     * @see {@link isLastChunk}
     * 
     * @category Chunk Position
     */
    readonly chunkNum: number;

    /**
     * Indicates if the chunk is the *first* chunk
     * within the contents of the associated file.
     * 
     * @see {@link isLastChunk}
     * @see {@link isOnlyChunk}
     * @see {@link chunkNum}
     * @see {@link totalChunks}
     * @see {@link chunksRemaining}
     * 
     * @category Chunk Attributes
     */
    readonly isFirstChunk: boolean;
    /**
     * Indicates if the chunk is the *last* chunk
     * within the contents of the associated file.
     * 
     * @see {@link isFirstChunk}
     * @see {@link isOnlyChunk}
     * @see {@link chunkNum}
     * @see {@link totalChunks}
     * @see {@link chunksRemaining}
     * 
     * @category Chunk Attributes
     */
    readonly isLastChunk: boolean;
    /**
     * Indicates if the chunk is the *only* chunk
     * within the contents of the associated file.
     * 
     * @see {@link isFirstChunk}
     * @see {@link isLastChunk}
     * @see {@link chunkNum}
     * @see {@link totalChunks}
     * @see {@link chunksRemaining}
     * 
     * @category Chunk Attributes
     */
    readonly isOnlyChunk: boolean;


    /* Class Constructor */

    /**
     * Construct a new `ChunkDetails` object
     * with the specified properties.
     * 
     * @param size              The size of the chunk in **bytes**.
     * 
     * @param offset            The offset of the chunk relative to
     *                          its position in the contents of the file
     *                          in **bytes**.
     * 
     * @param chunkNum          The number of the chunk within the contents
     *                          of the associated file starting at
     *                          {@link ChunkDetails.FIRST_CHUNK_NUM `FIRST_CHUNK_NUM`}.
     * 
     * @param totalChunks       The *estimated* total number of chunks comprising
     *                          the contents of the associated file.
     * 
     * @param chunksRemaining   The *estimated* number of chunks remaining
     *                          within the contents of the associated file.
     * 
     * @category                Class Construction
     */
    constructor (
        size: number,
        offset: number,
        chunkNum: number,
        totalChunks: number,
        chunksRemaining: number
    );
    /**
     * Construct a clone of the designated `ChunkDetails` object.
     * 
     * @param objToClone    The `ChunkDetails` object being cloned.
     * 
     * @category            Class Construction
     */
    constructor ( objToClone: ChunkDetails );
    constructor (
        sizeOrOtherDetails: number | ChunkDetails,
        offset?: number,
        chunkNum?: number,
        totalChunks?: number,
        chunksRemaining?: number
    ) {

        if (sizeOrOtherDetails instanceof ChunkDetails) {
            for (const property in this) {
                this[property] = sizeOrOtherDetails[property as keyof typeof sizeOrOtherDetails] as any;
            }
        }
        else {
            this.size = sizeOrOtherDetails;
            this.offset = offset!;
            this.chunkNum = chunkNum!;
            this.totalChunks = totalChunks!;
            this.chunksRemaining = chunksRemaining!;
            this.isFirstChunk = (chunkNum == ChunkDetails.FIRST_CHUNK_NUM);
            this.isLastChunk = (chunksRemaining == 0);
            this.isOnlyChunk = (totalChunks == 1);
        }

    }

}


/**
 * A type containing a reference to various
 * types exported by third-party packages.
 * 
 * This type is exclusively used to ensure that the TypeScript declaration
 * file for the Core API contains the imports the
 * `gulp-transform-string/aliases` submodule, which is necessary for
 * links to the `aliases` submodule from Core API documentation to
 * work properly in some environments (e.g., VS Code). 
 * 
 * **This type should never be imported into your code. Directly
 * import the referenced members instead.**
 */
export namespace _Types {

    export type Gulp = typeof gulp;
    export type GulpSrcOptions = SrcOptions;

}