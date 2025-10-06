declare module "./core.js";

import {
    MatchTarget,
    InjectedContents,
    InsertedContents,
    InternalTransformationFunction,
    ReplacedContents,
    InjectionOptions,
    InsertionOptions,
    ReplacementOptions,
    TransformationName,
    TransformHandlerFunction,
    Contents,
    MatchDetails,
    TransformerOptions,
    BaseOptions,
    SearchOptions,
    StreamingOptions,
    MatchTransformationMap,
    InsertedContentsHandler,
    WrapMatchTransformationMap,
    ReplacedContentsHandler,
    assertIsContentType,
    isContentsOrHandler,
    promisify,
    getContentType,
    type EmptyFunctionResult,
    type TransformationApi,
    type TransformationDetails,
} from "../../common/index.js";
import {
    getInjectedContents,
    replaceInFile,
    getMatchedContentsData,
    concatContents,
    isMatchTarget,
    assertDataIsContentType,
    assertReplacementIsContentType,
    processTransformedData,
    getMatchMap
} from "../utils.js";


export const prepend = (
    data: InjectedContents,
    options: InjectionOptions | undefined
) => (
    async (contents, file, chunk) => processTransformedData(
        contents,
        await getInjectedContents(data, file, contents),
        (contents, transformedData) => concatContents(transformedData, contents),
        options
    )
) as InternalTransformationFunction;

export const append = (
    data: InjectedContents,
    options: InjectionOptions | undefined
) => (
    async (contents, file, chunk) => processTransformedData(
        contents,
        await getInjectedContents(data, file, contents),
        (contents, transformedData) => concatContents(contents, transformedData),
        options
    )
) as InternalTransformationFunction;

export const insertBefore = (
    transformationDetails: TransformationDetails<any[] | IArguments, TransformationApi.CORE, 'insertBefore'>,
    targetOrReplacementMap: MatchTarget | MatchTransformationMap,
    dataOrOptions: (
          InsertedContents
        | InsertionOptions
        | undefined
    ),
    options: InsertionOptions | undefined
) => (
    async (contents, file, chunk) => {

        const insertionOptions = (
            dataOrOptions && !isContentsOrHandler(dataOrOptions)
                ? dataOrOptions
                : options
        ) as InsertionOptions | undefined;

        const getHandler = ( data: InsertedContents ) => (
            async (match, target, file, chunk) => processTransformedData(
                match.match,
                await getMatchedContentsData(data, match, target, file, chunk),
                (contents, transformedData) => concatContents(transformedData, contents),
                insertionOptions
            )
        ) as InsertedContentsHandler;

        const replacementMap = (
            isMatchTarget(targetOrReplacementMap)
                ? getMatchMap(targetOrReplacementMap, getHandler(dataOrOptions as InsertedContents))
                // ? new Map([[
                //     targetOrReplacementMap as MatchTarget,
                //     getHandler(dataOrOptions as InsertedContents)
                // ]])
                : new Map(
                    targetOrReplacementMap.entries().map(
                        (value) => [value[0], getHandler(value[1])]
                    )
                )
        ) as MatchTransformationMap;

        return await replaceInFile(
            contents,
            replacementMap,
            file,
            chunk,
            insertionOptions,
            transformationDetails
        );

    }
) as InternalTransformationFunction;

export const insertAfter = (
    transformationDetails: TransformationDetails<any[] | IArguments, TransformationApi.CORE, 'insertAfter'>,
    targetOrReplacementMap: MatchTarget | MatchTransformationMap,
    dataOrOptions: (
          InsertedContents
        | InsertionOptions
        | undefined
    ),
    options: InsertionOptions | undefined
) => (
    async (contents, file, chunk) => {

        const insertionOptions = (
            dataOrOptions && !isContentsOrHandler(dataOrOptions)
                ? dataOrOptions
                : options
        ) as InsertionOptions | undefined;

        const getHandler = ( data: InsertedContents ) => (
            async (match, target, file, chunk) => processTransformedData(
                match.match,
                await getMatchedContentsData(data, match, target, file, chunk),
                (contents, transformedData) => concatContents(contents, transformedData),
                insertionOptions
            )
        ) as InsertedContentsHandler;

        const replacementMap = (
            isMatchTarget(targetOrReplacementMap)
                ? getMatchMap(targetOrReplacementMap, getHandler(dataOrOptions as InsertedContents))
                // ? new Map([[
                //     targetOrReplacementMap as MatchTarget,
                //     getHandler(dataOrOptions as InsertedContents)
                // ]])
                : new Map(
                    targetOrReplacementMap.entries().map(
                        (value) => [value[0], getHandler(value[1])]
                    )
                )
        ) as MatchTransformationMap;

        return await replaceInFile(
            contents,
            replacementMap,
            file,
            chunk,
            insertionOptions,
            transformationDetails
        );

    }
) as InternalTransformationFunction;

export const wrapContents = (
    dataOrBeforeData: InjectedContents,
    optionsOrAfterData: InjectedContents | InjectionOptions | undefined,
    options: InjectionOptions | undefined
) => (
    async (contents, file, chunk) => {

        const wrapOptions = (
            !isContentsOrHandler(optionsOrAfterData)
                ? optionsOrAfterData as InjectionOptions
                : options
        );
        let modifiedContents = contents;

        if (!chunk || chunk.isFirstChunk) {
            modifiedContents = processTransformedData(
                modifiedContents,
                await getInjectedContents(dataOrBeforeData, file, contents),
                (contents, transformedData) => concatContents(transformedData, contents),
                wrapOptions
            );
        }

        if (!chunk || chunk.isLastChunk) {
            modifiedContents = processTransformedData(
                modifiedContents,
                await getInjectedContents(
                    isContentsOrHandler(optionsOrAfterData)
                        ? optionsOrAfterData
                        : dataOrBeforeData,
                    file,
                    contents
                ),
                (contents, transformedData) => concatContents(contents, transformedData),
                wrapOptions
            );
        }

        return modifiedContents;

    }
) as InternalTransformationFunction;

