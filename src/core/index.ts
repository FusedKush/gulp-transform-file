/**
 * The Core API for the `gulp-transform-string` plugin,
 * which exposes the main Transformation API and transformation functions
 * used to transform the contents of files passing through
 * the Gulp Stream.
 * 
 * All of the other modules and associated APIs exposed by this
 * plugin are based on the Core API.
 * 
 * 
 * ## Usage
 * The Core API is accessible via the main module for the plugin:
 * ```ts
 * import gulp from "gulp";
 * import { pipeline } from "node:stream/promises";
 * import transformFile from "gulp-transform-file";
 * 
 * const options = {
 *    limit: 5,
 *    searchFromEnd: true
 * } as transformFile.Configuration.ReplacementOptions;
 * 
 * // Using the recommended pattern
 * export default () => pipeline(
 *     gulp.src("src/*"),
 *     transformFile.replace("bar", "baz", options),
 *     gulp.dest("dist")
 * );
 * 
 * // Using the classic Gulp pattern
 * export default () => gulp.src("src/*")
 *     .pipe(transformFile.replace("bar", "baz", options))
 *     .pipe(gulp.dest("dist"));
 * ```
 * 
 * It can also be directly imported:
 * ```ts
 * import gulp from "gulp";
 * import { pipeline } from "node:stream/promises";
 * import core, { insertBefore, insertAfter } from "gulp-transform-string/core";
 * 
 * const options = {
 *    limit: false,
 *    caseInsensitive: true
 * } as core.Configuration.InsertionOptions;
 * 
 * // Using the recommended pattern
 * export default () => pipeline(
 *     gulp.src("src/*"),
 *     insertBefore("foobar", "<b>", options),
 *     insertAfter("foobar", "</b>", options),
 *     gulp.dest("dist")
 * );
 * 
 * // Using the classic Gulp pattern
 * export default () => gulp.src("src/*")
 *     .pipe(insertBefore("foobar", "<b>", options))
 *     .pipe(insertAfter("foobar", "</b>", options))
 *     .pipe(gulp.dest("dist"));
 * ```
 * 
 * > [!IMPORTANT]
 * > When using the interfaces and types exposed as part of the Transformation API,
 * > it is generally necessary to use `as const satisfies` assertions wherever possible
 * > to ensure that the transformation functions are properly typed when passing the options to them:
 * > 
 * > ```ts
 * > import { Configuration, Types } from "gulp-transform-files/core";
 * > 
 * > const target = /bar([rz])/ as const satisfies Types.MatchTarget<string>;
 * > 
 * > const options = {
 * >    matchFileLineEndings: true,
 * >    limit: 3
 * > } as const satisfies Configuration.ReplacementOptions<string, typeof target>;
 * > 
 * > const handlerFn: Types.ReplacedContentsHandler<string, typeof target> = (
 * >    (match, target, file, chunk) => ("bla" + match.groups[0])
 * > );
 * > ```
 * 
 * The Core API also provides the ability to listen for
 * {@link TransformationEvent events} emitted by transformation functions
 * by attaching listeners to the transformation functions being called
 * or to the plugin itself:
 * ```ts
 * import { Events, replace } from "gulp-transform-file/core";
 * 
 * // Listen for events emitted by the replace() transformation
 * replace.on(
 *      Events.TransformationEvent.TRANSFORMATION_START,
 *     (transformation) => console.log(`Transformation '${transformation}' starting!`)
 * );
 * 
 * // Listen for events emitted by *any* transformation
 * Events.pluginEvents
 *     .on(
 *        'beforeFileTransformation',
 *        (transformation, file, contents, chunk) => console.log(`Transforming File '${file.basename}'`)
 *    ).on(
 *        'afterFileTransformation',
 *        (transformation, file, contents, chunk) => console.log(`Finished Transforming File '${file.basename}'`)
 *    );
 * );
 * ```
 * 
 * The Core API also exposes the ability to customize specific
 * aspects of the plugin, including the {@link PluginConfiguration.defaultOptions default options}
 * used for all of the transformation functions:
 * ```ts
 * import { Configuration } from "gulp-transform-files/core";
 * 
 * // By property assignment
 * Configuration.PluginConfiguration.defaultOptions.errorReportingLevel = 'strict';
 * 
 * // By object assignment
 * Configuration.PluginConfiguration.defaultOptions = {
 *     limit: false,
 *     searchFromEnd: true
 * };
 * ```
 * 
 * @categoryDescription Transformation API
 * The Core Transformation API containing the errors, types,
 * and configuration interfaces powering the `gulp-transform-files` plugin.
 * 
 * @categoryDescription Transformation Functions
 * The Core Transformation Functions used to perform *transformations*
 * on the contents of files passing through a Gulp stream.
 * 
 * @module
 */
declare module "./index.js";

import {
    type AllTransformationOptions,
    type MatchTarget,
    type InjectedContents,
    type InsertedContents,
    type ReplacedContents,
    type InjectionOptions,
    type InsertionOptions,
    type ReplacementOptions,
    type BaseOptions,
    type SearchOptions,
    type TransformationName,
    type TransformHandlerFunction,
    type TransformerOptions,
    type TransformedStream,
    type InjectedContentsHandler,
    type InsertedContentsHandler,
    type ReplacedContentsHandler,
    ChunkDetails,
    ContentType,
    Contents,
    StreamingOptions,
    MatchTransformationMap,
    validateOptions,
    TransformationError,
    TransformationEvent,
    WrapMatchTransformationMap,
    PluginConfiguration,
    TransformationApi,
    type TransformationFunction,
    TransformationEventEmitter,
    pluginEvents
} from "../common/index.js";
// import type aliases from "../aliases/index.js";
import * as coreFunctions from "../internal/api-functions/core.js";
import { applyTransformation } from "../internal/core.js";
import transformationEvents from "./events.js";
import { EventEmitter } from "node:events";
import Vinyl from "vinyl";


/*
 * Implementation Notes:
 * 
 * 1.   Each Core API function (with the exception of `transform()`)
 *      is exposed using function overloads for the `data` and `replacement` arguments.
 * 
 *      This is necessary in order to ensure that the signature of the
 *      handler callback is correctly typed when invoking the function with one.
 */


/* Helper Functions */

function addEventEmitterToObject <
    ObjectT extends object,
    EmitterT extends TransformationEventEmitter,
    PatchedObjectT extends object = ObjectT & EmitterT
> (
    obj: ObjectT,
    emitter: EmitterT = new TransformationEventEmitter() as EmitterT
): PatchedObjectT {

    const METHODS_TO_ADD = [
        'addListener',
        'emit',
        'eventNames',
        'getMaxListeners',
        'listenerCount',
        'listeners',
        'off',
        'on',
        'once',
        'prependListener',
        'prependOnceListener',
        'rawListeners',
        'removeListener',
        'removeAllListeners',
        'setMaxListeners'
    ] as (keyof TransformationEventEmitter)[];

    const patchedObj = obj as unknown as PatchedObjectT;
    
    METHODS_TO_ADD.forEach((method) => (patchedObj[method] = emitter[method]?.bind(emitter) as any));

    // patchedFn.addListener = emitter.addListener as any;
    // patchedFn.emit = emitter.emit;
    // patchedFn.eventNames = emitter.eventNames;
    // patchedFn.getMaxListeners = emitter.getMaxListeners;
    // patchedFn.listenerCount = emitter.listenerCount;
    // patchedFn.listeners = emitter.listeners;
    // patchedFn.off = emitter.off as any;
    // patchedFn.on = emitter.on as any;
    // patchedFn.prependListener = emitter.prependListener as any;
    // patchedFn.prependOnceListener = emitter.prependOnceListener as any;
    // patchedFn.rawListeners = emitter.rawListeners;
    // patchedFn.removeListener = emitter.removeListener as any;
    // patchedFn.setMaxListeners = emitter.setMaxListeners as any;

    return patchedObj;

}

const getTransformationFunction = <
    TransformationFunctionT extends TransformationFunction,
    OriginalFunctionT extends (( ...args: any[] ) => any)
> ( fn: OriginalFunctionT ): TransformationFunctionT => addEventEmitterToObject(fn);


/* Transformation Functions */

/**
 * Inject the specified data or the data returned
 * by the designated handler function into the beginning
 * of files passing through the stream.
 * 
 * To inject data into the *end* of files passing
 * through the stream, use {@link append `append()`}.
 * 
 * To insert data before one or more matching segments
 * within files passing through the stream,
 * use {@link insertBefore `insertBefore()`}.
 * 
 * To insert data both before and after the
 * contents of files passing through the stream,
 * use {@link wrapContents `wrapContents()`}.
 * 
 * You can listen for {@link TransformationEvent events} on the transformation
 * by attaching event listeners to the function:
 * ```ts
 * import gulp from "gulp";
 * import { pipeline } from "node:stream/promises";
 * import { prepend, Events } from "gulp-transform-file/core";
 * 
 * export default () => pipeline(
 *     gulp.src("src/*"),
 *     prepend.on(
 *         Events.TransformationEvent.TRANSFORMATION_START,
 *         (transformation) => console.log(`Transformation '${transformation}' starting!`)
 *     )("---> "),
 *     gulp.dest("dist")
 * );
 * ```
 * 
 * @example
 * **Original File (`foobar.txt`):**
 * ```txt
 * foobar
 * ```
 * 
 * **TypeScript / JavaScript:**
 * ```ts
 * import gulp from "gulp";
 * import { pipeline } from "node:stream/promises";
 * import { prepend } from "gulp-transform-file/core";
 * 
 * // Using the recommended pattern
 * export default () => pipeline(
 *    gulp.src("foobar.txt"),
 *    prepend(" ---> "),
 *    prepend((file, contents) => file.basename),
 *    gulp.dest("dist")
 * );
 * 
 * // Using the classic Gulp pattern
 * export default (cb) => gulp.src("foobar.txt")
 *    .pipe(prepend(" ---> "))
 *    .on("error", cb)
 *    .pipe(prepend((file, contents) => file.basename))
 *    .on("error", cb)
 *    .pipe(gulp.dest("dist"));
 * ```
 * 
 * **Resulting File (`dist/foobar.txt`):**
 * ```txt
 * foobar.txt ---> foobar
 * ```
 * 
 * @see         {@link append `append()`}
 * @see         {@link insertBefore `insertBefore()`}
 * @see         {@link wrapContents `wrapContents()`}
 * 
 * @category    Transformation Functions
 * @function
 */
export interface prepend extends TransformationFunction<'prepend'> {

