/**
 * A module providing the core functionality and systems
 * that all primary conversions, validations,
 * and file transformations are routed through.
 * 
 * 
 * ## API Architecture
 * All transformations are implemented using the Internal API,
 * which is designed so that files passing through the Gulp stream
 * move through the Internal API in the following manner:
 * ```txt
 * newGulpTransformStream()
 *                          ↖
 *           ↓                 applyTransformation()
 *                          ↙
 * transformFileContents()
 * ```
 * 
 * Implementations of the Internal API should pass the handler
 * function returned by {@link transformFileContents `transformFileContents()`}
 * to {@link newGulpTransformationStream `newGulpTransformationStream()`}
 * in order to properly utilize the Internal API. This can be done manually
 * (as in the case of the Bulk API) or using {@link applyTransformation `applyTransformation()`}
 * (as in the case of the Core API).
 * 
 * For more information, refer to the functions exposed
 * by this module corresponding to the various steps
 * of the Internal API.
 * 
 * 
 * @internal
 * ## Internal Module
 * This module is used internally by `gulp-transform-file`.
 * 
 * You should **never** import this module or any of the
 * members it exports in your code, and all functionality
 * provided by this module is subject to change and break at any time.
 * 
 * Even for members that are re-exported by a public module,
 * you should always import the members from the public
 * module and never directly from this module.
 */
declare module "./core.js";

import {
    TransformationOptions,
    BaseOptions,
    ChunkDetails,
    Contents,
    MatchTarget,
    StreamingOptions,
    TransformedStream,
    InternalTransformationFunction,
    TransformationError,
    encodeStringContents,
    getFileContents,
    getFileContentType,
    promisify,
    type InternalTransformationHandler,
    type ContentType,
    type TransformedContents,
    type TransformationName,
    type EmptyFunctionResult,
    validateOptions,
    type TransformStreamHandler,
    TransformationDetails,
    TransformationEvent,
    PluginConfiguration,
    decodeBufferContents,
    type AllTransformationOptions
} from "../common/index.js";
import {
    checkFileFilter,
    EMPTY_BUFFER,
    getMatches,
    getMergedOptions,
    newTransformStream,
} from "./utils.js";
import { Transform, type TransformOptions } from "node:stream";
import Vinyl from "vinyl";


/**
 * Create a new Gulp {@link Transform} stream.
 * 
 * This is the *first* part of utilizing the Internal API,
 * of which the *second* part, {@link transformFileContents `transformFileContents()`},
 * should be passed to this function as the `transformer`.
 * 
 * For a useful bridge between this step and the
 * {@link transformFileContents second part} of the Internal API,
 * see {@link applyTransformation `applyTransformation()`}.
 * 
 * This function is similar to {@link newTransformStream `newTransformStream()`}
 * but catches, wraps, and re-emits all errors thrown by transformations
 * being performed on files passing through the stream.
 * 
 * @param transformer               The {@link TransformStreamHandler `Transform` stream handler function}
 *                                  to pass to {@link newTransformStream `newTransformStream()`}.
 * 
 *                                  The handler function is nearly identical to the
 *                                  {@link Transform.prototype._transform `transform()`} method
 *                                  specified in the {@link Transform} constructor with the exception
 *                                  of simply returning the transformed chunk or throwing 
 *                                  any errors rather than passing the result or error to a
 *                                  callback function.
 * 
 *                                  If the specified handler function returns a `promise`,
 *                                  it will automatically be `await`ed.
 * 
 * @param transformationDetails     {@link TransformationError.TransformationDetails Details} about
 *                                  the transformation being performed.
 * 
 * @returns                         The new Gulp {@link Transform} stream.
 * 
 * @see                             {@link newTransformStream `newTransformStream()`}
 * @see                             {@link applyTransformation `applyTransformation()`}
 * @see                             {@link transformFileContents `transformFileContents()`}
 * 
 * @internal
 */
export function newGulpTransformationStream (
    transformer: TransformStreamHandler<Vinyl>,
    transformationDetails: TransformationDetails
): Transform {

    const resolvedTransformationDetails = TransformationDetails.getDetails(transformationDetails);
    // Mark the API Call here, as the call stack will be lost
    // by the time an error has been emitted.
    const apiCallMarker = new TransformationError.ApiCallMarker(resolvedTransformationDetails.transformation.name);
    
    resolvedTransformationDetails.transformation.emit(
        TransformationEvent.TRANSFORMATION_START,
        resolvedTransformationDetails.transformation.name
    );

    return newTransformStream(
        transformer,
        true,
        {
            destroy (error, callback) {

                if (error) {
                    // Wrap the emitted error in a `TransformationError`
                    // and re-emit the wrapped error.
                    callback(new TransformationError(
                        Object.assign(
                            {},
                            TransformationDetails.getDetails(transformationDetails),
                            {
                                cause: error,
                                apiCallMarker
                            } as TransformationError.ErrorOptions
                        )
                    ));
                }

            }
        }
    ).on(
        'finish', () => resolvedTransformationDetails.transformation.emit(
            TransformationEvent.TRANSFORMATION_END,
            resolvedTransformationDetails.transformation.name
        )
    );

}

/**
 * Apply the designated transformation to the contents
 * of files passing through the Gulp stream.
 * 
 * This function is **not** a necessary step of the Internal API,
 * and it is simply a bridge between the {@link newGulpTransformationStream first}
 * and {@link transformFileContents second step} used primarily by
 * the transformation functions exposed by the Core API.
 * 
 * @template ContentsT              The {@link ContentType} used to represent the contents
 *                                  of the files passing through the Gulp stream.
 * 
 * @template TargetT                The {@link MatchTarget} type inferred from `ContentsT`.
 * 
 * @param transformer               The {@link InternalTransformationFunction} used to
 *                                  implement the transformation.
 * 
 * @param transformationDetails     {@link TransformationDetails Details} about
 *                                  the transformation being performed.
 * 
 * @param options                   The {@link TransformationOptions transformation options}
 *                                  specified for the transformation or `undefined`
 *                                  if none were provided.
 * 
 * @param optionOverrides           Custom {@link TransformationOptions transformation options}
 *                                  that should override those specified in `options`.
 * 
 * @returns                         The {@link TransformedStream transformed stream}.
 * 
 * @see                             {@link newGulpTransformationStream `newGulpTransformationStream()`}
 * @see                             {@link transformFileContents `transformFileContents()`}
 * 
 * @internal
 */