export const wrapSelection = (
    transformationDetails: TransformationDetails<any[] | IArguments, TransformationApi.CORE, 'wrapSelection'>,
    targetOrReplacementMap: MatchTarget | WrapMatchTransformationMap,
    optionsOrBeforeData: InsertedContents | InsertionOptions | undefined,
    optionsOrAfterData: InsertedContents | InsertionOptions | undefined,
    options: InsertionOptions | undefined
) => (
    async (contents, file, chunk) => {

        const wrapOptions = (
            targetOrReplacementMap instanceof Map
                ? optionsOrBeforeData
                : (optionsOrAfterData && !isContentsOrHandler(optionsOrAfterData))
                    ? optionsOrAfterData
                    : options
        ) as InsertionOptions | undefined;

        const getHandler = (
            before: InsertedContents | undefined,
            after: InsertedContents | undefined
        ) => (
            async (match, target, file, chunk) => {

                let modifiedMatch = match.match;

                if (!chunk || chunk.isFirstChunk) {
                    modifiedMatch = processTransformedData(
                        modifiedMatch,
                        before
                            ? await getMatchedContentsData(before, match, target, file, chunk)
                            : undefined,
                        (contents, transformedData) => concatContents(transformedData, contents),
                        wrapOptions
                    );
                }

                if (!chunk || chunk.isLastChunk) {
                    modifiedMatch = processTransformedData(
                        modifiedMatch,
                        after
                            ? await getMatchedContentsData(after, match, target, file, chunk)
                            : undefined,
                        (contents, transformedData) => concatContents(contents, transformedData),
                        wrapOptions
                    );
                }
                
                return modifiedMatch;

            }
        ) as InsertedContentsHandler;

        const replacementMap = (
            targetOrReplacementMap instanceof Map
                ? new Map(
                    targetOrReplacementMap.entries().map(
                        (value) => {

                            let key = value[0];
                            let data = Array.isArray(value[1]) ? value[1] : [value[1]];

                            return [key, getHandler(data[0], data[1] ?? data[0])];

                        }
                    )
                )
                : getMatchMap(
                    targetOrReplacementMap,
                    getHandler(
                        optionsOrBeforeData as InsertedContents,
                        isContentsOrHandler(optionsOrAfterData)
                            ? optionsOrAfterData
                            : optionsOrBeforeData as InsertedContents
                    )
                )
                // : new Map([[
                //     targetOrReplacementMap as MatchTarget,
                //     getHandler(
                //         optionsOrBeforeData as InsertedContents,
                //         isContentsOrHandler(optionsOrAfterData)
                //             ? optionsOrAfterData
                //             : optionsOrBeforeData as InsertedContents
                //     )
                // ]])
        ) as MatchTransformationMap;

        return await replaceInFile(
            contents,
            replacementMap,
            file,
            chunk,
            wrapOptions,
            transformationDetails
        );

    }
) as InternalTransformationFunction;

export const replace = (
    transformationDetails: TransformationDetails<any[] | IArguments, TransformationApi.CORE, 'replace'>,
    targetOrReplacementMap: MatchTarget | MatchTransformationMap,
    replacementOrOptions: ReplacedContents | InsertionOptions | undefined,
    options: InsertionOptions | undefined
) => (
    async (contents, file, chunk) => {

        const replacementOptions = (
            targetOrReplacementMap instanceof Map
                ? replacementOrOptions
                : options
        ) as ReplacementOptions | undefined;

        const getHandler = ( replacement: ReplacedContents ) => (
            async (match, target, file, chunk) => processTransformedData(
                match.match,
                await promisify(
                    typeof replacement == 'function'
                        ? replacement(match, target, file, chunk)
                        : replacement
                ),
                (contents, transformedData) => transformedData,
                replacementOptions,
                "replacement"
            )
        ) as ReplacedContentsHandler;

        const replacementMap = (
            targetOrReplacementMap instanceof Map
                ? new Map(
                    targetOrReplacementMap.entries().map(
                        (value) => [value[0], getHandler(value[1])]
                    )
                )
                : getMatchMap(targetOrReplacementMap, getHandler(replacementOrOptions as ReplacedContents))
                // : new Map([[
                //     targetOrReplacementMap as MatchTarget,
                //     getHandler(replacementOrOptions as ReplacedContents)
                // ]])
        ) as MatchTransformationMap;

        return await replaceInFile(
            contents,
            replacementMap,
            file,
            chunk,
            replacementOptions,
            transformationDetails
        );

    }
) as InternalTransformationFunction;

export const transform = (
    transformer: TransformHandlerFunction,
    options: TransformerOptions | undefined
) => (
    async (contents, file, chunk) => processTransformedData(
        contents,
        await promisify(transformer(contents, file, chunk)),
        (contents, transformedData) => concatContents(transformedData, contents),
        options,
        "transformed file contents"
    )
) as InternalTransformationFunction;

export * as default from "./core.js";