    /**
     * Inject the specified `data` into the beginning
     * of files passing through the stream.
     * 
     * To inject data into the *end* of files passing
     * through the stream, use {@link append `append()`}.
     * 
     * To insert data before one or more matching segments
     * within files passing through the stream,
     * use {@link insertBefore `insertBefore()`}.
     * 
     * To insert data both before and after the
     * contents of files passing through the stream,
     * use {@link wrapContents `wrapContents()`}.
     * 
     * @example
     * **Original File (`src/foobar.txt`):**
     * ```txt
     * foobar
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import gulp from "gulp";
     * import { pipeline } from "node:stream/promises";
     * import { prepend } from "gulp-transform-file/core";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    prepend("---> "),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(prepend("---> "))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"));
     * ```
     * 
     * **Resulting File (`dist/foobar.txt`):**
     * ```txt
     * ---> foobar
     * ```
     * 
     * @template ContentTypeT
     *    The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT
     *    The type of {@link Contents} being used to represent the contents
     *    of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @param data
     *    A `string` or {@link Buffer} containing the data
     *    to prepend to the contents of files passing through the stream.
     * 
     *    The type of data required for this argument is determined by
     *    the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    and (if set to `'auto'`), the
     *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *    options.
     * 
     * @param options
     *    {@link InjectionOptions Options} used to customize
     *    and control the behavior of the transformation.
     * 
     * @returns
     *    The {@link TransformedStream transformed stream}.
     * 
     * @see         {@link append `append()`}
     * @see         {@link insertBefore `insertBefore()`}
     * @see         {@link wrapContents `wrapContents()`}
     * 
     * @category    Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>
    > (
        data: Contents.BaseContents<ContentsT>,
        options?: InjectionOptions<ContentTypeT, Contents.BaseContents<ContentsT>> & { contentType?: ContentTypeT }
    ): TransformedStream;

    /**
     * Inject the data returned by the specified `handler` function
     * into the beginning of files passing through the stream.
     * 
     * To inject data into the *end* of files passing
     * through the stream, use {@link append `append()`}.
     * 
     * To insert data before one or more matching segments
     * within files passing through the stream,
     * use {@link insertBefore `insertBefore()`}.
     * 
     * To insert data both before and after the
     * contents of files passing through the stream,
     * use {@link wrapContents `wrapContents()`}.
     * 
     * @example
     * **Original File (`src/foobar.txt`):**
     * ```txt
     * foobar
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import gulp from "gulp";
     * import { pipeline } from "node:stream/promises";
     * import { prepend } from "gulp-transform-file/core";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    prepend((file, contents) => `[${file.basename}] `),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(prepend((file, contents) => `[${file.basename}] `))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"));
     * ```
     * 
     * **Resulting File (`dist/foobar.txt`):**
     * ```txt
     * [foobar.txt] foobar
     * ```
     * 
     * @template ContentTypeT
     *    The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT
     *    The type of {@link Contents} being used to represent the contents
     *    of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @param handler
     *    A {@link InjectedContentsHandler function} that
     *    returns a `string` or {@link Buffer} containing the
     *    data to prepend to the contents of files passing through the stream.
     *      
     *    The handler function is called for each file that passes through
     *    the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *    has been specified). If an asynchronous handler function is provided,
     *    it will automatically be `await`ed.
     * 
     *    The type of data that has to be returned by the handler function
     *    is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    and (if set to `'auto'`), the
     *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *    options.
     * 
     *    Returning a falsy value (such as `false`, an empty `string` or {@link Buffer},
     *    or not returning anything at all) will cause no data to be prepended
     *    to the contents of the current file being processed.
     *    This can be useful for conditionally applying transformations and
     *    filtering out specific files from being modified. However, you can
     *    also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} option
     *    to achieve the same effect.
     * 
     *    Despite the contents of the file or current chunk being passed
     *    to the handler function as the second argument, you should only
     *    return the data you want to prepend to the contents of the current file,
     *    and you do **not** need to return the contents of the file or chunk
     *    from the handler function.
     *      
     * @param options
     *    {@link InjectionOptions Options} used to customize
     *    and control the behavior of the transformation.
     * 
     * @returns
     *    The {@link TransformedStream transformed stream}.
     * 
     * @see         {@link append `append()`}
     * @see         {@link insertBefore `insertBefore()`}
     * @see         {@link wrapContents `wrapContents()`}
     * 
     * @category    Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>
    > (
        handler: InjectedContentsHandler<Contents.BaseContents<ContentsT>>,
        options?: InjectionOptions<ContentTypeT, Contents.BaseContents<ContentsT>> & { contentType?: ContentTypeT }
    ): TransformedStream;

}
/**
 * The implementation for the {@link prepend `prepend()`} function.
 */
const prependFn: prepend = getTransformationFunction(function prepend (
    dataOrHandler: InjectedContents,
    options?: InjectionOptions
): TransformedStream {

    return applyTransformation(
        (contents, file, chunk) => coreFunctions.prepend(dataOrHandler, options)(contents, file, chunk),
        {
            transformation: prependFn,
            transformationApi: TransformationApi.CORE,
            transformationArgs: arguments
        },
        options,
        { chunkFilter: (chunk, details) => details.isFirstChunk }
    );

});
/**
 * @hidden
 */
export const prepend = prependFn;

/**
 * Inject the specified data or the data returned
 * by the designated handler function into the end
 * of files passing through the stream.
 * 
 * To inject data into the *beginning* of files passing
 * through the stream, use {@link prepend `prepend()`}.
 * 
 * To insert data after one or more matching segments
 * within files passing through the stream,
 * use {@link insertBefore `insertBefore()`}.
 * 
 * To insert data both before and after the
 * contents of files passing through the stream,
 * use {@link wrapContents `wrapContents()`}.
 * 
 * You can listen for {@link TransformationEvent events} on the transformation
 * by attaching event listeners to the function:
 * ```ts
 * import gulp from "gulp";
 * import { pipeline } from "node:stream/promises";
 * import { append, Events } from "gulp-transform-file/core";
 * 
 * export default () => pipeline(
 *     gulp.src("src/*"),
 *     append.on(
 *          Events.TransformationEvent.TRANSFORMATION_START,
 *         (transformation) => console.log(`Transformation '${transformation}' starting!`)
 *     )(" <---"),
 *     gulp.dest("dist")
 * );
 * ```
 * 
 * @example
 * **Original File (`foobar.txt`):**
 * ```txt
 * foobar
 * ```
 * 
 * **TypeScript / JavaScript:**
 * ```ts
 * import gulp from "gulp";
 * import { pipeline } from "node:stream/promises";
 * import { append } from "gulp-transform-file/core";
 * 
 * // Using the recommended pattern
 * export default () => pipeline(
 *    gulp.src("foobar.txt"),
 *    append(" <--- "),
 *    append((file) => file.basename),
 *    gulp.dest("dist")
 * );
 * 
 * // Using the classic Gulp pattern
 * export default (cb) => gulp.src("foobar.txt")
 *    .pipe(append(" <---"))
 *    .on("error", cb)
 *    .pipe(append((file) => file.basename))
 *    .on("error", cb)
 *    .pipe(gulp.dest("dist"));
 * ```
 * 
 * **Resulting File (`dist/foobar.txt`):**
 * ```txt
 * foobar <--- foobar.txt
 * ```
 * 
 * @see         {@link prepend `prepend()`}
 * @see         {@link insertAfter `insertAfter()`}
 * @see         {@link wrapContents `wrapContents()`}
 * 
 * @category    Transformation Functions
 * @function
 */
export interface append extends TransformationFunction<'append'> {

    /**
     * Inject the specified `data` into the end
     * of files passing through the stream.
     * 
     * To inject data into the *beginning* of files passing
     * through the stream, use {@link prepend `prepend()`}.
     * 
     * To insert data after one or more matching segments
     * within files passing through the stream,
     * use {@link insertBefore `insertBefore()`}.
     * 
     * To insert data both before and after the
     * contents of files passing through the stream,
     * use {@link wrapContents `wrapContents()`}.
     * 
     * @example
     * **Original File (`src/foobar.txt`):**
     * ```txt
     * foobar
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import gulp from "gulp";
     * import { pipeline } from "node:stream/promises";
     * import { append } from "gulp-transform-file/core";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    append(" <---"),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(append(" <---"))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"));
     * ```
     * 
     * **Resulting File (`dist/foobar.txt`):**
     * ```txt
     * foobar <---
     * ```
     * 
     * @template ContentTypeT
     *    The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT
     *    The type of {@link Contents} being used to represent the contents
     *    of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @param data
     *    A `string` or {@link Buffer} containing the data
     *    to append to the contents of files passing through the stream.
     *      
     *    The type of data required for this argument is determined by
     *    the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    and (if set to `'auto'`), the
     *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *    options.
     * 
     * @param options
     *    {@link InjectionOptions Options} used to customize
     *    and control the behavior of the transformation.
     * 
     * @returns
     *    The {@link TransformedStream transformed stream}.
     * 
     * @see         {@link prepend `prepend()`}
     * @see         {@link insertAfter `insertAfter()`}
     * @see         {@link wrapContents `wrapContents()`}
     * 
     * @category    Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>
    > (
        data: Contents.BaseContents<ContentsT>,
        options?: InjectionOptions<ContentTypeT, Contents.BaseContents<ContentsT>> & { contentType?: ContentTypeT }
    ): TransformedStream;
    
    /**
     * Inject the data returned by the specified `handler` function
     * into the end of files passing through the stream.
     * 
     * To inject data into the *beginning* of files passing
     * through the stream, use {@link prepend `prepend()`}.
     * 
     * To insert data after one or more matching segments
     * within files passing through the stream,
     * use {@link insertBefore `insertBefore()`}.
     * 
     * To insert data both before and after the
     * contents of files passing through the stream,
     * use {@link wrapContents `wrapContents()`}.
     * 
     * @example
     * **Original File (`src/foobar.txt`):**
     * ```txt
     * foobar
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { append } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    append((file, contents) => ` [${file.basename}]`),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(append((file, contents) => ` [${file.basename}]`))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"));
     * ```
     * 
     * **Resulting File (`dist/foobar.txt`):**
     * ```txt
     * foobar [foobar.txt]
     * ```
     * 
     * @template ContentTypeT
     *    The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT
     *    The type of {@link Contents} being used to represent the contents
     *    of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @param handler
     *    A {@link InjectedContentsHandler function} that
     *    returns a `string` or {@link Buffer} containing the
     *    data to append to the contents of files passing through the stream.
     *      
     *    The handler function is called for each file that passes through
     *    the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *    has been specified). If an asynchronous handler function is provided,
     *    it will automatically be `await`ed.
     * 
     *    The type of data that has to be returned by the handler function
     *    is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    and (if set to `'auto'`), the
     *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *    options.
     * 
     *    Returning a falsy value (such as `false`, an empty `string` or {@link Buffer},
     *    or not returning anything at all) will cause no data to be appended
     *    to the contents of the current file being processed.
     *    This can be useful for conditionally applying transformations and
     *    filtering out specific files from being modified. However, you can
     *    also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} option
     *    to achieve the same effect.
     * 
     *    Despite the contents of the file or current chunk being passed
     *    to the handler function as the second argument, you should only
     *    return the data you want to append to the contents of the current file,
     *    and you do **not** need to return the contents of the file or chunk
     *    from the handler function.
     *      
     * @param options
     *    {@link InjectionOptions Options} used to customize
     *    and control the behavior of the transformation.
     * 
     * @returns
     *    The {@link TransformedStream transformed stream}.
     * 
     * @see         {@link prepend `prepend()`}
     * @see         {@link insertAfter `insertAfter()`}
     * @see         {@link wrapContents `wrapContents()`}
     * 
     * @category    Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>
    > (
        handler: InjectedContentsHandler<Contents.BaseContents<ContentsT>>,
        options?: InjectionOptions<ContentTypeT, Contents.BaseContents<ContentsT>> & { contentType?: ContentTypeT }
    ): TransformedStream;

}
/**
 * The implementation for the {@link append `append()`} function.
 */
const appendFn: append = getTransformationFunction(function append (
    dataOrHandler: InjectedContents,
    options?: InjectionOptions
): TransformedStream {

    return applyTransformation(
        (contents, file, chunk) => coreFunctions.append(dataOrHandler, options)(contents, file, chunk),
        {
            transformation: appendFn,
            transformationApi: TransformationApi.CORE,
            transformationArgs: arguments,
        },
        options,
        { chunkFilter: (chunk, details) => details.isLastChunk }
    );

});
/**
 * @hidden
 */
export const append = appendFn;

/**
 * Insert the specified data or the data returned by the
 * specified handler function before one or more matching segments
 * within the contents of the files passing through the stream.
 * 
 * To insert data *after* one or more matching segments
 * within the contents of the files passing through the
 * stream, use {@link insertAfter `insertAfter()`}.
 * 
 * To inject data before the beginning of files passing
 * through the stream, use {@link prepend `prepend()`}.
 * 
 * To insert data both before and after matching segments
 * within files passing through the stream,
 * use {@link wrapSelection `wrapSelection()`}.
 * 
 * @example
 * **Original File (`foobarbaz.txt`):**
 * ```txt
 * foo
 * bar
 * baz
 * ```
 * 
 * **TypeScript / JavaScript:**
 * ```ts
 * import gulp from "gulp";
 * import { pipeline } from "node:stream/promises";
 * import { insertBefore } from "gulp-transform-file/core";
 * 
 * // Using the recommended pattern
 * export default () => pipeline(
 *    gulp.src("foobar.txt"),
 *    insertBefore("foo", "[*] ")
 *    insertBefore(
 *       ["bar", "baz"],
 *       (match, target, file, chunk) => `[${match.index}] `
 *    ),
 *    gulp.dest("dist")
 * );
 * 
 * // Using the classic Gulp pattern
 * export default (cb) => gulp.src("foobar.txt")
 *    .pipe(insertBefore("foo", "[*] "))
 *    .on("error", cb)
 *    .pipe(insertBefore(
 *       ["bar", "baz"],
 *       (match, target, file, chunk) => `[${match.index}] `
 *    ))
 *    .on("error", cb)
 *    .pipe(gulp.dest("dist"));
 * ```
 * 
 * **Resulting File (`dist/foobarbaz.txt`):**
 * ```txt
 * [*] foo
 * [5] bar
 * [10] baz
 * ```
 * 
 * @see         {@link insertAfter `insertAfter()`}
 * @see         {@link prepend `prepend()`}
 * @see         {@link wrapSelection `wrapSelection()`}
 * 
 * @category    Transformation Functions
 * @function
 */
export interface insertBefore extends TransformationFunction<'insertBefore'> {