export const applyTransformation = <ContentsT extends Contents> (
    transformer: InternalTransformationFunction<ContentsT>,
    transformationDetails: TransformationDetails,
    options: AllTransformationOptions | undefined,
    optionOverrides?: AllTransformationOptions
): TransformedStream => newGulpTransformationStream(
    (file) => transformFileContents(
        file,
        transformer,
        transformationDetails,
        options,
        optionOverrides
    ),
    transformationDetails
);

/**
 * Transform the contents of the designated `file`
 * passing through the Gulp stream.
 * 
 * This is the *second* part of utilizing the Internal API,
 * which should be passed to the *first* part,
 * {@link transformFileContents `transformFileContents()`},
 * as the `transformer`.
 * 
 * For a useful bridge between this step and the
 * {@link transformFileContents first part} of the Internal API,
 * see {@link applyTransformation `applyTransformation()`}.
 * 
 * @template ContentsT              The {@link ContentType} used to represent the contents
 *                                  of the files passing through the Gulp stream.
 * 
 * @template TargetT                The {@link MatchTarget} type inferred from `ContentsT`.
 * 
 * @param file                      The {@link Vinyl current file} from the
 *                                  Gulp stream being processed.
 * 
 * @param transformer               The {@link InternalTransformationFunction} used to
 *                                  implement the transformation.
 * 
 * @param transformationDetails     {@link TransformationError.TransformationDetails Details} about
 *                                  the transformation being performed.
 * 
 * @param options                   The {@link TransformationOptions transformation options}
 *                                  specified for the transformation or `undefined`
 *                                  if none were provided.
 * 
 * @param optionOverrides           Custom {@link TransformationOptions transformation options}
 *                                  that should override those specified in `options`.
 * 
 * @returns                         A promise that resolves to the transformed `file`.
 * 
 * @see                             {@link newGulpTransformationStream `newGulpTransformationStream()`}
 * @see                             {@link applyTransformation `applyTransformation()`}
 * 
 * @internal
 */