    /**
     * Insert the specified `data` before one or more
     * matching segments within the contents of the files
     * passing through the stream.
     * 
     * To insert data *after* one or more matching segments
     * within the contents of the files passing through the
     * stream, use {@link insertAfter `insertAfter()`}.
     * 
     * To inject data before the beginning of files passing
     * through the stream, use {@link prepend `prepend()`}.
     * 
     * To insert data both before and after matching segments
     * within the contents of the files passing through the stream,
     * use {@link wrapSelection `wrapSelection()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import gulp from "gulp";
     * import { pipeline } from "node:stream/promises";
     * import { insertBefore } from "gulp-transform-file/core";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    insertBefore("foo", "- "),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(insertBefore("foo", "- "))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"));
     * ```
     * 
     * **Resulting File (`dist/foobarbaz.txt`):**
     * ```txt
     * - foo
     * bar
     * baz
     * ```
     * 
     * @template ContentTypeT
     *    The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT
     *    The type of {@link Contents} being used to represent the contents
     *    of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT
     *    The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT
     *    The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *    option inferred from the `options` argument, if applicable.
     * 
     * @param target
     *    The targeted segment(s) to search for.
     * 
     *    When one or more targeted segments are {@link MatchTarget.DirectTarget directly specified},
     *   attempts to search for an exact match of the specified `string`(s)
     *   or {@link Buffer}(s). If a `string` target is specified and the
     *   {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *   option is used, attempts to search for an exact match of the
     *   `string`, ignoring its case.
     * 
     *    When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *    attempts to search for an exact match of the specified `string`
     *    or {@link Buffer}. If a `string` target is specified and the
     *    {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *    option is used, attempts to search for an exact match of the
     *    `string`, ignoring its case.
     *                          
     *    When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *    attempts to search for an exact match of *any* of the specified `string`
     *    or {@link Buffer} values. If a list of `string` targets is specified and the
     *    {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *    option is used, attempts to search for an exact match of any of the
     *    specified `string` values, ignoring their case.
     *                          
     *    When a {@link RegExp} object is specified, attempts to search for segments
     *    matching the specified pattern. Note that all of the following regex
     *    flags are optional and will be automatically added if they are not
     *    included in the specified regular expression:
     *    - {@link RegExp.prototype.global Global (`g`)}
     *      (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *      not set to `1`)
     *    - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *      (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *      option is used)
     *    - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *    The number of matches that the specified `target` can make in each
     *    file passing through the Gulp stream is determined by
     *    the {@link SearchOptions.BasicOptions.limit `limit`} option.
     *  
     * @param data
     *    A `string` or {@link Buffer} containing the data
     *    to insert before each of the segments matching the
     *    specified `target` in the contents of the files
     *    passing through the stream.
     *      
     *    The type of data required for this argument is determined by
     *    the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    and (if set to `'auto'`), the
     *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *    options.
     * 
     * @param options
     *    {@link InsertionOptions Options} used to customize
     *    and control the behavior of the transformation.
     * 
     * @returns
     *    The {@link TransformedStream transformed stream}.
     * 
     * @see         {@link insertAfter `insertAfter()`}
     * @see         {@link prepend `prepend()`}
     * @see         {@link wrapSelection `wrapSelection()`}
     * 
     * @category    Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        target: TargetT,
        data: Contents.BaseContents<ContentsT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

    /**
     * Insert the `data` returned by the specified `handler` function
     * before one or more matching segments within the contents
     * of the files passing through the stream.
     * 
     * To insert data *after* one or more matching segments
     * within the contents of the files passing through the
     * stream, use {@link insertAfter `insertAfter()`}.
     * 
     * To inject data before the beginning of files passing
     * through the stream, use {@link prepend `prepend()`}.
     * 
     * To insert data both before and after matching segments
     * within files passing through the stream,
     * use {@link wrapSelection `wrapSelection()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import gulp from "gulp";
     * import { pipeline } from "node:stream/promises";
     * import { insertBefore } from "gulp-transform-file/core";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    insertBefore(
     *       /\w+/,
     *       (match, target, file, chunk) => (match.startsWith("ba") ? "+" : "-") + " "
     *    ),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(insertBefore(
     *       /\w+/,
     *       (match, target, file, chunk) => (match.startsWith("ba") ? "+" : "-") + " "
     *    ))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"));
     * ```
     * 
     * **Resulting File (`dist/foobarbaz.txt`):**
     * ```txt
     * - foo
     * + bar
     * + baz
     * ```
     * 
     * @template ContentTypeT
     *    The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT
     *    The type of {@link Contents} being used to represent the contents
     *    of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT
     *    The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT
     *    The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *    option inferred from the `options` argument, if applicable.
     * 
     * @param target
     *    The targeted segment(s) to search for.
     * 
     *    When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *    attempts to search for an exact match of the specified `string`
     *    or {@link Buffer}. If a `string` target is specified and the
     *    {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *    option is used, attempts to search for an exact match of the
     *    `string`, ignoring its case.
     *                          
     *    When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *    attempts to search for an exact match of *any* of the specified `string`
     *    or {@link Buffer} values. If a list of `string` targets is specified and the
     *    {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *    option is used, attempts to search for an exact match of any of the
     *    specified `string` values, ignoring their case.
     *                          
     *    When a {@link RegExp} object is specified, attempts to search for segments
     *    matching the specified pattern. Note that all of the following regex
     *    flags are optional and will be automatically added if they are not
     *    included in the specified regular expression:
     *    - {@link RegExp.prototype.global Global (`g`)}
     *      (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *      not set to `1`)
     *    - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *      (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *      option is used)
     *    - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *    The number of matches that the specified `target` can make in each
     *    file passing through the Gulp stream is determined by
     *    the {@link SearchOptions.BasicOptions.limit `limit`} option.
     *  
     * @param handler
     *    A {@link InsertedContentsHandler function} that
     *    returns a `string` or {@link Buffer} containing the
     *    data to insert before each of the segments matching the
     *    specified `target` in the contents of the files
     *    passing through the stream.
     *      
     *    The handler function is called for every matching segment (up until the number
     *    of matches specified by {@link SearchOptions.BasicOptions.limit `limit`}) within each file
     *    that passes through the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *    has been specified). If an asynchronous handler function is provided,
     *    it will automatically be `await`ed.
     * 
     *    The type of data that has to be returned by the handler function
     *    is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    and (if set to `'auto'`), the
     *    {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *    options.
     * 
     *    Returning a falsy value (such as `false`, an empty `string` or {@link Buffer},
     *    or not returning anything at all) will cause no data to be inserted before
     *    the matching segment within the contents of the current file being processed.
     *    This can be useful for conditionally applying transformations and
     *    filtering out specific matches and/or files from being modified. However, you can
     *    also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} and
     *    {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} options
     *    to achieve the same effect.
     * 
     *    Despite the contents of the matching segment being passed
     *    to the handler function as part of the first argument, you should only
     *    return the data you want to insert before the matching segment within
     *    the contents of the current file being transformed, and you do **not**
     *    need to return the matching segment from the handler function.
     * 
     * @param options
     *    {@link InsertionOptions Options} used to customize
     *    and control the behavior of the transformation.
     * 
     * @returns
     *    The {@link TransformedStream transformed stream}.
     * 
     * @see         {@link insertAfter `insertAfter()`}
     * @see         {@link prepend `prepend()`}
     * @see         {@link wrapSelection `wrapSelection()`}
     * 
     * @category    Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        target: TargetT,
        handler: InsertedContentsHandler<Contents.BaseContents<ContentsT>, TargetT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

    /**
     * Insert the corresponding data before one or more
     * matching segments within the contents of the files
     * passing through the stream.
     * 
     * To insert data *after* one or more matching segments
     * within the contents of the files passing through the
     * stream, use {@link insertAfter `insertAfter()`}.
     * 
     * To inject data before the beginning of files passing
     * through the stream, use {@link prepend `prepend()`}.
     * 
     * To insert data both before and after matching segments
     * within files passing through the stream,
     * use {@link wrapSelection `wrapSelection()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import gulp from "gulp";
     * import { pipeline } from "node:stream/promises";
     * import { insertBefore } from "gulp-transform-file/core";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    insertBefore(new Map([
     *       ["foo", "- "],
     *       [/ba[rz]/, "+ "]
     *    ])),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(insertBefore(new Map([
     *       ["foo", "- "],
     *       [/ba[rz]/, "+ "]
     *    ])))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"));
     * ```
     * 
     * **Resulting File (`dist/foobarbaz.txt`):**
     * ```txt
     * - foo
     * + bar
     * + baz
     * ```
     * 
     * @template ContentTypeT
     *    The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *    inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT
     *    The type of {@link Contents} being used to represent the contents
     *    of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT
     *    The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT
     *    The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *    option inferred from the `options` argument, if applicable.
     * 
     * @param matchMap
     *    A {@link MatchTransformationMap map} of {@link MatchTarget}s to the corresponding
     *    `string` or {@link Buffer} to insert before the matching segments.
     * 
     *    The type of data being inserted required for this argument is determined by
     *    the {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`),
     *    the {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *    and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *    options.
     * 
     *    When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *    attempts to search for an exact match of the specified `string`
     *    or {@link Buffer}. If a `string` target is specified and the
     *    {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *    option is used, attempts to search for an exact match of the
     *    `string`, ignoring its case.
     *                          
     *    When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *    attempts to search for an exact match of *any* of the specified `string`
     *    or {@link Buffer} values. If a list of `string` targets is specified and the
     *    {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *    option is used, attempts to search for an exact match of any of the
     *    specified `string` values, ignoring their case.
     *                          
     *    When a {@link RegExp} object is specified, attempts to search for segments
     *    matching the specified pattern. Note that all of the following regex
     *    flags are optional and will be automatically added if they are not
     *    included in the specified regular expression:
     *    - {@link RegExp.prototype.global Global (`g`)}
     *      (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *      not set to `1`)
     *    - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *      (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *      option is used)
     *    - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *    The number of matches that each specified target can make
     *    in each file passing through the Gulp stream is determined
     *    by the {@link SearchOptions.BasicOptions.limit `limit`} option.
     * 
     * @param options
     *    {@link InsertionOptions Options} used to customize
     *    and control the behavior of the transformation.
     * 
     * @returns
     *    The {@link TransformedStream transformed stream}.
     * 
     * @see         {@link insertAfter `insertAfter()`}
     * @see         {@link prepend `prepend()`}
     * @see         {@link wrapSelection `wrapSelection()`}
     * 
     * @category    Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        matchMap: MatchTransformationMap<ContentsT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

}
/**
 * The implementation for the {@link insertBefore `insertBefore()`} function.
 */
const insertBeforeFn: insertBefore = getTransformationFunction(function insertBefore (
    targetOrReplacementMap: MatchTarget | MatchTransformationMap,
    dataOrOptions?: InsertedContents | InsertionOptions,
    options?: InsertionOptions
): TransformedStream {

    const transformationDetails = {
        transformation: insertBeforeFn,
        transformationApi: TransformationApi.CORE as const,
        transformationArgs: arguments
    };

    return applyTransformation(
        (contents, file, chunk) => coreFunctions.insertBefore(
            transformationDetails,
            targetOrReplacementMap,
            dataOrOptions,
            options
        )(contents, file, chunk),
        transformationDetails,
        options
    );

});
/**
 * @hidden
 */
export const insertBefore = insertBeforeFn;

/**
 * Insert the specified `string` or the `string` returned by the
 * specified handler function after one or more matching substrings
 * within each file passing through the stream.
 * 
 * This is the implementation overload of this function,
 * which is provided for the convenience of being able
 * to pass either a `string` or {@link InsertedContentsHandler callback function} 
 * to this function without having to explicitly cast to one or the other.
 * See the other function overloads for more information
 * about the different ways this function can be used.
 * 
 * To inject data after the end of each file passing
 * through the stream, use {@link append `append()`}.
 * 
 * To insert data both before and after matching substrings
 * within each file passing through the stream,
 * use {@link wrapSelection `wrapSelection()`}.
 * 
 * @example
 * **Original File (`foobarbaz.txt`):**
 * ```txt
 * foo
 * bar
 * baz
 * ```
 * 
 * **TypeScript / JavaScript:**
 * ```ts
 * gulp.src("foobarbaz.txt")
 *     .pipe(insertAfter("foo", " -"))
 *     .pipe(insertAfter(
 *         /\w+/,
 *         (match, target, file) => (match.startsWith("ba") ? " +" : "")
 *     ))
 *     .dest("dist");
 * ```
 * 
 * **Resulting File (`dist/foobarbaz.txt`):**
 * ```txt
 * foo -
 * bar +
 * baz +
 * ```
 * 
 * @see         {@link append `append()`}
 * @see         {@link wrapSelection `wrapSelection()`}
 * @see         {@link aliases.after `after()`}
 * @see         {@link aliases.insertAfterAll `insertAfterAll()`}
 * 
 * @category    Transformation Functions
 */
export interface insertAfter extends TransformationFunction<'insertAfter'> {

    /**
     * Insert the specified `data` after one or more
     * matching segments within the contents of the files
     * passing through the stream.
     * 
     * To insert data *before* one or more matching segments
     * within the contents of the files passing through the
     * stream, use {@link insertBefore `insertBefore()`}.
     * 
     * To inject data after the end of files passing
     * through the stream, use {@link append `append()`}.
     * 
     * To insert data both before and after matching segments
     * within the contents of the files passing through the stream,
     * use {@link wrapSelection `wrapSelection()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { insertAfter } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    insertAfter("foo", " -"),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(insertAfter("foo", " -"))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"))
     *    .on("finished", cb);
     * ```
     * 
     * **Resulting File (`dist/foobarbaz.txt`):**
     * ```txt
     * foo -
     * bar
     * baz
     * ```
     * 
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     * 
     * @param target                The targeted segment(s) to search for.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *                              The number of matches that the specified `target` can make in each
     *                              file passing through the Gulp stream is determined by
     *                              the {@link SearchOptions.BasicOptions.limit `limit`} option.
     *  
     * @param data                  A `string` or {@link Buffer} containing the data
     *                              to insert after each of the segments matching the
     *                              specified `target` in the contents of the files
     *                              passing through the stream.
     *      
     *                              The type of data required for this argument is determined by
     *                              the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     * @param options               {@link InsertionOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @returns                     The {@link TransformedStream transformed stream}.
     * 
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link append `append()`}
     * @see                         {@link wrapSelection `wrapSelection()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        target: TargetT,
        data: Contents.BaseContents<ContentsT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

    /**
     * Insert the `data` returned by the specified `handler` function
     * after one or more matching segments within the contents
     * of the files passing through the stream.
     * 
     * To insert data *before* one or more matching segments
     * within the contents of the files passing through the
     * stream, use {@link insertBefore `insertBefore()`}.
     * 
     * To inject data after the beginning of files passing
     * through the stream, use {@link append `append()`}.
     * 
     * To insert data both before and after matching segments
     * within files passing through the stream,
     * use {@link wrapSelection `wrapSelection()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { insertAfter } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    insertAfter(
     *       /\w+/,
     *       (match, target, file, chunk) => " " + (match.startsWith("ba") ? "+" : "-")
     *    ),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(insertAfter(
     *       /\w+/,
     *       (match, target, file, chunk) => " " + (match.startsWith("ba") ? "+" : "-")
     *    ))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"))
     *    .on("finished", cb);
     * ```
     * 
     * **Resulting File (`dist/foobarbaz.txt`):**
     * ```txt
     * foo -
     * bar +
     * baz +
     * ```
     * 
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     * 
     * @param target                The targeted segment(s) to search for.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *                              The number of matches that the specified `target` can make in each
     *                              file passing through the Gulp stream is determined by
     *                              the {@link SearchOptions.BasicOptions.limit `limit`} option.
     *  
     * @param handler               A {@link InsertedContentsHandler function} that
     *                              returns a `string` or {@link Buffer} containing the
     *                              data to insert after each of the segments matching the
     *                              specified `target` in the contents of the files
     *                              passing through the stream.
     *      
     *                              The handler function is called for every matching segment (up until the number
     *                              of matches specified by {@link SearchOptions.BasicOptions.limit `limit`}) within each file
     *                              that passes through the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                              has been specified). If an asynchronous handler function is provided,
     *                              it will automatically be `await`ed.
     * 
     *                              The type of data that has to be returned by the handler function
     *                              is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     *                              Returning a falsy value (such as `false`, an empty `string` or {@link Buffer},
     *                              or not returning anything at all) will cause no data to be inserted after
     *                              the matching segment within the contents of the current file being processed.
     *                              This can be useful for conditionally applying transformations and
     *                              filtering out specific matches and/or files from being modified. However, you can
     *                              also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} and
     *                              {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} options
     *                              to achieve the same effect.
     * 
     *                              Despite the contents of the matching segment being passed
     *                              to the handler function as part of the first argument, you should only
     *                              return the data you want to insert after the matching segment within
     *                              the contents of the current file being transformed, and you do **not**
     *                              need to return the matching segment from the handler function.
     * 
     * @param options               {@link InsertionOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @returns                     The {@link TransformedStream transformed stream}.
     * 
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link append `append()`}
     * @see                         {@link wrapSelection `wrapSelection()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        target: TargetT,
        handler: InsertedContentsHandler<Contents.BaseContents<ContentsT>, TargetT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

    /**
     * Insert the corresponding data after one or more
     * matching segments within the contents of the files
     * passing through the stream.
     * 
     * To insert data *before* one or more matching segments
     * within the contents of the files passing through the
     * stream, use {@link insertBefore `insertBefore()`}.
     * 
     * To inject data after the beginning of files passing
     * through the stream, use {@link append `append()`}.
     * 
     * To insert data both before and after matching segments
     * within files passing through the stream,
     * use {@link wrapSelection `wrapSelection()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { insertAfter } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    insertAfter(new Map([
     *       ["foo", " -"],
     *       [/ba[rz]/, " +"]
     *    ])),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(insertAfter(new Map([
     *       ["foo", " -"],
     *       [/ba[rz]/, " +"]
     *    ])))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"))
     *    .on("finished", cb);
     * ```
     * 
     * **Resulting File (`dist/foobarbaz.txt`):**
     * ```txt
     * foo -
     * bar +
     * baz +
     * ```
     * 
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     * 
     * @param matchMap              A {@link MatchTransformationMap map} of {@link MatchTarget}s to the corresponding
     *                              `string` or {@link Buffer} to insert after the matching segments.
     * 
     *                              The type of data being inserted required for this argument is determined by
     *                              the {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`),
     *                              the {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *                              The number of matches that each specified target can make
     *                              in each file passing through the Gulp stream is determined
     *                              by the {@link SearchOptions.BasicOptions.limit `limit`} option.
     * 
     * @param options               {@link InsertionOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @returns                     The {@link TransformedStream transformed stream}.
     * 
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link append `append()`}
     * @see                         {@link wrapSelection `wrapSelection()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        matchMap: MatchTransformationMap<ContentsT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

}
/**
 * @hidden
 */
export const insertAfterFn: insertAfter = getTransformationFunction(function insertAfter (
    targetOrReplacementMap: MatchTarget | MatchTransformationMap,
    dataOrOptions?: InsertedContents | InsertionOptions,
    options?: InsertionOptions
): TransformedStream {

    const transformationDetails = {
        transformation: insertAfterFn,
        transformationApi: TransformationApi.CORE as const,
        transformationArgs: arguments
    };

    return applyTransformation(
        (contents, file, chunk) => coreFunctions.insertAfter(
            transformationDetails,
            targetOrReplacementMap,
            dataOrOptions,
            options
        )(contents, file, chunk),
        transformationDetails,
        options
    );

});
/**
 * @hidden
 */
export const insertAfter = insertAfterFn;

/**
 * Wrap the contents of files passing through
 * the stream with the specified data or the
 * data returned by the designated handler function.
 * 
 * This is an implementation overload of this function,
 * which is provided for the convenience of being able
 * to either directly pass the data or provide a
 * {@link InjectedContentsHandler callback function} 
 * without having to explicitly cast to one or the other.
 * See the other function overloads for more information
 * about the different ways this function can be used.
 * 
 * To wrap one or more matching segments within
 * files passing through the stream,
 * use {@link wrapSelection `wrapSelection()`}.
 * 
 * To inject data into only the beginning
 * or end of files passing through the stream,
 * use {@link prepend `prepend()`} or {@link append `append()`}.
 * 
 * @example
 * **Original File (`foobar.txt`):**
 * ```txt
 * foobar
 * ```
 * 
 * **TypeScript / JavaScript:**
 * ```ts
 * import { wrapContents } from "gulp-transform-file/core";
 * import { pipeline } from "node:stream/promises";
 * import gulp from "gulp";
 * 
 * // Using the recommended pattern
 * export default () => pipeline(
 *    gulp.src("foobar.txt"),
 *    wrapContents(" * "),
 *    wrapContents((file, contents) => filename),
 *    gulp.dest("dist")
 * );
 * 
 * // Using the classic Gulp pattern
 * export default (cb) => gulp.src("foobar.txt")
 *    .pipe(wrapContents(" * "))
 *    .on("error", cb)
 *    .pipe(wrapContents((file, contents) => filename))
 *    .on("error", cb)
 *    .pipe(gulp.dest("dist"))
 *    .on("finished", cb);
 * ```
 * 
 * **Resulting File (`dist/foobar.txt`):**
 * ```txt
 * foobar.txt * foobar * foobar.txt
 * ```
 * 
 * @see         {@link prepend `prepend()`}
 * @see         {@link append `append()`}
 * @see         {@link wrapSelection `wrapSelection()`}
 * @see         {@link aliases.wrap `wrap()`}
 * 
 * @category    Transformation Functions
 */
export interface wrapContents extends TransformationFunction<'wrapContents'> {