export const transformFileContents = async <ContentsT extends Contents> (
    file: Vinyl,
    transformer: InternalTransformationFunction<ContentsT>,
    transformationDetails: TransformationDetails,
    options: AllTransformationOptions | undefined,
    optionOverrides?: AllTransformationOptions
): Promise<Vinyl> => {

    /**
     * The merged options combining the
     * {@link defaultOptions}, the specified `options`,
     * and any designated `optionOverrides` (in that order).
     */
    const mergedOptions = await getMergedOptions(file, options, optionOverrides, true, true);
    const resolvedTransformationDetails = TransformationDetails.getDetails(transformationDetails);
    // const mergedOptions = Object.assign(
    //     {},
    //     PluginConfiguration.defaultOptions,
    //     options ?? {},
    //     optionOverrides ?? {}
    // ) as AllTransformationOptions;

    /**
     * Validate only the specified `options`, as the `defaultOptions`
     * are validated separately and the `optionOverrides` are assumed
     * to always be valid since the overrides can only be used internally.
     */
    if (options) {
        validateOptions(
            options,
            {
                transformation: resolvedTransformationDetails.transformation.name,
                expectedContentType: await getFileContentType(file, mergedOptions)
            }
        );
    }

    /**
     * A helper function to process the contents
     * of the current file passing through the Gulp stream
     * or a chunk of the contents from the file.
     * 
     * @param rawContents   The raw contents of the file or chunk to be processed.
     * 
     * @param contents      The *converted* contents of the file or chunk to be processed.
     * 
     * @param chunkDetails  {@link ChunkDetails Details} about the current chunk being processed,
     *                      or `undefined` if one is not being processed.
     * 
     * @returns             A promise that resolves to a {@link Buffer} containing the
     *                      processed file contents or chunk of the contents after any
     *                      transformations have been applied.
     */
    const processFileContents = async (
        rawContents: Buffer,
        contents: ContentsT,
        chunkDetails: ChunkDetails | undefined
    ): Promise<Buffer> => {

        resolvedTransformationDetails.transformation.emit(
            TransformationEvent.BEFORE_FILE_TRANSFORMATION,
            resolvedTransformationDetails.transformation.name,
            file,
            contents,
            chunkDetails
        );

        // Perform the transformation
        let modifiedContents = await promisify(transformer, contents, file, chunkDetails) as ContentsT;

        // if ( typeof modifiedContents != 'string' && !(modifiedContents instanceof Buffer) )
        //     throw new TypeError("The transformed file contents must be returned as a string or Buffer.");

        // Match the file line endings if necessary
        if ('matchFileLineEndings' in mergedOptions && mergedOptions.matchFileLineEndings) {
            const CARRIAGE_RETURN_CHARCODE = 0x0D;
            const NEWLINE_CHARCODE = 0x0A;
            const CRLF_SEQUENCE = Buffer.from([CARRIAGE_RETURN_CHARCODE, NEWLINE_CHARCODE]);

            const fileHasCrlfEndings = rawContents.includes(Buffer.from(CRLF_SEQUENCE));

            if (modifiedContents instanceof Buffer) {
                // let contentsBuf = modifiedContents as ContentsBufferType;
                // let nextMatchPos = -1;

                // if (fileHasCrlfEndings) {
                //     do {
                //         nextMatchPos = modifiedContents.indexOf(NEWLINE_CHARCODE, nextMatchPos + 1);

                //         if (nextMatchPos > -1) {
                //             if (contentsBuf[nextMatchPos - 1] != CARRIAGE_RETURN_CHARCODE) {
                //                 contentsBuf = Buffer.concat([
                //                     contentsBuf.subarray(0, nextMatchPos),
                //                     Buffer.from([CARRIAGE_RETURN_CHARCODE]),
                //                     contentsBuf.subarray(nextMatchPos + 1)
                //                 ]);
                //                 nextMatchPos++;
                //             }
                //         }
                //     } while (nextMatchPos > -1);
                // }
                // else {
                //     do {
                //         nextMatchPos = modifiedContents.indexOf(CRLF_SEQUENCE, nextMatchPos + 1);

                //         if (nextMatchPos > -1) {
                //             contentsBuf = Buffer.concat([
                //                 contentsBuf.subarray(0, nextMatchPos),
                //                 contentsBuf.subarray(nextMatchPos + 1)
                //             ]);
                //             nextMatchPos--;
                //         }
                //     } while (nextMatchPos > -1);
                // }

                // modifiedContents = contentsBuf as ContentsT;
            }
            else {
                let contentsStr = modifiedContents as string;
                
                modifiedContents = (
                    fileHasCrlfEndings
                        ? contentsStr.replaceAll(/(?<!\r)\n/g, '\r\n')
                        : contentsStr.replaceAll('\r\n', '\n')
                ) as ContentsT;
            }

        }

        resolvedTransformationDetails.transformation.emit(
            TransformationEvent.AFTER_FILE_TRANSFORMATION,
            resolvedTransformationDetails.transformation.name,
            file,
            modifiedContents,
            chunkDetails
        );

        return (
            typeof modifiedContents == 'string'
                ? encodeStringContents(modifiedContents, mergedOptions)
                : modifiedContents
        );

    };

    // Only process files that pass through the File Filter,
    // if one has been specified. Otherwise, process all files
    // passing through the Gulp stream.
    if (await checkFileFilter(file, mergedOptions)) {
        // The file is in "Buffered" Mode
        if (file.contents === null || Buffer.isBuffer(file.contents)) {
            const fileContentsBuffer = file.contents ?? EMPTY_BUFFER;
            const fileContents = await getFileContents(fileContentsBuffer, mergedOptions, file) as ContentsT;

            file.contents = await processFileContents(fileContentsBuffer, fileContents, undefined);
        }
        // The file is in "Streaming" Mode
        else {
            const totalFileSize = file.stat!.size;
            const expectedContentType = await getFileContentType(file, mergedOptions);

            let bufferedData: Buffer = EMPTY_BUFFER;
            let pendingChunkToProcess: Buffer = EMPTY_BUFFER;
            let pendingChunkToWrite: Buffer = EMPTY_BUFFER;
            let receivedChunkCount = 0;
            let processedChunkCount = 0;
            let totalBytesReceived = 0;
            let totalBytesProcessed = 0;
            let totalBytesChunked = 0;
            let avgChunkSize = 0;

            const purgeBufferedData = () => (bufferedData = EMPTY_BUFFER);

            (file.contents as NodeJS.ReadableStream) = (file.contents as NodeJS.ReadableStream).pipe(
                newTransformStream<Buffer>(async (originalChunk) => {

                    const originalChunkSize = originalChunk.length;
                    const isFirstOriginalChunk = (totalBytesReceived == 0);
                    const isLastOriginalChunk = ((totalBytesReceived + originalChunkSize) == totalFileSize);
                    // const rawChunkContents = (
                    //     fileEncoding
                    //         ? bufferToString(rawChunk, mergedOptions)
                    //         : rawChunk
                    // ) as ContentsT;

                    let processedChunk: Buffer = EMPTY_BUFFER;
                    let chunkWasProcessed: boolean = false;

                    const processChunk = async ( rawChunkToProcess: Buffer ) => {

                        const chunkToProcess = (
                            mergedOptions.contentType
                                ? rawChunkToProcess
                                : rawChunkToProcess.toString()
                        ) as ContentsT;
                        const chunkSize = rawChunkToProcess.length;
                        const chunkIsFirstChunk = (totalBytesProcessed == 0);
                        const chunkIsLastChunk = (totalBytesProcessed == totalFileSize);
                        const chunkOffset = totalBytesProcessed;

                        if (chunkSize == 0)
                            throw new Error("Logic Error: Attempted to process an empty chunk!");

                        processedChunkCount++;
                        totalBytesProcessed += chunkSize;
                        totalBytesChunked += chunkSize;
                        avgChunkSize = (totalBytesChunked / processedChunkCount);

                        const estimatedTotalChunkCount = chunkIsLastChunk
                            ? processedChunkCount
                            : Math.max(Math.ceil(totalFileSize / avgChunkSize), processedChunkCount);
                        const chunkDetails = new ChunkDetails(
                            chunkSize,
                            chunkOffset,
                            processedChunkCount,
                            estimatedTotalChunkCount,
                            chunkIsLastChunk
                                ? 0
                                : (estimatedTotalChunkCount - processedChunkCount)
                        );
                        const filterChunk = (
                            mergedOptions
                            && 'chunkFilter' in mergedOptions
                            && mergedOptions.chunkFilter
                            && mergedOptions.chunkFilter(chunkToProcess, chunkDetails) === false
                        );

                        if (rawChunkToProcess[0] != 0xE8 || rawChunkToProcess[rawChunkToProcess.length - 1] != 0x0F) {
                            // console.log(rawChunkToProcess);
                            // console.log("Length:", rawChunkToProcess.length);
                            // console.log("Offset:", chunkOffset);
                            // console.log("Chunk:", `${processedChunkCount}/${estimatedTotalChunkCount}`);
                            // console.log(rawChunkToProcess[0] == 0xE8, rawChunkToProcess[0]);
                            // console.log(rawChunkToProcess[rawChunkToProcess.length - 1] == 0x0F, rawChunkToProcess[rawChunkToProcess.length - 1]);
                        }

                        processedChunk = Buffer.concat([
                            processedChunk,
                            (
                                !filterChunk
                                    ? await processFileContents(rawChunkToProcess, chunkToProcess, chunkDetails)
                                    : rawChunkToProcess
                            )
                        ]);
                        chunkWasProcessed = true;
                    };

                    receivedChunkCount++;
                    totalBytesReceived += originalChunkSize;

                    if (mergedOptions && 'chunkBehavior' in mergedOptions && mergedOptions.chunkBehavior != StreamingOptions.ChunkBehavior.DEFAULT) {
                        let endChunkMatches: RegExpMatchArray[] = [];
                        let currentEndChunkMatch: number = 0;
                        
                        bufferedData = Buffer.concat([bufferedData, originalChunk]);

                        do {
                            let isFirstChunk = ((totalBytesProcessed + pendingChunkToProcess.length) == 0);
                            let skipChunkProcessing = false;

                            chunkWasProcessed = false;

                            switch (mergedOptions.chunkBehavior) {

                                case StreamingOptions.ChunkBehavior.REQUIRE_SIZE: {
                                    const chunkOptions = mergedOptions as StreamingOptions.LengthOptions;

                                    if (typeof chunkOptions.minChunkLength == 'number' && bufferedData.length < chunkOptions.minChunkLength && !isLastOriginalChunk) {
                                        break;
                                    }
                                    
                                    if (typeof chunkOptions.maxChunkLength == 'number' && bufferedData.length > chunkOptions.maxChunkLength) {
                                        await processChunk(bufferedData.subarray(0, chunkOptions.maxChunkLength));
                                        bufferedData = bufferedData.subarray(chunkOptions.maxChunkLength);
                                    }
                                    else if (bufferedData.length > 0) {
                                        await processChunk(bufferedData);
                                        purgeBufferedData();
                                    }
    
                                    break;
                                }

                                case StreamingOptions.ChunkBehavior.REQUIRE_CONTENTS: {
                                    let chunkToProcess: Buffer = EMPTY_BUFFER;

                                    
                                    // Check if the chunk has to begin with a specific segment

                                    if (typeof mergedOptions.chunkStart != 'undefined') {
                                        const matchResults = getMatches(
                                            await getFileContents(bufferedData, mergedOptions, file),
                                            mergedOptions.chunkStart as MatchTarget<Buffer>,
                                            { limit: 2, fileOffset: totalBytesProcessed }
                                        );
                                        
                                        if (matchResults.length > 0) {
                                            const matchPos = matchResults[0]!.match.index;

                                            if (matchPos > 0) {
                                                if (!isFirstChunk || !mergedOptions.anyFirstChunkStart) {
                                                    pendingChunkToWrite = Buffer.concat([
                                                        pendingChunkToWrite,
                                                        bufferedData.subarray(0, matchPos)
                                                    ]);
                                                    // totalBytesProcessed += matchPos;
                                                }
                                                else {
                                                    chunkToProcess = bufferedData.subarray(0, matchPos);
                                                }

                                                if (typeof mergedOptions.chunkEnd != 'undefined' || matchResults.length == 1) {
                                                    chunkToProcess = Buffer.concat([
                                                        chunkToProcess,
                                                        bufferedData.subarray(matchPos)
                                                    ]);
                                                    purgeBufferedData();
                                                }
                                                else {
                                                    chunkToProcess = Buffer.concat([
                                                        chunkToProcess,
                                                        bufferedData.subarray(matchPos, matchResults[1]!.match.index)
                                                    ]);
                                                    bufferedData = bufferedData.subarray(matchResults[1]!.match.index);
                                                }
                                            }
                                            else if (bufferedData.length > matchResults[0]!.match.match.length || mergedOptions.allowOnlyChunkStart) {
                                                chunkToProcess = bufferedData;
                                                purgeBufferedData();
                                            }
                                        }
                                        else {
                                            if (!isFirstChunk || !mergedOptions.anyFirstChunkStart) {
                                                if (!isLastOriginalChunk || isFirstOriginalChunk) {
                                                    pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, bufferedData]);
                                                    // totalBytesProcessed += bufferedData.length;
                                                    purgeBufferedData();
                                                }
                                            }
                                            else {
                                                chunkToProcess = bufferedData;
                                                purgeBufferedData();
                                            }
                                        }
                                    }
                                    // if (Buffer.isBuffer(mergedOptions.chunkStart) || typeof mergedOptions.chunkStart == 'string') {
                                    //     const matchPos = bufferedData.indexOf(
                                    //         Buffer.isBuffer(mergedOptions.chunkStart)
                                    //             ? mergedOptions.chunkStart
                                    //             : encodeStringContents(mergedOptions.chunkStart, mergedOptions)
                                    //     );

                                    //     if (matchPos > -1) {
                                    //         if (matchPos > 0) {
                                    //             if (!isFirstChunk || !mergedOptions.anyFirstChunkStart) {
                                    //                 pendingChunkToWrite = Buffer.concat([
                                    //                     pendingChunkToWrite,
                                    //                     bufferedData.subarray(0, matchPos)
                                    //                 ]);
                                    //                 // totalBytesProcessed += matchPos;
                                    //             }
                                    //             else {
                                    //                 chunkToProcess = bufferedData.subarray(0, matchPos);
                                    //             }

                                    //             chunkToProcess = Buffer.concat([
                                    //                 chunkToProcess,
                                    //                 bufferedData.subarray(matchPos)
                                    //             ]);
                                    //             purgeBufferedData();
                                    //         }
                                    //         else {
                                    //             chunkToProcess = bufferedData;
                                    //             purgeBufferedData();
                                    //         }
                                    //     }
                                    //     else {
                                    //         if (!isFirstChunk || !mergedOptions.anyFirstChunkStart) {
                                    //             if (!isLastOriginalChunk || isFirstOriginalChunk) {
                                    //                 pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, bufferedData]);
                                    //                 // totalBytesProcessed += bufferedData.length;
                                    //                 purgeBufferedData();
                                    //             }
                                    //         }
                                    //         else {
                                    //             chunkToProcess = bufferedData;
                                    //             purgeBufferedData();
                                    //         }
                                    //     }

                                    //     // if (bufferedData.length > 0) {
                                    //     //     const matchPos = bufferedData.indexOf(assertTargetIsBuffer(chunkOptions.chunkStart, true));

                                    //     //     if (matchPos > -1) {
                                    //     //         processedChunk = Buffer.concat([
                                    //     //             processedChunk,
                                    //     //             bufferedData.subarray(0, matchPos)
                                    //     //         ]);
                                    //     //         totalBytesProcessed += matchPos;
                                    //     //         bufferedData = bufferedData.subarray(matchPos);
                                    //     //     }
                                    //     //     else if (!isLastOriginalChunk) {
                                    //     //         processedChunk = Buffer.concat([processedChunk, bufferedData]);
                                    //     //         totalBytesProcessed += bufferedData.length;
                                    //     //         purgeBufferedData();
                                    //     //     }
                                    //     // }
                                    // }
                                    // else if (mergedOptions.chunkStart instanceof RegExp) {
                                    //     const searchString = (
                                    //         expectedContentType == 'string'
                                    //             ? decodeBufferContents(bufferedData, mergedOptions)
                                    //             : bufferedData.toString('hex')
                                    //     );
                                    //     const matchPos = searchString.match(mergedOptions.chunkStart)?.index ?? -1;

                                    //     if (matchPos > -1) {
                                    //         if (expectedContentType == 'string' || matchPos % 2 == 0) {
                                    //             if (matchPos > 0) {
                                    //                 if (!isFirstChunk || !mergedOptions.anyFirstChunkStart) {
                                    //                     pendingChunkToWrite = Buffer.concat([
                                    //                         pendingChunkToWrite,
                                    //                         expectedContentType == 'string'
                                    //                             ? encodeStringContents(searchString.substring(0, matchPos), mergedOptions)
                                    //                             : Buffer.from(searchString.substring(0, matchPos), 'hex'),
                                    //                     ]);
                                    //                     // totalBytesProcessed += matchPos;
                                    //                 }
                                    //                 else {
                                    //                     chunkToProcess = (
                                    //                         expectedContentType == 'string'
                                    //                             ? encodeStringContents(searchString.substring(0, matchPos), mergedOptions)
                                    //                             : Buffer.from(searchString.substring(0, matchPos), 'hex')
                                    //                     );
                                    //                 }
    
                                    //                 chunkToProcess = Buffer.concat([
                                    //                     chunkToProcess,
                                    //                     expectedContentType == 'string'
                                    //                         ? encodeStringContents(searchString.substring(matchPos), mergedOptions)
                                    //                         : Buffer.from(searchString.substring(matchPos), 'hex')
                                    //                 ]);
                                    //                 purgeBufferedData();
                                    //             }
                                    //             else {
                                    //                 chunkToProcess = bufferedData;
                                    //                 purgeBufferedData();
                                    //             }
                                    //         }
                                    //         else {
                                    //             pendingChunkToWrite = Buffer.concat([
                                    //                 pendingChunkToWrite,
                                    //                 Buffer.from(searchString.substring(0, matchPos + 1), 'hex')
                                    //             ]);
                                    //             bufferedData = Buffer.from(searchString.substring(matchPos + 1), 'hex');
                                    //         }
                                    //     }
                                    //     else {
                                    //         if (!isFirstChunk || !mergedOptions.anyFirstChunkStart) {
                                    //             if (!isLastOriginalChunk || isFirstOriginalChunk) {
                                    //                 pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, bufferedData]);
                                    //                 // totalBytesProcessed += bufferedData.length;
                                    //                 purgeBufferedData();
                                    //             }
                                    //         }
                                    //         else {
                                    //             chunkToProcess = bufferedData;
                                    //             purgeBufferedData();
                                    //         }
                                    //     }
                                    // }
                                    else {
                                        chunkToProcess = bufferedData;
                                        purgeBufferedData();
                                    }


                                    // Check if the chunk has to end with a specific segment

                                    if (typeof mergedOptions.chunkEnd != 'undefined') {
                                        skipChunkProcessing = (
                                            chunkToProcess.length == 0
                                            && isLastOriginalChunk == true
                                            && mergedOptions.anyLastChunkEnd == true
                                        );

                                        if (skipChunkProcessing) {
                                            chunkToProcess = bufferedData;
                                            purgeBufferedData();
                                        }

                                        const matchResults = getMatches(
                                            await getFileContents(chunkToProcess, mergedOptions, file),
                                            mergedOptions.chunkEnd as MatchTarget<Buffer>,
                                            { fileOffset: totalBytesProcessed }
                                        );

                                        if (matchResults.length > 0) {
                                            let firstMatch = matchResults[0]!;
                                            let matchPos = firstMatch.match.index;
                                            let lastMatchPos = matchResults[matchResults.length - 1]!.match.index;
    
                                            if (matchPos != lastMatchPos || !isLastOriginalChunk || !mergedOptions.anyLastChunkEnd) {
                                                if (matchPos > 0 || mergedOptions.allowOnlyChunkEnd) {
                                                    bufferedData = chunkToProcess.subarray(matchPos + firstMatch.match.match.length);
                                                    chunkToProcess = chunkToProcess.subarray(0, matchPos + firstMatch.match.match.length);
                                                }
                                                else {
                                                    pendingChunkToWrite = Buffer.concat([
                                                        pendingChunkToWrite,
                                                        chunkToProcess.subarray(0, firstMatch.match.match.length)
                                                    ]);
                                                    bufferedData = chunkToProcess.subarray(firstMatch.match.match.length);
                                                    chunkToProcess = EMPTY_BUFFER;
                                                }

                                                if (skipChunkProcessing) {
                                                    pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, chunkToProcess]);
                                                    // totalBytesProcessed += chunkToProcess.length;
                                                    chunkToProcess = EMPTY_BUFFER;
                                                    chunkWasProcessed = true;
                                                }
                                            }
                                            else {
                                                if (isLastOriginalChunk) {
                                                    if (!skipChunkProcessing && !mergedOptions.anyLastChunkEnd) {
                                                        pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, chunkToProcess]);
                                                        // totalBytesProcessed += chunkToProcess.length;
                                                        chunkToProcess = EMPTY_BUFFER;
                                                        // chunkToProcess = Buffer.concat([chunkToProcess, bufferedData]);
                                                        // purgeBufferedData();
                                                    }
                                                    // else {
                                                    //     bufferedData = chunkToProcess;
                                                    //     chunkToProcess = EMPTY_BUFFER;
                                                    // }
                                                    // else {
                                                    //     processedChunk = Buffer.concat([processedChunk, bufferedData]);
                                                    //     totalBytesProcessed += bufferedData.length;
                                                    // }
    
                                                    // if (((totalBytesProcessed + bufferedData.length) < totalFileSize) || !chunkOptions.anyLastChunkEnd) {
                                                    //     processedChunk = Buffer.concat([processedChunk, bufferedData]);
                                                    //     totalBytesProcessed += bufferedData.length;
                                                    // }
                                                    // else {
                                                    //     chunkToProcess = bufferedData;
                                                    // }
    
                                                    // purgeBufferedData();
                                                }
                                                else {
                                                    bufferedData = Buffer.concat([chunkToProcess, bufferedData]);
                                                    chunkToProcess = EMPTY_BUFFER;
                                                }
                                            }
                                        }
                                        else {
                                            if (isLastOriginalChunk) {
                                                if (!skipChunkProcessing && !mergedOptions.anyLastChunkEnd) {
                                                    pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, chunkToProcess]);
                                                    // totalBytesProcessed += chunkToProcess.length;
                                                    chunkToProcess = EMPTY_BUFFER;
                                                    // chunkToProcess = Buffer.concat([chunkToProcess, bufferedData]);
                                                    // purgeBufferedData();
                                                }
                                                // else {
                                                //     bufferedData = chunkToProcess;
                                                //     chunkToProcess = EMPTY_BUFFER;
                                                // }
                                                // else {
                                                //     processedChunk = Buffer.concat([processedChunk, bufferedData]);
                                                //     totalBytesProcessed += bufferedData.length;
                                                // }

                                                // if (((totalBytesProcessed + bufferedData.length) < totalFileSize) || !chunkOptions.anyLastChunkEnd) {
                                                //     processedChunk = Buffer.concat([processedChunk, bufferedData]);
                                                //     totalBytesProcessed += bufferedData.length;
                                                // }
                                                // else {
                                                //     chunkToProcess = bufferedData;
                                                // }

                                                // purgeBufferedData();
                                            }
                                            else {
                                                bufferedData = Buffer.concat([chunkToProcess, bufferedData]);
                                                chunkToProcess = EMPTY_BUFFER;
                                            }
                                        }
                                    }

                                    // if (Buffer.isBuffer(mergedOptions.chunkEnd) || typeof mergedOptions.chunkEnd == 'string') {
                                    //     skipChunkProcessing = (
                                    //         chunkToProcess.length == 0
                                    //         && isLastOriginalChunk == true
                                    //         && mergedOptions.anyLastChunkEnd == true
                                    //     );

                                    //     if (skipChunkProcessing) {
                                    //         chunkToProcess = bufferedData;
                                    //         purgeBufferedData();
                                    //     }

                                    //     let endBuffer = (
                                    //         Buffer.isBuffer(mergedOptions.chunkEnd)
                                    //             ? mergedOptions.chunkEnd
                                    //             : encodeStringContents(mergedOptions.chunkEnd, mergedOptions)
                                    //     );
                                    //     let matchPos = chunkToProcess.indexOf(endBuffer);
                                    //     let lastMatchPos = chunkToProcess.lastIndexOf(endBuffer);

                                    //     if (matchPos > -1 && (matchPos != lastMatchPos || !isLastOriginalChunk || !mergedOptions.anyLastChunkEnd)) {
                                    //         if (matchPos > 0) {
                                    //             bufferedData = chunkToProcess.subarray(matchPos + mergedOptions.chunkEnd.length);
                                    //             chunkToProcess = chunkToProcess.subarray(0, matchPos + mergedOptions.chunkEnd.length);
                                    //         }
                                    //         if (skipChunkProcessing) {
                                    //             pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, chunkToProcess]);
                                    //             // totalBytesProcessed += chunkToProcess.length;
                                    //             chunkToProcess = EMPTY_BUFFER;
                                    //             chunkWasProcessed = true;
                                    //         }
                                    //     }
                                    //     else {
                                    //         if (isLastOriginalChunk) {
                                    //             if (!skipChunkProcessing && !mergedOptions.anyLastChunkEnd) {
                                    //                 pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, chunkToProcess]);
                                    //                 // totalBytesProcessed += chunkToProcess.length;
                                    //                 chunkToProcess = EMPTY_BUFFER;
                                    //                 // chunkToProcess = Buffer.concat([chunkToProcess, bufferedData]);
                                    //                 // purgeBufferedData();
                                    //             }
                                    //             // else {
                                    //             //     bufferedData = chunkToProcess;
                                    //             //     chunkToProcess = EMPTY_BUFFER;
                                    //             // }
                                    //             // else {
                                    //             //     processedChunk = Buffer.concat([processedChunk, bufferedData]);
                                    //             //     totalBytesProcessed += bufferedData.length;
                                    //             // }

                                    //             // if (((totalBytesProcessed + bufferedData.length) < totalFileSize) || !chunkOptions.anyLastChunkEnd) {
                                    //             //     processedChunk = Buffer.concat([processedChunk, bufferedData]);
                                    //             //     totalBytesProcessed += bufferedData.length;
                                    //             // }
                                    //             // else {
                                    //             //     chunkToProcess = bufferedData;
                                    //             // }

                                    //             // purgeBufferedData();
                                    //         }
                                    //         else {
                                    //             bufferedData = Buffer.concat([chunkToProcess, bufferedData]);
                                    //             chunkToProcess = EMPTY_BUFFER;
                                    //         }
                                    //     }
                                    // }
                                    // else if (mergedOptions.chunkEnd instanceof RegExp) {
                                    //     skipChunkProcessing = (
                                    //         chunkToProcess.length == 0
                                    //         && isLastOriginalChunk == true
                                    //         && mergedOptions.anyLastChunkEnd == true
                                    //     );

                                    //     if (skipChunkProcessing) {
                                    //         chunkToProcess = bufferedData;
                                    //         purgeBufferedData();
                                    //     }

                                    //     let searchString = (
                                    //         expectedContentType == 'string'
                                    //             ? decodeBufferContents(chunkToProcess, mergedOptions)
                                    //             : chunkToProcess.toString('hex')
                                    //     );

                                    //     if (endChunkMatches.length == 0) {
                                    //         endChunkMatches = [...searchString.matchAll(new RegExp(
                                    //             mergedOptions.chunkEnd.source,
                                    //             `${mergedOptions.chunkEnd.flags.replace('g', '')}g`
                                    //         ))];
                                    //     }
                                        
                                    //     let matchPos = endChunkMatches[currentEndChunkMatch]?.index ?? -1;
                                    //     let lastMatchPos = endChunkMatches[endChunkMatches.length - 1]?.index ?? -1;

                                    //     if (matchPos > -1 && (matchPos != lastMatchPos || !isLastOriginalChunk || !mergedOptions.anyLastChunkEnd)) {
                                    //         if (expectedContentType == 'string' || matchPos % 2 == 0) {
                                    //             bufferedData = (
                                    //                 expectedContentType == 'string'
                                    //                     ? encodeStringContents(searchString.substring(matchPos + endChunkMatches[currentEndChunkMatch]![0]!.length), mergedOptions)
                                    //                     : Buffer.from(searchString.substring(matchPos + endChunkMatches[currentEndChunkMatch]![0].length), 'hex')
                                    //             );
                                    //             chunkToProcess = (
                                    //                 expectedContentType == 'string'
                                    //                     ? encodeStringContents(searchString.substring(0, matchPos + endChunkMatches[currentEndChunkMatch]![0].length), mergedOptions)
                                    //                     : Buffer.from(searchString.substring(0, matchPos + endChunkMatches[currentEndChunkMatch]![0].length), 'hex')
                                    //             );
                                    //             // if (matchPos > 0) {
                                    //             // }
                                    //             if (skipChunkProcessing) {
                                    //                 pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, chunkToProcess]);
                                    //                 // totalBytesProcessed += chunkToProcess.length;
                                    //                 chunkToProcess = EMPTY_BUFFER;
                                    //                 chunkWasProcessed = true;
                                    //             }

                                    //             endChunkMatches = [];
                                    //             currentEndChunkMatch = 0;
                                    //         }
                                    //         else {
                                    //             bufferedData = chunkToProcess;
                                    //             chunkToProcess = EMPTY_BUFFER;
                                    //             currentEndChunkMatch++;
                                    //             chunkWasProcessed = true;
                                    //         }
                                    //     }
                                    //     else {
                                    //         if (isLastOriginalChunk) {
                                    //             if (!skipChunkProcessing && !mergedOptions.anyLastChunkEnd) {
                                    //                 pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, chunkToProcess]);
                                    //                 // totalBytesProcessed += chunkToProcess.length;
                                    //                 chunkToProcess = EMPTY_BUFFER;
                                    //                 // chunkToProcess = Buffer.concat([chunkToProcess, bufferedData]);
                                    //                 // purgeBufferedData();
                                    //             }
                                    //             // else {
                                    //             //     bufferedData = chunkToProcess;
                                    //             //     chunkToProcess = EMPTY_BUFFER;
                                    //             // }
                                    //             // else {
                                    //             //     processedChunk = Buffer.concat([processedChunk, bufferedData]);
                                    //             //     totalBytesProcessed += bufferedData.length;
                                    //             // }

                                    //             // if (((totalBytesProcessed + bufferedData.length) < totalFileSize) || !chunkOptions.anyLastChunkEnd) {
                                    //             //     processedChunk = Buffer.concat([processedChunk, bufferedData]);
                                    //             //     totalBytesProcessed += bufferedData.length;
                                    //             // }
                                    //             // else {
                                    //             //     chunkToProcess = bufferedData;
                                    //             // }

                                    //             // purgeBufferedData();
                                    //         }
                                    //         else {
                                    //             bufferedData = Buffer.concat([chunkToProcess, bufferedData]);
                                    //             chunkToProcess = EMPTY_BUFFER;
                                    //         }
                                    //     }
                                    // }
                                    // else {
                                    //     chunkToProcess = bufferedData;
                                    //     purgeBufferedData();
                                    // }


                                    // Check if the chunk has to contain a specific segment

                                    if (chunkToProcess.length > 0 && typeof mergedOptions.requiredChunkContents != 'undefined') {
                                        const matchResult = getMatches(
                                            await getFileContents(chunkToProcess, mergedOptions, file),
                                            mergedOptions.requiredChunkContents as MatchTarget<Buffer>,
                                            { limit: 1, fileOffset: totalBytesProcessed }
                                        )[0];

                                        if (!matchResult) {
                                            pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, chunkToProcess]);
                                            chunkToProcess = EMPTY_BUFFER;
                                        }

                                        // if (mergedOptions.requiredChunkContents instanceof Buffer && !chunkToProcess.includes(mergedOptions.requiredChunkContents)) {
                                        //     pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, chunkToProcess]);
                                        //     // totalBytesProcessed += chunkToProcess.length;
                                        //     chunkToProcess = EMPTY_BUFFER;
                                        // }
                                        // else if (mergedOptions.requiredChunkContents instanceof RegExp) {
                                        //     if (!mergedOptions.requiredChunkContents.test(bufferToString(chunkToProcess, mergedOptions))) {
                                        //         pendingChunkToWrite = Buffer.concat([pendingChunkToWrite, chunkToProcess]);
                                        //         // totalBytesProcessed += chunkToProcess.length;
                                        //         chunkToProcess = EMPTY_BUFFER;
                                        //     }
                                        // }
                                    }


                                    // Work on assembling chunks and process any chunks that have been assembled

                                    if (chunkToProcess.length > 0 || pendingChunkToProcess.length > 0 || pendingChunkToWrite.length > 0) {
                                        if (!skipChunkProcessing) {
                                            if (pendingChunkToProcess.length > 0) {
                                                await processChunk(pendingChunkToProcess);

                                                if (pendingChunkToWrite.length > 0) {
                                                    processedChunk = Buffer.concat([processedChunk, pendingChunkToWrite]);
                                                    totalBytesProcessed += pendingChunkToWrite.length;
                                                    pendingChunkToWrite = EMPTY_BUFFER;
                                                }
                                            }
                                            else {
                                                if (pendingChunkToWrite.length > 0) {
                                                    processedChunk = Buffer.concat([processedChunk, pendingChunkToWrite]);
                                                    totalBytesProcessed += pendingChunkToWrite.length;
                                                    pendingChunkToWrite = EMPTY_BUFFER;
                                                }
                                                
                                                chunkWasProcessed = true;
                                            }

                                            pendingChunkToProcess = chunkToProcess;
                                        }
                                        else {
                                            if (pendingChunkToProcess.length > 0) {
                                                chunkToProcess = Buffer.concat([pendingChunkToProcess, chunkToProcess]);
                                                pendingChunkToProcess = EMPTY_BUFFER;

                                                if (pendingChunkToWrite.length > 0) {
                                                    processedChunk = Buffer.concat([processedChunk, pendingChunkToWrite]);
                                                    totalBytesProcessed += pendingChunkToWrite.length;
                                                    pendingChunkToWrite = EMPTY_BUFFER;
                                                }
                                            }

                                            await processChunk(chunkToProcess);
                                            chunkToProcess = EMPTY_BUFFER;
                                        }
                                    }

                                    // else if (bufferedData.length > 0) {
                                    //     if (isLastOriginalChunk && !chunkWasProcessed) {
                                    //         processedChunk = Buffer.concat([processedChunk, bufferedData]);
                                    //         totalBytesProcessed += bufferedData.length;
                                    //         purgeBufferedData();
                                    //     }
                                    // }

                                    break;
                                }

                                case StreamingOptions.ChunkBehavior.USE_HANDLER: {
                                    const chunkOptions = mergedOptions as StreamingOptions.HandlerOptions<ContentsT>;

                                    if (chunkOptions.chunkHandler && bufferedData.length > 0) {
                                        const result = await promisify(
                                            chunkOptions.chunkHandler(
                                                await getFileContents(bufferedData, mergedOptions, file) as ContentsT,
                                                new ChunkDetails(
                                                    bufferedData.length,
                                                    totalBytesProcessed,
                                                    processedChunkCount + 1,
                                                    isLastOriginalChunk
                                                        ? processedChunkCount + 1
                                                        : Math.round(totalFileSize / avgChunkSize),
                                                    isLastOriginalChunk
                                                        ? 0
                                                        : Math.round(totalFileSize / totalBytesProcessed)
                                                )
                                            )
                                        );

                                        if (typeof result == 'boolean' || result === undefined) {
                                            if (result !== false)
                                                await processChunk(bufferedData);
                                            
                                            purgeBufferedData();
                                        }
                                        else {
                                            const handledChunkDetails: StreamingOptions.ChunkHandlerFunction.ResultDetails = (
                                                typeof result == 'number'
                                                    ? (
                                                        result >= 0
                                                            ? { end: result - 1 }
                                                            : { start: bufferedData.length + result }
                                                    )
                                                    : result
                                            );
                                            const originalDataLength = bufferedData.length;
                                            const prevBufferedData = Buffer.from(bufferedData);
                                            
                                            if (handledChunkDetails.start && handledChunkDetails.start > 0 && !handledChunkDetails.bufferBeforeStart) {
                                                processedChunk = Buffer.concat([
                                                    processedChunk,
                                                    bufferedData.subarray(0, handledChunkDetails.start)
                                                ]);
                                                totalBytesProcessed += handledChunkDetails.start;
                                            }
                                            
                                            const chunkToProcess = bufferedData.subarray(
                                                handledChunkDetails.start ?? 0,
                                                handledChunkDetails.end
                                                    ? handledChunkDetails.end + 1
                                                    : undefined
                                            );

                                            if (chunkToProcess.length > 0) {
                                                await processChunk(bufferedData.subarray(
                                                    handledChunkDetails.start ?? 0,
                                                    handledChunkDetails.end
                                                        ? handledChunkDetails.end + 1
                                                        : undefined
                                                ));
                                            }

                                            if (handledChunkDetails.start && handledChunkDetails.bufferBeforeStart) {
                                                bufferedData = Buffer.concat([
                                                    bufferedData.subarray(0, handledChunkDetails.start),
                                                    bufferedData.subarray(
                                                        handledChunkDetails.end 
                                                            ? handledChunkDetails.end + 1
                                                            : bufferedData.length
                                                    )
                                                ]);
                                            }
                                            else {
                                                bufferedData = bufferedData.subarray(
                                                    handledChunkDetails.end 
                                                        ? handledChunkDetails.end + 1
                                                        : bufferedData.length
                                                );
                                            }

                                            if (handledChunkDetails.end && handledChunkDetails.end < (originalDataLength - 1) && !handledChunkDetails.bufferAfterEnd) {
                                                processedChunk = Buffer.concat([processedChunk, bufferedData]);
                                                totalBytesProcessed += bufferedData.length;
                                                purgeBufferedData();
                                            }

                                            if (bufferedData.equals(prevBufferedData)) {
                                                processedChunk = Buffer.concat([processedChunk, bufferedData]);
                                                totalBytesProcessed += bufferedData.length;
                                                purgeBufferedData();
                                            }
                                        }
                                    }

                                    break;
                                }

                                case StreamingOptions.ChunkBehavior.BUFFER_CONTENTS: {
                                    if (bufferedData.length > (mergedOptions.maxChunkBufferSize ?? Infinity)) {
                                        await processChunk(bufferedData.subarray(0, mergedOptions.maxChunkBufferSize));
                                        bufferedData = bufferedData.subarray(mergedOptions.maxChunkBufferSize);
                                    }
                                    if (isLastOriginalChunk && bufferedData.length > 0) {
                                        await processChunk(bufferedData);
                                        purgeBufferedData();
                                    }
    
                                    break;
                                }

                            }
                        } while (chunkWasProcessed);
                    }
                    else {
                        await processChunk(originalChunk);
                    }

                    if (isLastOriginalChunk) {
                        // console.log("----------------------------------");
                        // console.log(
                        //     pendingChunkToProcess,
                        //     pendingChunkToWrite
                        // );
                        // console.log("----------------------------------");
                        if (pendingChunkToWrite.length > 0) {
                            processedChunk = Buffer.concat([
                                processedChunk,
                                pendingChunkToWrite
                            ]);
                            // totalBytesProcessed += pendingChunkToWrite.length;
                            pendingChunkToWrite = EMPTY_BUFFER;
                        }
                        if (pendingChunkToProcess.length > 0) {
                            await processChunk(pendingChunkToProcess);
                            pendingChunkToProcess = EMPTY_BUFFER;
                        }
                    }

                    // totalBytesProcessed += processedChunk.length;

                    // console.log();
                    // console.log(originalChunk, processedChunk);
                    // console.log(totalBytesChunked, totalBytesProcessed, totalBytesReceived, totalFileSize);
                    return processedChunk;

                })
            );
        }
    }

    return file;

};