    /**
     * Wrap the contents of files passing through
     * the stream with the specified `data`.
     * 
     * To wrap one or more matching segments within
     * files passing through the stream,
     * use {@link wrapSelection `wrapSelection()`}.
     * 
     * To inject data into only the beginning
     * or end of files passing through the stream,
     * use {@link prepend `prepend()`} or {@link append `append()`}.
     * 
     * @example
     * **Original File (`src/foobar.txt`):**
     * ```txt
     * foobar
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapContents } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapContents("*"),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(wrapContents("*"))
     *    .on("error", cb)
     *    .dest("dist")
     *    .on("finish", cb);
     * ```
     * 
     * **Resulting File (`dist/foobar.txt`):**
     * ```txt
     * *foobar*
     * ```
     * 
     * @template ContentTypeT   The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT      The type of {@link Contents} being used to represent the contents
     *                          of the files being transformed, which is inferred from `ContentTypeT`.
     *  
     * @param data              A `string` or {@link Buffer} containing the data to wrap
     *                          the contents of files passing through the stream with.
     * 
     *                          The type of data required for this argument is determined by
     *                          the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          and (if set to `'auto'`), the
     *                          {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                          and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                          options.
     * 
     * @param options           {@link InjectionOptions Options} used to customize
     *                          and control the behavior of the transformation.
     * 
     * @returns                 The {@link TransformedStream transformed stream}.
     * 
     * @see                     {@link prepend `prepend()`}
     * @see                     {@link append `append()`}
     * @see                     {@link wrapSelection `wrapSelection()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>
    > (
        data: Contents.BaseContents<ContentsT>,
        options?: InjectionOptions<ContentTypeT, Contents.BaseContents<ContentsT>> & { contentType?: ContentTypeT }
    ): TransformedStream;

    /**
     * Wrap the contents of files passing through
     * the stream with the data returned by
     * the specified `handler` function.
     * 
     * To wrap one or more matching segments within
     * files passing through the stream,
     * use {@link wrapSelection `wrapSelection()`}.
     * 
     * To inject data into only the beginning
     * or end of files passing through the stream,
     * use {@link prepend `prepend()`} or {@link append `append()`}.
     * 
     * @example
     * **Original File (`src/foobar.txt`):**
     * ```txt
     * foobar
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapContents } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapContents((file, contents) => `[${filename}]`)),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export defualt () => gulp.src("src/foobar.txt")
     *    .pipe(wrapContents((file, contents) => `[${filename}]`))
     *    .on("error",, cb)
     *    .dest("dist")
     *    .on("finish", cb);
     * ```
     * 
     * **Resulting File (`dist/foobar.txt`):**
     * ```txt
     * [foobar.txt]foobar[foobar.txt]
     * ```
     * 
     * @template ContentTypeT   The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT      The type of {@link Contents} being used to represent the contents
     *                          of the files being transformed, which is inferred from `ContentTypeT`.
     *  
     * @param handler           A {@link InjectedContentsHandler function} that
     *                          returns a `string` or {@link Buffer} containing the
     *                          data to wrap the contents of files passing through the stream with.
     *      
     *                          The handler function is called for each file that passes through
     *                          the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                          has been specified). If an asynchronous handler function is provided,
     *                          it will automatically be `await`ed.
     * 
     *                          The type of data that has to be returned by the handler function
     *                          is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          and (if set to `'auto'`), the
     *                          {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                          and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                          options.
     * 
     *                          Returning a falsy value from a handler function (such as `false`,
     *                          an empty `string` or {@link Buffer}, or not returning anything at all)
     *                          will cause no data to be inserted before or after the contents of the current file
     *                          being processed. This can be useful for conditionally applying transformations
     *                          and filtering out specific files from being modified. However, you can
     *                          also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} option
     *                          to achieve the same effect.
     * 
     *                          Despite the contents of the file or current chunk being passed
     *                          to the handler function as the second argument, you should only
     *                          return the data you want to wrap the contents of the current file with,
     *                          and you do **not** need to return the contents of the file or chunk
     *                          from the handler function.
     * 
     * @param options           {@link InjectionOptions Options} used to filter out
     *                          files and control the behavior of the transformation.
     * 
     * @returns                 The {@link TransformedStream transformed stream}.
     * 
     * @see                     {@link prepend `prepend()`}
     * @see                     {@link append `append()`}
     * @see                     {@link wrapSelection `wrapSelection()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>
    > (
        handler: InjectedContentsHandler<ContentsT>,
        options?: InjectionOptions<ContentTypeT, Contents.BaseContents<ContentsT>> & { contentType?: ContentTypeT }
    ): TransformedStream;

    /**
     * Wrap the contents of files passing through
     * the stream with the designated `before`
     * and `after` data.
     * 
     * To wrap one or more matching segments within
     * file passing through the stream,
     * use {@link wrapSelection `wrapSelection()`}.
     * 
     * To inject data into only the beginning
     * or end of files passing through the stream,
     * use {@link prepend `prepend()`} or {@link append `append()`}.
     * 
     * @example
     * **Original File (`src/foobar.txt`):**
     * ```txt
     * foobar
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapContents } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapContents("---> ", " <---"),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(wrapContents("---> ", " <---"))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"))
     *    .on("finished", cb);
     * ```
     * 
     * **Resulting File (`dist/foobar.txt`):**
     * ```txt
     * ---> foobar <---
     * ```
     * 
     * @template ContentTypeT   The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT      The type of {@link Contents} being used to represent the contents
     *                          of the files being transformed, which is inferred from `ContentTypeT`.
     *  
     * @param before            A `string` or {@link Buffer} containing the data
     *                          to insert *before* the contents of files passing
     *                          through the stream.
     * 
     *                          The type of data required for this argument is determined by
     *                          the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          and (if set to `'auto'`), the
     *                          {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                          and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                          options.
     * 
     * @param after             A `string` or {@link Buffer} containing the data
     *                          to insert *after* the contents of files passing
     *                          through the stream.
     * 
     *                          The type of data required for this argument is determined by
     *                          the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          and (if set to `'auto'`), the
     *                          {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                          and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                          options.
     * 
     * @param options           {@link InjectionOptions Options} used to customize
     *                          and control the behavior of the transformation.
     * 
     * @returns                 The {@link TransformedStream transformed stream}.
     * 
     * @see                     {@link prepend `prepend()`}
     * @see                     {@link append `append()`}
     * @see                     {@link wrapSelection `wrapSelection()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>
    > (
        before: Contents.BaseContents<ContentsT>,
        after: Contents.BaseContents<ContentsT>,
        options?: InjectionOptions<ContentTypeT, Contents.BaseContents<ContentsT>> & { contentType?: ContentTypeT }
    ): TransformedStream;

    /**
     * Wrap the contents of files passing through
     * the stream with the data returned by the
     * designated `before` handler function and
     * `after` data.
     * 
     * To wrap one or more matching segments within
     * files passing through the stream,
     * use {@link wrapSelection `wrapSelection()`}.
     * 
     * To inject data into only the beginning
     * or end of files passing through the stream,
     * use {@link prepend `prepend()`} or {@link append `append()`}.
     * 
     * @example
     * **Original File (`src/foobar.txt`):**
     * ```txt
     * foobar
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapContents } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapContents((file, contents) => `[${filename}] `, " <---")),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(wrapContents((file, contents) => `[${filename}] `, " <---")))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"))
     *    .on("finished", cb);
     * ```
     * 
     * **Resulting File (`dist/foobar.txt`):**
     * ```txt
     * [foobar.txt] foobar <---
     * ```
     * 
     * @template ContentTypeT   The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT      The type of {@link Contents} being used to represent the contents
     *                          of the files being transformed, which is inferred from `ContentTypeT`.
     *  
     * @param before            A {@link InjectedContentsHandler function} that
     *                          returns a `string` or {@link Buffer} containing the
     *                          data to insert *before* the contents of files passing through the stream.
     *      
     *                          The handler function is called for each file that passes through
     *                          the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                          has been specified). If an asynchronous handler function is provided,
     *                          it will automatically be `await`ed.
     * 
     *                          The type of data that has to be returned by the handler function
     *                          is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          and (if set to `'auto'`), the
     *                          {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                          and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                          options.
     * 
     *                          Returning a falsy value from a handler function (such as `false`,
     *                          an empty `string` or {@link Buffer}, or not returning anything at all)
     *                          will cause no data to be inserted before the contents of the current file
     *                          being processed. This can be useful for conditionally applying transformations
     *                          and filtering out specific files from being modified. However, you can
     *                          also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} option
     *                          to achieve the same effect.
     * 
     *                          Despite the contents of the file or current chunk being passed
     *                          to the handler function as the second argument, you should only
     *                          return the data you want to insert before the contents of the current file,
     *                          and you do **not** need to return the contents of the file or chunk
     *                          from the handler function.
     * 
     * @param after             A `string` or {@link Buffer} containing the data
     *                          to insert *after* the contents of files passing
     *                          through the stream.
     * 
     *                          The type of data required for this argument is determined by
     *                          the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          and (if set to `'auto'`), the
     *                          {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                          and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                          options.
     * 
     * @param options           {@link InjectionOptions Options} used to customize
     *                          and control the behavior of the transformation.
     * 
     * @returns                 The {@link TransformedStream transformed stream}.
     * 
     * @see                     {@link prepend `prepend()`}
     * @see                     {@link append `append()`}
     * @see                     {@link wrapSelection `wrapSelection()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>
    > (
        before: InjectedContentsHandler<Contents.BaseContents<ContentsT>>,
        after: Contents.BaseContents<ContentsT>,
        options?: InjectionOptions<ContentTypeT, Contents.BaseContents<ContentsT>> & { contentType?: ContentTypeT }
    ): TransformedStream;

    /**
     * Wrap the contents of files passing through
     * the stream with the specified `before` data
     * and the data returned by the designated
     * `after` handler function.
     * 
     * To wrap one or more matching segments within
     * files passing through the stream,
     * use {@link wrapSelection `wrapSelection()`}.
     * 
     * To inject data into only the beginning
     * or end of files passing through the stream,
     * use {@link prepend `prepend()`} or {@link append `append()`}.
     * 
     * @example
     * **Original File (`src/foobar.txt`):**
     * ```txt
     * foobar
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapContents } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapContents("---> ", (file, contents) => ` [${filename}]`))),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(wrapContents("---> ", (file, contents) => ` [${filename}]`)))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"))
     *    .on("finished", cb);
     * ```
     * 
     * **Resulting File (`dist/foobar.txt`):**
     * ```txt
     * ---> foobar [foobar.txt]
     * ```
     * 
     * @template ContentTypeT   The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT      The type of {@link Contents} being used to represent the contents
     *                          of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @param before            A `string` or {@link Buffer} containing the data
     *                          to insert *before* the contents of files passing
     *                          through the stream.
     * 
     *                          The type of data required for this argument is determined by
     *                          the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          and (if set to `'auto'`), the
     *                          {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                          and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                          options.
     * 
     * @param after             A {@link InjectedContentsHandler function} that
     *                          returns a `string` or {@link Buffer} containing the data to
     *                          insert *after* the contents of files passing through the stream.
     *      
     *                          The handler function is called for each file that passes through
     *                          the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                          has been specified). If an asynchronous handler function is provided,
     *                          it will automatically be `await`ed.
     * 
     *                          The type of data that has to be returned by the handler function
     *                          is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          and (if set to `'auto'`), the
     *                          {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                          and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                          options.
     * 
     *                          Returning a falsy value from a handler function (such as `false`,
     *                          an empty `string` or {@link Buffer}, or not returning anything at all)
     *                          will cause no data to be inserted after the contents of the current file
     *                          being processed. This can be useful for conditionally applying transformations
     *                          and filtering out specific files from being modified. However, you can
     *                          also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} option
     *                          to achieve the same effect.
     * 
     *                          Despite the contents of the file or current chunk being passed
     *                          to the handler function as the second argument, you should only
     *                          return the data you want to insert after the contents of the current file,
     *                          and you do **not** need to return the contents of the file or chunk
     *                          from the handler function.
     * 
     * @param options           {@link InjectionOptions Options} used to customize
     *                          and control the behavior of the transformation.
     * 
     * @returns                 The {@link TransformedStream transformed stream}.
     * 
     * @see                     {@link prepend `prepend()`}
     * @see                     {@link append `append()`}
     * @see                     {@link wrapSelection `wrapSelection()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>
    > (
        before: Contents.BaseContents<ContentsT>,
        after: InjectedContentsHandler<Contents.BaseContents<ContentsT>>,
        options?: InjectionOptions<ContentTypeT, Contents.BaseContents<ContentsT>> & { contentType?: ContentTypeT }
    ): TransformedStream;

    /**
     * Wrap the contents of files passing through
     * the stream with the data returned by the
     * designated `before` and `after` handler functions.
     * 
     * To wrap one or more matching segments within
     * files passing through the stream,
     * use {@link wrapSelection `wrapSelection()`}.
     * 
     * To inject data into only the beginning
     * or end of files passing through the stream,
     * use {@link prepend `prepend()`} or {@link append `append()`}.
     * 
     * @example
     * **Original File (`src/foobar.txt`):**
     * ```txt
     * foobar
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapContents } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapContents(
     *         (file, contents) => `[${file.stem}] `,
     *         (file, contents) => ` [${file.extname}]`
     *     ),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(wrapContents(
     *         (file, contents) => `[${file.stem}] `,
     *         (file, contents) => ` [${file.extname}]`
     *     ))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"))
     *    .on("finished", cb);
     * ```
     * 
     * **Resulting File (`dist/foobar.txt`):**
     * ```txt
     * [foobar] foobar [.txt]
     * ```
     * 
     * @template ContentTypeT   The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT      The type of {@link Contents} being used to represent the contents
     *                          of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @param before            A {@link InjectedContentsHandler function} that
     *                          returns a `string` or {@link Buffer} containing the
     *                          data to insert *before* the contents of files passing through the stream.
     *      
     *                          The handler function is called for each file that passes through
     *                          the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                          has been specified). If an asynchronous handler function is provided,
     *                          it will automatically be `await`ed.
     * 
     *                          The type of data that has to be returned by the handler function
     *                          is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          and (if set to `'auto'`), the
     *                          {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                          and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                          options.
     * 
     *                          Returning a falsy value from a handler function (such as `false`,
     *                          an empty `string` or {@link Buffer}, or not returning anything at all)
     *                          will cause no data to be inserted before the contents of the current file
     *                          being processed. This can be useful for conditionally applying transformations
     *                          and filtering out specific files from being modified. However, you can
     *                          also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} option
     *                          to achieve the same effect.
     * 
     *                          Despite the contents of the file or current chunk being passed
     *                          to the handler function as the second argument, you should only
     *                          return the data you want to insert before the contents of the current file,
     *                          and you do **not** need to return the contents of the file or chunk
     *                          from the handler function.
     * 
     * @param after             A {@link InjectedContentsHandler function} that
     *                          returns a `string` or {@link Buffer} containing the data to
     *                          insert *after* the contents of files passing through the stream.
     *      
     *                          The handler function is called for each file that passes through
     *                          the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                          has been specified). If an asynchronous handler function is provided,
     *                          it will automatically be `await`ed.
     * 
     *                          The type of data that has to be returned by the handler function
     *                          is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                          and (if set to `'auto'`), the
     *                          {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                          and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                          options.
     * 
     *                          Returning a falsy value from a handler function (such as `false`,
     *                          an empty `string` or {@link Buffer}, or not returning anything at all)
     *                          will cause no data to be inserted after the contents of the current file
     *                          being processed. This can be useful for conditionally applying transformations
     *                          and filtering out specific files from being modified. However, you can
     *                          also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} option
     *                          to achieve the same effect.
     * 
     *                          Despite the contents of the file or current chunk being passed
     *                          to the handler function as the second argument, you should only
     *                          return the data you want to insert after the contents of the current file,
     *                          and you do **not** need to return the contents of the file or chunk
     *                          from the handler function.
     * 
     * @param options           {@link InjectionOptions Options} used to customize
     *                          and control the behavior of the transformation.
     * 
     * @returns                 The {@link TransformedStream transformed stream}.
     * 
     * @see                     {@link prepend `prepend()`}
     * @see                     {@link append `append()`}
     * @see                     {@link wrapSelection `wrapSelection()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>
    > (
        before: InjectedContentsHandler<Contents.BaseContents<ContentsT>>,
        after: InjectedContentsHandler<Contents.BaseContents<ContentsT>>,
        options?: InjectionOptions<ContentTypeT, Contents.BaseContents<ContentsT>> & { contentType?: ContentTypeT }
    ): TransformedStream;

}
/**
 * @hidden
 */
export const wrapContentsFn: wrapContents = getTransformationFunction(function wrapContents (
    arg1: InjectedContents,
    arg2?: InjectedContents | InjectionOptions,
    arg3?: InjectionOptions
): TransformedStream {

    return applyTransformation(
        (contents, file, chunk) => coreFunctions.wrapContents(arg1, arg2, arg3)(contents, file, chunk),
        {
            transformation: wrapContentsFn,
            transformationApi: TransformationApi.CORE,
            transformationArgs: arguments
        },
        (typeof arg2 == 'object' && !(arg2 instanceof Buffer))
            ? arg2 as InjectionOptions
            : arg3,
        { chunkFilter: (chunk, details) => (details.isFirstChunk || details.isLastChunk) }
    );

});
/**
 * @hidden
 */
export const wrapContents = wrapContentsFn;

/**
 * Wrap one or more substrings within each file
 * passing through the stream with the specified `string`
 * or the `string` returned by the designed handler function.
 * 
 * This is an implementation overload of this function,
 * which is provided for the convenience of being able
 * to pass either a `string` or {@link InjectedContentsHandler callback function} 
 * to this function without having to explicitly cast to one or the other.
 * See the other function overloads for more information
 * about the different ways this function can be used.
 * 
 * To wrap the contents of files passing through
 * the stream, use {@link wrapContents `wrapContents()`}.
 * 
 * To inject data into only the beginning or end
 * of matching segments within each file passing through the stream,
 * use {@link insertBefore `insertBefore()`} or {@link insertAfter `insertAfter()`}.
 * 
 * @example
 * **Original File (`foobarbaz.txt`):**
 * ```txt
 * foo
 * bar
 * baz
 * ```
 * 
 * **TypeScript / JavaScript:**
 * ```ts
 * gulp.src("path/to/src")
 *     .pipe(wrapSelection("foo", "_"))
 *     .pipe(wrapSelection(
 *         /\w+/,
 *         (match, target, file) => (match.startsWith("ba") ? "*" : "")
 *     ))
 *     .dest("path/to/dest");
 * ```
 * 
 * **Resulting File (`output/foobarbaz.txt`):**
 * ```txt
 * _foo_
 * *bar*
 * *baz*
 * ```
 * 
 * @see         {@link insertBefore `insertBefore()`}
 * @see         {@link insertAfter `insertAfter()`}
 * @see         {@link wrapContents `wrapContents()`}
 * @see         {@link aliases.wrap `wrap()`}
 * @see         {@link aliases.wrapAllSelections `wrapAllSelections()`}
 * 
 * @category    Transformation Functions
 */
export interface wrapSelection extends TransformationFunction<'wrapSelection'> {
    
    /**
     * Wrap one or more segments within the contents of the files
     * passing through the stream with the specified `data`.
     * 
     * To wrap the contents of files passing through
     * the stream, use {@link wrapContents `wrapContents()`}.
     * 
     * To inject data into only the beginning or end
     * of matching segments within each file passing through the stream,
     * use {@link insertBefore `insertBefore()`} or {@link insertAfter `insertAfter()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapSelection } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapSelection("foo", "_"),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(wrapSelection("foo", "_"))
     *    .on("error", cb)
     *    .dest("dist")
     *    .on("finish", cb);
     * ```
     * 
     * **Resulting File (`dist/foobarbaz.txt`):**
     * ```txt
     * _foo_
     * bar
     * baz
     * ```
     *
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     *   
     * @param target                The targeted segment(s) to search for.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *                              The number of matches that the specified `target` can make in each
     *                              file passing through the Gulp stream is determined by
     *                              the {@link SearchOptions.BasicOptions.limit `limit`} option.
     *  
     * @param data                  A `string` or {@link Buffer} containing the data
     *                              to wrap each of the segments matching the
     *                              specified `target` with.
     *      
     *                              The type of data required for this argument is determined by
     *                              the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     * @param options               {@link InsertionOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link insertAfter `insertAfter()`}
     * @see                         {@link wrapContents `wrapContents()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        target: TargetT,
        data: Contents.BaseContents<ContentsT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

    /**
     * Wrap one or more matching segments within the contents of the files
     * passing through the stream with the data returned by the
     * specified `handler` function.
     * 
     * To wrap the contents of files passing through
     * the stream, use {@link wrapContents `wrapContents()`}.
     * 
     * To inject data into only the beginning or end
     * of matching segments within each file passing through the stream,
     * use {@link insertBefore `insertBefore()`} or {@link insertAfter `insertAfter()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapSelection } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapSelection(
     *       /\w+/,
     *       (match, target, file, chunk) => (match.startsWith("ba") ? "*" : "_")
     *    ),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(wrapSelection(
     *       /\w+/,
     *       (match, target, file, chunk) => (match.startsWith("ba") ? "*" : "_")
     *    ))
     *    .on("error", cb)
     *    .dest("dist")
     *    .on("finish", cb);
     * ```
     * 
     * **Resulting File (`output/foobar.txt`):**
     * ```txt
     * _foo_
     * *bar*
     * *baz*
     * ```
     *  
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     *
     * @param target                The targeted segment(s) to search for.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *                              The number of matches that the specified `target` can make in each
     *                              file passing through the Gulp stream is determined by
     *                              the {@link SearchOptions.BasicOptions.limit `limit`} option.
     *  
     * @param handler               A {@link InsertedContentsHandler function} that
     *                              returns a `string` or {@link Buffer} containing the
     *                              data to wrap each of the segments matching the
     *                              specified `target` with.
     *      
     *                              The handler function is called for every matching segment (up until the number
     *                              of matches specified by {@link SearchOptions.BasicOptions.limit `limit`}) within each file
     *                              that passes through the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                              has been specified). If an asynchronous handler function is provided,
     *                              it will automatically be `await`ed.
     * 
     *                              The type of data that has to be returned by the handler function
     *                              is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     *                              Returning a falsy value (such as `false`, an empty `string` or {@link Buffer},
     *                              or not returning anything at all) will cause no data to be inserted around
     *                              the matching segment within the contents of the current file being processed.
     *                              This can be useful for conditionally applying transformations and
     *                              filtering out specific matches and/or files from being modified. However, you can
     *                              also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} and
     *                              {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} options
     *                              to achieve the same effect.
     * 
     *                              Despite the contents of the matching segment being passed
     *                              to the handler function as part of the first argument, you should only
     *                              return the data you want to wrap the matching segment within
     *                              the contents of the current file being transformed with, and you do **not**
     *                              need to return the matching segment from the handler function.
     * 
     * @param options               {@link InsertionOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link insertAfter `insertAfter()`}
     * @see                         {@link wrapContents `wrapContents()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        target: TargetT,
        handler: InsertedContentsHandler<Contents.BaseContents<ContentsT>, TargetT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

    /**
     * Wrap one or more matching segments within the contents
     * of the files passing through the stream with the specified
     * `before` and `after` data.
     * 
     * To wrap the contents of files passing through
     * the stream, use {@link wrapContents `wrapContents()`}.
     * 
     * To inject data into only the beginning or end
     * of matching segments within each file passing through the stream,
     * use {@link insertBefore `insertBefore()`} or {@link insertAfter `insertAfter()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapSelection } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapSelection("foo", "---> ", " <---")
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(wrapSelection("foo", "---> ", " <---"))
     *    .on("error", cb)
     *    .dest("dist")
     *    .on("finish", cb);
     * ```
     * 
     * **Resulting File (`output/foobar.txt`):**
     * ```txt
     * ---> foo <---
     * bar
     * baz
     * ```
     * 
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     *   
     * @param target                The targeted segment(s) to search for.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     * 
     *                              The number of matches that the specified `target` can make in each
     *                              file passing through the Gulp stream is determined by
     *                              the {@link SearchOptions.BasicOptions.limit `limit`} option.
     * 
     * @param before                A `string` or {@link Buffer} containing the data
     *                              to insert *before* each of the segments matching the
     *                              specified `target`.
     *      
     *                              The type of data required for this argument is determined by
     *                              the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     * @param after                 A `string` or {@link Buffer} containing the data
     *                              to insert *after* each of the segments matching the
     *                              specified `target`.
     * 
     *                              The type of data required for this argument is determined by
     *                              the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     * @param options               {@link InsertionOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link insertAfter `insertAfter()`}
     * @see                         {@link wrapContents `wrapContents()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        target: TargetT,
        before: Contents.BaseContents<ContentsT>,
        after: Contents.BaseContents<ContentsT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

    /**
     * Wrap one or more matching segments within the
     * contents of the files passing through the stream
     * with the data returned by the designated `before` handler
     * function and the specified `after` data.
     * 
     * To wrap the contents of files passing through
     * the stream, use {@link wrapContents `wrapContents()`}.
     * 
     * To inject data into only the beginning or end
     * of matching segments within each file passing through the stream,
     * use {@link insertBefore `insertBefore()`} or {@link insertAfter `insertAfter()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapSelection } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapSelection(
     *       /\w+/,
     *       (match, target, file, chunk) => (match.startsWith("ba") ? "+" : "-") + " ",
     *       " *"
     *    ),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(wrapSelection(
     *       /\w+/,
     *       (match, target, file, chunk) => (match.startsWith("ba") ? "+" : "-") + " ",
     *       " *"
     *    ))
     *    .on("error", cb)
     *    .dest("dist")
     *    .on("finish", cb);
     * ```
     * 
     * **Resulting File (`output/foobar.txt`):**
     * ```txt
     * - foo *
     * + bar *
     * + baz *
     * ```
     *  
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     *   
     * @param target                The targeted segment(s) to search for.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *                              The number of matches that the specified `target` can make in each
     *                              file passing through the Gulp stream is determined by
     *                              the {@link SearchOptions.BasicOptions.limit `limit`} option.
     *  
     * @param before                A {@link InsertedContentsHandler function} that
     *                              returns a `string` or {@link Buffer} containing the
     *                              data to insert *before* each of the segments matching the
     *                              specified `target`.
     *      
     *                              The handler function is called for every matching segment (up until the number
     *                              of matches specified by {@link SearchOptions.BasicOptions.limit `limit`}) within each file
     *                              that passes through the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                              has been specified). If an asynchronous handler function is provided,
     *                              it will automatically be `await`ed.
     * 
     *                              The type of data that has to be returned by the handler function
     *                              is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     *                              Returning a falsy value (such as `false`, an empty `string` or {@link Buffer},
     *                              or not returning anything at all) will cause no data to be inserted before
     *                              the matching segment within the contents of the current file being processed.
     *                              This can be useful for conditionally applying transformations and
     *                              filtering out specific matches and/or files from being modified. However, you can
     *                              also often use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} and
     *                              {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} options
     *                              to achieve the same effect.
     * 
     *                              Despite the contents of the matching segment being passed
     *                              to the handler function as part of the first argument, you should only
     *                              return the data you want to insert before the matching segment within
     *                              the contents of the current file being transformed, and you do **not**
     *                              need to return the matching segment from the handler function.
     * 
     * @param after                 A `string` or {@link Buffer} containing the data
     *                              to insert *after* each of the segments matching the
     *                              specified `target`.
     *      
     *                              The type of data required for this argument is determined by
     *                              the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     * @param options               {@link InsertionOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link insertAfter `insertAfter()`}
     * @see                         {@link wrapContents `wrapContents()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        target: TargetT,
        before: InsertedContentsHandler<Contents.BaseContents<ContentsT>, TargetT>,
        after: Contents.BaseContents<ContentsT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

    /**
     * Wrap one or more matching segments within the contents
     * of the files passing through the stream with the specified
     * `before` data and the data returned by the designated `after` handler function.
     * 
     * To wrap the contents of files passing through
     * the stream, use {@link wrapContents `wrapContents()`}.
     * 
     * To inject data into only the beginning or end
     * of matching segments within each file passing through the stream,
     * use {@link insertBefore `insertBefore()`} or {@link insertAfter `insertAfter()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapSelection } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapSelection(
     *       /\w+/,
     *       "* ",
     *       (match, target, file, chunk) => " " + (match.startsWith("ba") ? "+" : "-"),
     *    ),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(wrapSelection(
     *       /\w+/,
     *       "* ",
     *       (match, target, file, chunk) => " " + (match.startsWith("ba") ? "+" : "-")
     *    ))
     *    .on("error", cb)
     *    .dest("dist")
     *    .on("finish", cb);
     * ```
     * 
     * **Resulting File (`output/foobar.txt`):**
     * ```txt
     * * foo -
     * * bar +
     * * baz +
     * ```
     *  
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     *   
     * @param target                The targeted segment(s) to search for.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *                              The number of matches that the specified `target` can make in each
     *                              file passing through the Gulp stream is determined by
     *                              the {@link SearchOptions.BasicOptions.limit `limit`} option.
     * 
     * @param before                A `string` or {@link Buffer} containing the data
     *                              to insert *before* each of the segments matching the
     *                              specified `target`.
     *      
     *                              The type of data required for this argument is determined by
     *                              the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     *  
     * @param after                 A {@link InsertedContentsHandler function} that
     *                              returns a `string` or {@link Buffer} containing the
     *                              data to insert *after* each of the segments matching the
     *                              specified `target`.
     *      
     *                              The handler function is called for every matching segment (up until the number
     *                              of matches specified by {@link SearchOptions.BasicOptions.limit `limit`}) within each file
     *                              that passes through the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                              has been specified). If an asynchronous handler function is provided,
     *                              it will automatically be `await`ed.
     * 
     *                              The type of data that has to be returned by the handler function
     *                              is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     *                              Returning a falsy value (such as `false`, an empty `string` or {@link Buffer},
     *                              or not returning anything at all) will cause no data to be inserted after
     *                              the matching segment within the contents of the current file being processed.
     *                              This can be useful for conditionally applying transformations and
     *                              filtering out specific matches and/or files from being modified. However, you can
     *                              also often use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} and
     *                              {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} options
     *                              to achieve the same effect.
     * 
     *                              Despite the contents of the matching segment being passed
     *                              to the handler function as part of the first argument, you should only
     *                              return the data you want to insert after the matching segment within
     *                              the contents of the current file being transformed, and you do **not**
     *                              need to return the matching segment from the handler function.
     * 
     * @param options               {@link InsertionOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link insertAfter `insertAfter()`}
     * @see                         {@link wrapContents `wrapContents()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        target: TargetT,
        before: Contents.BaseContents<ContentsT>,
        after: InsertedContentsHandler<Contents.BaseContents<ContentsT>, TargetT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

    /**
     * Wrap one or more matching segments within the contents of
     * the files passing through the stream with the data returned by the
     * specified `before` and `after` handler functions.
     * 
     * To wrap the contents of files passing through
     * the stream, use {@link wrapContents `wrapContents()`}.
     * 
     * To inject data into only the beginning or end
     * of matching segments within each file passing through the stream,
     * use {@link insertBefore `insertBefore()`} or {@link insertAfter `insertAfter()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapSelection } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapSelection(
     *       /\w+/,
     *       (match, target, file, chunk) => (match.startsWith("ba") ? "+" : "-") + " ",
     *       (match, target, file, chunk) => " " + (match.startsWith("ba") ? "+" : "-")
     *    ),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(wrapSelection(
     *       /\w+/,
     *       (match, target, file, chunk) => (match.startsWith("ba") ? "+" : "-") + " ",
     *       (match, target, file, chunk) => " " + (match.startsWith("ba") ? "+" : "-")
     *    ))
     *    .on("error", cb)
     *    .dest("dist")
     *    .on("finish", cb);
     * ```
     * 
     * **Resulting File (`output/foobar.txt`):**
     * ```txt
     * - foo -
     * + bar +
     * + baz +
     * ```
     *  
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     *   
     * @param target                The targeted segment(s) to search for.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *                              The number of matches that the specified `target` can make in each
     *                              file passing through the Gulp stream is determined by
     *                              the {@link SearchOptions.BasicOptions.limit `limit`} option.
     *  
     * @param before                A {@link InsertedContentsHandler function} that
     *                              returns a `string` or {@link Buffer} containing the
     *                              data to insert *before* each of the segments matching the
     *                              specified `target`.
     *      
     *                              The handler function is called for every matching segment (up until the number
     *                              of matches specified by {@link SearchOptions.BasicOptions.limit `limit`}) within each file
     *                              that passes through the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                              has been specified). If an asynchronous handler function is provided,
     *                              it will automatically be `await`ed.
     * 
     *                              The type of data that has to be returned by the handler function
     *                              is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     *                              Returning a falsy value (such as `false`, an empty `string` or {@link Buffer},
     *                              or not returning anything at all) will cause no data to be inserted before
     *                              the matching segment within the contents of the current file being processed.
     *                              This can be useful for conditionally applying transformations and
     *                              filtering out specific matches and/or files from being modified. However, you can
     *                              also often use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} and
     *                              {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} options
     *                              to achieve the same effect.
     * 
     *                              Despite the contents of the matching segment being passed
     *                              to the handler function as part of the first argument, you should only
     *                              return the data you want to insert before the matching segment within
     *                              the contents of the current file being transformed, and you do **not**
     *                              need to return the matching segment from the handler function.
     * 
     * @param after                 A {@link InsertedContentsHandler function} that
     *                              returns a `string` or {@link Buffer} containing the
     *                              data to insert *after* each of the segments matching the
     *                              specified `target`.
     *      
     *                              The handler function is called for every matching segment (up until the number
     *                              of matches specified by {@link SearchOptions.BasicOptions.limit `limit`}) within each file
     *                              that passes through the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                              has been specified). If an asynchronous handler function is provided,
     *                              it will automatically be `await`ed.
     * 
     *                              The type of data that has to be returned by the handler function
     *                              is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     *                              Returning a falsy value (such as `false`, an empty `string` or {@link Buffer},
     *                              or not returning anything at all) will cause no data to be inserted after
     *                              the matching segment within the contents of the current file being processed.
     *                              This can be useful for conditionally applying transformations and
     *                              filtering out specific matches and/or files from being modified. However, you can
     *                              also often use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} and
     *                              {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} options
     *                              to achieve the same effect.
     * 
     *                              Despite the contents of the matching segment being passed
     *                              to the handler function as part of the first argument, you should only
     *                              return the data you want to insert after the matching segment within
     *                              the contents of the current file being transformed, and you do **not**
     *                              need to return the matching segment from the handler function.
     * 
     * @param options               {@link InsertionOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link insertAfter `insertAfter()`}
     * @see                         {@link wrapContents `wrapContents()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        target: TargetT,
        before: InsertedContentsHandler<Contents.BaseContents<ContentsT>, TargetT>,
        after: InsertedContentsHandler<Contents.BaseContents<ContentsT>, TargetT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

    /**
     * Wrap one or more segments within the contents of the files
     * passing through the stream with the corresponding data.
     * 
     * To wrap the contents of files passing through
     * the stream, use {@link wrapContents `wrapContents()`}.
     * 
     * To inject data into only the beginning or end
     * of matching segments within each file passing through the stream,
     * use {@link insertBefore `insertBefore()`} or {@link insertAfter `insertAfter()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { wrapSelection } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    wrapSelection(new Map([
     *       ["foo", "_"],
     *       [["bar", "baz"], "*"],
     *    ])),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(wrapSelection(new Map([
     *       ["foo", "_"],
     *       [["bar", "baz"], "*"],
     *    ])))
     *    .on("error", cb)
     *    .dest("dist")
     *    .on("finish", cb);
     * ```
     * 
     * **Resulting File (`dist/foobarbaz.txt`):**
     * ```txt
     * _foo_
     * *bar*
     * *baz*
     * ```
     *
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     *   
     * @param matchMap              A {@link WrapMatchTransformationMap map} of {@link MatchTarget}s to the corresponding
     *                              `string`(s) or {@link Buffer}(s) to wrap the matching segments with.
     * 
     *                              Each {@link MatchTarget match target} can be associated with a single
     *                              `string` or {@link Buffer} to wrap the associated matches with,
     *                              or an array containing exactly **two** `string` or `Buffer`
     *                              values corresponding to the data being inserted before and
     *                              after the associated matches.
     * 
     *                              The type of data required for this argument is determined by
     *                              the {@link BaseOptions.BasicOptions.contentType `contentType`} option


     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *                              The number of matches that each specified target can make
     *                              in each file passing through the Gulp stream is determined
     *                              by the {@link SearchOptions.BasicOptions.limit `limit`} option.
     * 
     * @param options               {@link InsertionOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link insertAfter `insertAfter()`}
     * @see                         {@link wrapContents `wrapContents()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        matchMap: WrapMatchTransformationMap<ContentsT>,
        options?: InsertionOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;
}
/**
 * @hidden
 */
export const wrapSelectionFn: wrapSelection = getTransformationFunction(function wrapSelection (
    arg1: MatchTarget | WrapMatchTransformationMap,
    arg2?: InsertedContents | InsertionOptions,
    arg3?: InsertedContents | InsertionOptions,
    arg4?: InsertionOptions
): TransformedStream {

    const transformationDetails = {
        transformation: wrapSelectionFn,
        transformationApi: TransformationApi.CORE as const,
        transformationArgs: arguments
    };

    return applyTransformation(
        (contents, file, chunk) => coreFunctions.wrapSelection(
            transformationDetails,
            arg1,
            arg2,
            arg3,
            arg4
        )(contents, file, chunk),
        transformationDetails,
        (typeof arg3 == 'object' && !(arg3 instanceof Buffer))
            ? arg3 as InsertionOptions
            : arg4
    );

});
/**
 * @hidden
 */
export const wrapSelection = wrapSelectionFn;

/**
 * Replace one or more matching substrings within each file
 * passing through the stream with the specified `string`
 * or the `string` returned by the designated replacement handler.
 * 
 * This is the implementation overload of this function,
 * which is provided for the convenience of being able
 * to pass either a `string` or {@link ReplacedContentsHandler callback function} 
 * to this function without having to explicitly cast to one or the other.
 * See the other function overloads for more information
 * about the different ways this function can be used.
 * 
 * To transform or replace the entire contents of each file
 * passing through the stream, use {@link transform `transform()`}. 
 * 
 * To insert data both before and/or after matching substrings within
 * each file passing through the stream, use {@link wrapSelection `wrapSelection()`},
 * {@link insertBefore `insertBefore()`}, or {@link insertAfter `insertAfter()`}.
 * 
 * @example
 * **Original File (`foobarbaz.txt`):**
 * ```txt
 * foo
 * bar
 * baz
 * ```
 * 
 * **TypeScript / JavaScript:**
 * ```ts
 * gulp.src("foobarbaz.txt")
 *     .pipe(replace(
 *         /ba(r|z)/,
 *         (match, target, file) => "ba" + (match.endswith("r") ? "z" : "r")
 *     ))
 *     .pipe(replace("baz", "blah"))
 *     .dest("dist");
 * ```
 * 
 * **Resulting File (`dist/foobarbaz.txt`):**
 * ```txt
 * foo
 * blah
 * bar
 * ```
 * 
 * @see         {@link transform `transform()`}
 * @see         {@link wrapSelection `wrapSelection()`}
 * @see         {@link insertBefore `insertBefore()`}
 * @see         {@link insertAfter `insertAfter()`}
 * @see         {@link aliases.replaceAll `replaceAll()`}
 * 
 * @category    Transformation Functions
 */
export interface replace extends TransformationFunction<'replace'> {

    /**
     * Replace one or more matching segments within the contents
     * of the files passing through the stream with the
     * specified `replacement` data.
     * 
     * To transform or replace the entire contents of the files
     * passing through the stream, use {@link transform `transform()`}. 
     * 
     * To insert data both before and/or after matching segments within
     * files passing through the stream, use {@link wrapSelection `wrapSelection()`},
     * {@link insertBefore `insertBefore()`}, or {@link insertAfter `insertAfter()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { replace } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobarbaz.txt"),
     *    replace("baz", "blah"),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobarbaz.txt")
     *    .pipe(replace("baz", "blah"))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"))
     *    .on("finished", cb);
     * ```
     * 
     * **Resulting File (`dist/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * blah
     * ```
     * 
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     * 
     * @param target                The targeted segment(s) to search for.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *                              The number of matches that the specified `target` can make in each
     *                              file passing through the Gulp stream is determined by
     *                              the {@link SearchOptions.BasicOptions.limit `limit`} option.
     *  
     * @param replacement           A `string` or {@link Buffer} containing the data
     *                              to replace each of the segments matching the
     *                              specified `target` with.
     *      
     *                              The type of data required for this argument is determined by
     *                              the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     * @param options               {@link ReplacementOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @returns                     The {@link TransformedStream transformed stream}.
     * 
     * @see                         {@link transform `transform()`}
     * @see                         {@link wrapSelection `wrapSelection()`}
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link insertAfter `insertAfter()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        target: TargetT,
        replacement: Contents.BaseContents<ContentsT>,
        options?: ReplacementOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

    /**
     * Replace one or more matching segments within the contents
     * of the files passing through the stream with the data
     * returned by the specified `handler` function.
     * 
     * To transform or replace the entire contents of the files
     * passing through the stream, use {@link transform `transform()`}. 
     * 
     * To insert data both before and/or after matching segments within
     * files passing through the stream, use {@link wrapSelection `wrapSelection()`},
     * {@link insertBefore `insertBefore()`}, or {@link insertAfter `insertAfter()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { replace } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobarbaz.txt"),
     *    replace(
     *       /ba(r|z)/,
     *       (match, target, file) => "ba" + (match.endswith("r") ? "z" : "r")
     *    ),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobarbaz.txt")
     *    .pipe(replace(
     *       /ba(r|z)/,
     *       (match, target, file) => "ba" + (match.endswith("r") ? "z" : "r")
     *    ))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"))
     *    .on("finished", cb);
     * ```
     * 
     * **Resulting File (`dist/foobarbaz.txt`):**
     * ```txt
     * foo
     * baz
     * bar
     * ```
     * 
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     * 
     * @param target                The targeted segment(s) to search for.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *                              The number of matches that the specified `target` can make in each
     *                              file passing through the Gulp stream is determined by
     *                              the {@link SearchOptions.BasicOptions.limit `limit`} option.
     *  
     * @param handler               A {@link InsertedContentsHandler function} that
     *                              returns a `string` or {@link Buffer} containing the
     *                              data to replace each of the segments matching the
     *                              specified `target` with.
     *      
     *                              The handler function is called for every matching segment (up until the number
     *                              of matches specified by {@link SearchOptions.BasicOptions.limit `limit`}) within each file
     *                              that passes through the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                              has been specified). If an asynchronous handler function is provided,
     *                              it will automatically be `await`ed.
     * 
     *                              The type of data that has to be returned by the handler function
     *                              is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     *                              Returning a falsy value (such as `false`, an empty `string` or {@link Buffer},
     *                              or not returning anything at all) will prevent the matching segment within the contents
     *                              of the current file being processed from being replaced.
     *                              This can be useful for conditionally applying transformations and
     *                              filtering out specific matches and/or files from being modified. However, you can
     *                              also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} and
     *                              {@link SearchOptions.BasicOptions.matchFilter `matchFilter`} options
     *                              to achieve the same effect.
     * 
     * @param options               {@link ReplacementOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @returns                     The {@link TransformedStream transformed stream}.
     * 
     * @see                         {@link transform `transform()`}
     * @see                         {@link wrapSelection `wrapSelection()`}
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link insertAfter `insertAfter()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        target: TargetT,
        handler: ReplacedContentsHandler<Contents.BaseContents<ContentsT>, TargetT>,
        options?: ReplacementOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

    /**
     * Replace one or more matching segments within the contents
     * of the files passing through the stream with the
     * corresponding replacement data.
     * 
     * To transform or replace the entire contents of the files
     * passing through the stream, use {@link transform `transform()`}. 
     * 
     * To insert data both before and/or after matching segments within
     * files passing through the stream, use {@link wrapSelection `wrapSelection()`},
     * {@link insertBefore `insertBefore()`}, or {@link insertAfter `insertAfter()`}.
     * 
     * @example
     * **Original File (`src/foobarbaz.txt`):**
     * ```txt
     * foo
     * bar
     * baz
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { replace } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobarbaz.txt"),
     *    replace(new Map([
     *       ["foo", "foobar"],
     *       [["bar", "baz"], (match, target, file, chunk) => "ba" + (match.endsWith("r") ? "z" : "r")]
     *    ])),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobarbaz.txt")
     *    .pipe(replace(new Map([
     *       ["foo", "blah"],
     *       [["bar", "baz"], (match, target, file, chunk) => "ba" + (match.endsWith("r") ? "z" : "r")]
     *    ])))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"))
     *    .on("finished", cb);
     * ```
     * 
     * **Resulting File (`dist/foobarbaz.txt`):**
     * ```txt
     * blah
     * baz
     * bar
     * ```
     * 
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template TargetT            The type of the `target` argument, which is constrained by the type of `ContentsT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     * 
     * @param matchMap              A {@link MatchTransformationMap map} of {@link MatchTarget}s to the corresponding
     *                              `string` or {@link Buffer} to replace the matching segments with.
     * 
     *                              The type of the replacement data required for this argument is determined by
     *                              the {@link BaseOptions.BasicOptions.contentType `contentType`} option and (if set to `'auto'`),
     *                              the {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     *                              When a targeted segment is {@link MatchTarget.DirectTarget directly specified},
     *                              attempts to search for an exact match of the specified `string`
     *                              or {@link Buffer}. If a `string` target is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of the
     *                              `string`, ignoring its case.
     *                          
     *                              When a {@link MatchTarget.DirectTargetList list of targets} is specified,
     *                              attempts to search for an exact match of *any* of the specified `string`
     *                              or {@link Buffer} values. If a list of `string` targets is specified and the
     *                              {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                              option is used, attempts to search for an exact match of any of the
     *                              specified `string` values, ignoring their case.
     *                          
     *                              When a {@link RegExp} object is specified, attempts to search for segments
     *                              matching the specified pattern. Note that all of the following regex
     *                              flags are optional and will be automatically added if they are not
     *                              included in the specified regular expression:
     *                              - {@link RegExp.prototype.global Global (`g`)}
     *                                (when the {@link SearchOptions.BasicOptions.limit `limit`} option is
     *                                not set to `1`)
     *                              - {@link RegExp.prototype.ignoreCase Case-Insensitive (`i`)}
     *                                (if the {@link SearchOptions.StringContentOptions.caseInsensitive `caseInsensitive`}
     *                                option is used)
     *                              - {@link RegExp.prototype.hasIndices Include Indices (`d`)}
     *  
     *                              The number of matches that each specified target can make
     *                              in each file passing through the Gulp stream is determined
     *                              by the {@link SearchOptions.BasicOptions.limit `limit`} option.
     * 
     * @param options               {@link ReplacementOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @returns                     The {@link TransformedStream transformed stream}.
     * 
     * @see                         {@link transform `transform()`}
     * @see                         {@link wrapSelection `wrapSelection()`}
     * @see                         {@link insertBefore `insertBefore()`}
     * @see                         {@link insertAfter `insertAfter()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        TargetT extends MatchTarget<Contents.BaseContents<ContentsT>> = MatchTarget<Contents.BaseContents<ContentsT>>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior = StreamingOptions.ChunkBehavior.DEFAULT
    > (
        matchMap: MatchTransformationMap<ContentsT>,
        options?: ReplacementOptions<ContentTypeT, Contents.BaseContents<ContentsT>, TargetT, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;


}
/**
 * @hidden
 */
export const replaceFn: replace = getTransformationFunction(function replace (
    targetOrReplacementMap: MatchTarget | MatchTransformationMap,
    replacementOrOptions?: ReplacedContents | ReplacementOptions,
    options?: ReplacementOptions
): TransformedStream {

    const transformationDetails = {
        transformation: replaceFn,
        transformationApi: TransformationApi.CORE as const,
        transformationArgs: arguments
    };

    return applyTransformation(
        (contents, file, chunk) => coreFunctions.replace(
            transformationDetails,
            targetOrReplacementMap,
            replacementOrOptions,
            options
        )(contents, file, chunk),
        transformationDetails,
        options
    );

});
/**
 * @hidden
 */
export const replace = replaceFn;

/**
 * Transform the contents of the files passing through
 * the stream using the specified `transformer` function.
 * 
 * To replace specific segments within the contents of files
 * passing through the stream, use {@link replace `replace()`}. 
 * 
 * To insert data both before and/or after the contents of
 * files passing through the stream, use {@link wrapContents `wrapContents()`},
 * {@link prepend `prepend()`}, or {@link append `append()`}.
 * 
 * @example
 * **Original File (`src/foobar.txt`):**
 * ```txt
 * foobar
 * ```
 * 
 * **TypeScript / JavaScript:**
 * ```ts
 * import { insertBefore } from "gulp-transform-file/core";
 * import { pipeline } from "node:stream/promises";
 * import gulp from "gulp";
 * 
 * // Using the recommended pattern
 * export default () => pipeline(
 *    gulp.src("src/foobar.txt"),
 *    insertBefore(transform((contents, filename, file, chunk) => contents.repeat(3))),
 *    gulp.dest("dist")
 * );
 * 
 * // Using the classic Gulp pattern
 * export default (cb) => gulp.src("src/foobar.txt")
 *    .pipe(transform((contents, filename, file, chunk) => contents.repeat(3)))
 *    .on("error", cb)
 *    .pipe(gulp.dest("dist"))
 *    .on("finished", cb);
 * ```
 * 
 * **Resulting File (`dist/foobar.txt`):**
 * ```txt
 * foobarfoobarfoobar
 * ```
 * 
 * @see         {@link replace `replace()`}
 * @see         {@link wrapContents `wrapContents()`}
 * @see         {@link prepend `prepend()`}
 * @see         {@link append `append()`}
 * 
 * @category    Transformation Functions
 */
export interface transform extends TransformationFunction<'transform'> {

    /**
     * Transform the contents of the files passing through
     * the stream using the specified `transformer` function.
     * 
     * To replace specific segments within the contents of files
     * passing through the stream, use {@link replace `replace()`}. 
     * 
     * To insert data both before and/or after the contents of
     * files passing through the stream, use {@link wrapContents `wrapContents()`},
     * {@link prepend `prepend()`}, or {@link append `append()`}.
     * 
     * @example
     * **Original File (`src/foobar.txt`):**
     * ```txt
     * foobar
     * ```
     * 
     * **TypeScript / JavaScript:**
     * ```ts
     * import { insertBefore } from "gulp-transform-file/core";
     * import { pipeline } from "node:stream/promises";
     * import gulp from "gulp";
     * 
     * // Using the recommended pattern
     * export default () => pipeline(
     *    gulp.src("src/foobar.txt"),
     *    insertBefore(transform((contents, filename, file, chunk) => contents.repeat(3))),
     *    gulp.dest("dist")
     * );
     * 
     * // Using the classic Gulp pattern
     * export default (cb) => gulp.src("src/foobar.txt")
     *    .pipe(transform((contents, filename, file, chunk) => contents.repeat(3)))
     *    .on("error", cb)
     *    .pipe(gulp.dest("dist"))
     *    .on("finished", cb);
     * ```
     * 
     * **Resulting File (`dist/foobar.txt`):**
     * ```txt
     * foobarfoobarfoobar
     * ```
     * 
     * @template ContentTypeT       The type of the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              inferred from the `options` argument, if applicable.
     * 
     * @template ContentsT          The type of {@link Contents} being used to represent the contents
     *                              of the files being transformed, which is inferred from `ContentTypeT`.
     * 
     * @template ChunkBehaviorT     The type of the {@link StreamingOptions.BasicOptions.chunkBehavior `chunkBehavior`}
     *                              option inferred from the `options` argument, if applicable.
     *  
     * @param transformer           A {@link TransformHandlerFunction function} that returns the
     *                              transformed contents or chunk for each file being transformed.
     * 
     *                              The handler function is called for each file that passes through
     *                              the stream (unless a {@link BaseOptions.BasicOptions.fileFilter `fileFilter`}
     *                              has been specified).
     * 
     *                              The type of data that has to be returned by the handler function
     *                              is determined by the {@link BaseOptions.BasicOptions.contentType `contentType`} option
     *                              and (if set to `'auto'`), the
     *                              {@link BaseOptions.AutomaticContentTypeOptions.contentTypeHandler `contentTypeHandler`}
     *                              and {@link BaseOptions.AutomaticContentTypeOptions.fileExtensionContentTypes `fileExtensionContentTypes`}
     *                              options.
     * 
     *                              Returning a falsy value (such as `false`, an empty `string` or {@link Buffer},
     *                              or not returning anything at all) will prevent the contents of the current file
     *                              or chunk from being transformed. This can be useful for conditionally applying
     *                              transformations and filtering out specific files from being modified. However,
     *                              you can also use the {@link BaseOptions.BasicOptions.fileFilter `fileFilter`} option
     *                              to achieve the same effect.
     * 
     *                              The handler function can also return a {@link Promise} to perform
     *                              asynchronous work, in which case, the handler function will
     *                              automatically be `await`ed.
     * 
     * @param options               {@link TransformerOptions Options} used to customize
     *                              and control the behavior of the transformation.
     * 
     * @returns                     The {@link TransformedStream transformed stream}.
     * 
     * @see                         {@link replace `replace()`}
     * @see                         {@link wrapContents `wrapContents()`}
     * @see                         {@link prepend `prepend()`}
     * @see                         {@link append `append()`}
     * 
     * @category Transformation Functions
     */
    <
        ContentTypeT extends ContentType.OptionValue | undefined = undefined,
        ContentsT extends Contents<ContentTypeT> = Contents<ContentTypeT>,
        ChunkBehaviorT extends StreamingOptions.ChunkBehavior | undefined = undefined
    > (
        transformer: TransformHandlerFunction<ContentsT>,
        options?: TransformerOptions<ContentTypeT, Contents.BaseContents<ContentsT>, ChunkBehaviorT> & {
            contentType?: ContentTypeT,
            chunkBehavior?: ChunkBehaviorT
        }
    ): TransformedStream;

}
/**
 * @hidden
 */
export const transformFn = getTransformationFunction(function transform (
    transformer: TransformHandlerFunction,
    options?: TransformerOptions
): TransformedStream {

    return applyTransformation(
        (contents, file, chunk) => coreFunctions.transform(transformer, options)(contents, file, chunk),
        {
            transformation: transformFn,
            transformationApi: TransformationApi.CORE,
            transformationArgs: arguments
        },
        options
    );

});
/**
 * @hidden
 */
export const transform = transformFn;


/* Transformation API */
//#region

/**
 * The core configuration interfaces and types used
 * to configure the `gulp-transform-files` plugin
 * and individual *transformation functions*.
 * 
 * @category Transformation API
 * @see {@link Types}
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
 * 
 * @groupDescription Option Management
 * Classes and helper functions used to store
 * and manage Transformation Options.
 * 
 * @groupDescription Plugin Configuration
 * Members used to customize certain aspects of the `gulp-transform-file` plugin,
 * including the default options passed to all transformation options.
 */
export * as Configuration from "./config.js";

/**
 * Core Constants used across the `gulp-trasnform-files` plugin.
 * 
 * @category Transformation API
 */
// export * as Constants from "./constants.js";

/**
 * The core interfaces and types used to listen for
 * {@link TransformationEvent events} emitted by transformation functions.
 * 
 * To listen for events, event listeners are attached to the 
 * transformation function you want to listen to:
 * ```ts
 * import gulp from "gulp";
 * import { pipeline } from "node:stream/promises";
 * import { replace, Events } from "gulp-transform-file";
 * 
 * export default () => pipeline(
 *     gulp.src("src/*"),
 *     replace.on(
 *          Events.TransformationEvent.TRANSFORMATION_START,
 *         (transformation) => console.log(`Transformation '${transformation}' starting!`)
 *     )("foo", "bar"),
 *     gulp.dest("dist")
 * );
 * ```
 * 
 * To listen for events emitted by *any* transformation function,
 * the event listeners are attached to the {@link pluginEvents `pluginEvents`} 
 * variable exported by the `Events` namespace:
 * ```ts
 * import { Events } from "gulp-transform-file";
 * 
 * // Listen for events emitted by *any* transformation
 * Events.pluginEvents
 *     .on(
 *        'beforeFileTransformation',
 *        (transformation, file, contents, chunk) => console.log(`Transforming File '${file.basename}'`)
 *    ).on(
 *        'afterFileTransformation',
 *        (transformation, file, contents, chunk) => console.log(`Finished Transforming File '${file.basename}'`)
 *    );
 * ```
 * 
 * @category Transformation API
 */
export * as Events from "./events.js";

/**
 * The core error classes used for error handling across
 * the `gulp-transform-files` plugin.
 * 
 * @category Transformation API
 */
export * as Errors from "./errors.js";

/**
 * @category Transformation API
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
 */
export * as Transformations from "./transformations.js";

/**
 * The core classes, interfaces, and other types used
 * across the `gulp-transform-files` plugin.
 * 
 * @category Transformation API
 */
export * as Types from "./types.js";

//#endregion


/**
 * A type containing a reference to all of the
 * {@link aliases function aliases} exported by
 * the `gulp-transform-string/aliases` submodule.
 * 
 * This type is exclusively used to ensure that the TypeScript declaration
 * file for the Core API contains the imports the
 * `gulp-transform-string/aliases` submodule, which is necessary for
 * links to the `aliases` submodule from Core API documentation to
 * work properly in some environments (e.g., VS Code). 
 * 
 * **This type should never be imported into your code. Use the
 * `gulp-transform-string/aliases` submodule itself instead.**
 */
// export type __aliases = typeof aliases;

export * as default from "./index.js";