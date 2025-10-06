/**
 * Internal utility types and helper functions.
 * 
 * @internal
 */
declare module "./utils.js";

import {
    TransformationOptions,
    BaseOptions,
    ChunkDetails,
    Contents,
    ContentType,
    InjectedContents,
    InsertedContents,
    MatchDetails,
    MatchTransformationMap,
    MatchTarget,
    ReplacedContents,
    SearchOptions,
    TransformationDetails,
    TransformationTypeError,
    getDataType,
    validateOptions,
    promisify,
    assertIsDataType,
    assertIsContentType,
    assertMatchingContentTypes,
    getFileContentType,
    type EmptyFunctionResult,
    type DataType,
    type TransformationName,
    type AllTransformationOptions,
    type Promisable,
    type TransformStreamHandler,
    type InternalTransformationHandler,
    getContentType,
    decodeBufferContents,
    encodeStringContents,
    type ContentHandlerResult,
    getContentTypeDataType,
    isContents,
    isContentsOrArray,
    isPatternOrArray,
    isPattern,
    handleOptionalError,
    PluginConfiguration,
    TransformationOptionManager,
    TransformationEvent,
    type ContentMatcherFunction
} from "../common/index.js";
import Vinyl from "vinyl";
import { Transform, TransformOptions } from "node:stream";
import { match } from "node:assert";
import { inspect } from "node:util";


/* Transformation Option Helper Functions */

/**
 * Check the specified `file` against the {@link BaseOptions.fileFilter `fileFilter`}
 * in the designated `options` object.
 * 
 * @param file      The current file from the Gulp stream being checked.
 * 
 * @param options   The {@link BaseOptions transformation options object} containing
 *                  the {@link BaseOptions.fileFilter `fileFilter`}.
 * 
 * @returns         A {@link Promise} that resolves to `true` if the specified
 *                  `file` passed the {@link BaseOptions.fileFilter `fileFilter`}
 *                  or no {@link BaseOptions.fileFilter `fileFilter`} was specified.
 * 
 *                  If the `file` was filtered out of the transformation
 *                  by the designated {@link BaseOptions.fileFilter `fileFilter`},
 *                  the promise will resolve to `false`.
 * 
 * @throws          A {@link TransformationTypeError} if the designated
 *                  {@link BaseOptions.fileFilter `fileFilter`} function returns
 *                  an invalid type of value.
 * 
 * @see             {@link checkMatchFilter `checkMatchFilter()`}
 * 
 * @internal
 */
export async function checkFileFilter (
    file: Vinyl,
    options?: BaseOptions
): Promise<boolean> {

    if (options?.fileFilter) {
        const returnValue = await promisify(options.fileFilter, file);

        if (typeof returnValue != 'undefined') {
            return assertIsDataType(returnValue, "boolean", true, "return value for the 'fileFilter' handler function");
        }
    }

    return true;

};

/**
 * Check the specified `match` against the {@link SearchOptions.matchFilter `matchFilter`}
 * in the designated `options` object.
 * 
 * @template ContentTypeT   The type of the {@link SearchOptions.contentType `contentType`}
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
 * @param match             The current match in the current `file` being checked.
 * 
 * @param target            The {@link MatchTarget} used to match `match`.
 * 
 * @param file              The current file from the Gulp stream being transformed.
 * 
 * @param options           The {@link SearchOptions transformation options object} containing
 *                          the {@link SearchOptions.matchFilter `matchFilter`}.
 * 
 * @param chunk             Details about the current chunk from the current
 *                          `file` from the Gulp Stream being transformed, if applicable.
 * 
 * @returns                 A {@link Promise} that resolves to `true` if the specified
 *                          `match` passed the {@link SearchOptions.matchFilter `matchFilter`}
 *                          or no {@link SearchOptions.matchFilter `matchFilter`} was specified.
 * 
 *                          If the `match` was filtered out of the transformation
 *                          by the designated {@link SearchOptions.matchFilter `matchFilter`},
 *                          the promise will resolve to `false`.
 * 
 * @throws                  A {@link TransformationTypeError} if the designated
 *                          {@link SearchOptions.matchFilter `matchFilter`} function returns
 *                          an invalid type of value.
 * 
 * @see                     {@link checkFileFilter `checkFileFilter()`}
 * 
 * @internal
 */
export const checkMatchFilter = async <
    ContentsT extends Contents,
    TargetT extends MatchTarget<ContentsT>
> (
    match: MatchDetails<ContentsT, TargetT>,
    target: TargetT,
    file: Vinyl,
    options: SearchOptions<ContentsT, TargetT> | undefined,
    chunk: ChunkDetails | undefined
): Promise<boolean> => {

    if (options?.matchFilter) {
        const returnValue = await promisify(options.matchFilter, match, target, file, chunk);

        if (typeof returnValue != 'undefined') {
            return assertIsDataType(returnValue, "boolean", true, "return value for the 'matchFilter' handler function");
        }
    }

    return true;

}

export const getMergedOptions = async <
    OptionsT extends AllTransformationOptions = AllTransformationOptions,
    ManagedT extends boolean = false
> (
    file: Vinyl,
    transformationOptions?: OptionsT,
    optionOverrides?: OptionsT,
    includeDefaultOptions?: boolean,
    managed?: ManagedT
): Promise<
    ManagedT extends true
        ? Pick<
            TransformationOptionManager,
            keyof OptionsT extends keyof TransformationOptionManager
                ? (keyof OptionsT) | 'copyFrom' | 'rawObject'
                : never
        >
        : OptionsT
> => {

    let mergedObj = TransformationOptionManager.newManager();

    if (includeDefaultOptions)
        mergedObj.copyFrom(PluginConfiguration.defaultOptions);
    if (transformationOptions)
        mergedObj.copyFrom(transformationOptions, true);
    if (mergedObj.optionOverrides)
        mergedObj.copyFrom(await promisify(mergedObj.optionOverrides(file)) ?? {});
    if (optionOverrides)
        mergedObj.copyFrom(optionOverrides);

    return (managed ? mergedObj : mergedObj.rawObject()) as any

};


/* Content Handler Helper Functions */

/**
 * Get the data to be injected into the current `file` passing
 * through the Gulp stream from the specified `contentsOrHandler`.
 * 
 * If `contentsOrHandler` is a `string` or {@link Buffer},
 * it will be returned immediately. If `contentsOrHandler` is a function,
 * it will be invoked and passed both `file` and `contents`. If `contentsOrHandler`
 * is an asynchronous function that returns a {@link Promise}, it will
 * automatically be `await`ed.
 * 
 * @template ContentsT          The {@link Contents} type being used to represent the contents
 *                              of the current `file` from the Gulp stream being transformed.
 * 
 * @param contentsOrHandler     The {@link InjectedContents injection data or handler function}.
 * @param file                  The current file from the Gulp stream being transformed.
 * @param contents              The contents of `file` as a `string` or {@link Buffer}.
 * 
 * @returns                     A {@link Promise} that resolves to the data either specified
 *                              or returned by `contentsOrHandler`.
 * 
 * @throws                      A {@link TransformationTypeError} if an invalid `contentOrHandler`
 *                              was specified or it returns an invalid value.
 * 
 * @see                         {@link getMatchedContentsData `getMatchedContentData()`}
 */
export const getInjectedContents = async <ContentsT extends Contents> (
    contentsOrHandler: InjectedContents<ContentsT>,
    file: Vinyl,
    contents: ContentsT
): ContentHandlerResult.AsyncResult => assertMatchingContentTypes(
    contents,
    await promisify(
        typeof contentsOrHandler == 'function'
            ? contentsOrHandler(file, contents)
            : contentsOrHandler
    ),
    true,
    "data"
);

/**
 * Get the data to be inserted into or used as a replacement in the
 * current `file` passing through the Gulp stream from the
 * specified `contentsOrHandler`.
 * 
 * If `contentsOrHandler` is a `string` or {@link Buffer},
 * it will be returned immediately. If `contentsOrHandler` is a function,
 * it will be invoked and passed `matchDetails`, `target`, `file` and
 * `chunkDetails`. If `contentsOrHandler` is an asynchronous function
 * that returns a {@link Promise}, it will automatically be `await`ed.
 * 
 * @template ContentsT          The {@link Contents} type being used to represent the contents
 *                              of the current `file` from the Gulp stream being transformed.
 * 
 * @template TargetT            The type of the {@link MatchTarget} being used
 *                              to match segments within the contents of files.
 * 
 * @param contentsOrHandler     The {@link InsertedContents injection data or handler function}.
 * @param file                  The current file from the Gulp stream being transformed.
 * @param contents              The contents of `file` as a `string` or {@link Buffer}.
 * 
 * @returns                     A {@link Promise} that resolves to the data either specified
 *                              or returned by `contentsOrHandler`.
 * 
 * @throws                      A {@link TransformationTypeError} if an invalid `contentOrHandler`
 *                              was specified or it returns an invalid value.
 * 
 * @see                         {@link getInjectedContents `getInjectedContents()`}
 */
export const getMatchedContentsData = async <
    ContentsT extends Contents,
    TargetT extends MatchTarget<ContentsT>
> (
    contentsOrHandler: InsertedContents<ContentsT, TargetT> | ReplacedContents<ContentsT, TargetT>,
    matchDetails: MatchDetails<ContentsT, TargetT>,
    target: TargetT,
    file: Vinyl,
    chunkDetails?: ChunkDetails
): ContentHandlerResult.AsyncResult => assertMatchingContentTypes(
    matchDetails.match,
    await promisify(
        typeof contentsOrHandler == 'function'
            ? contentsOrHandler(matchDetails, target, file, chunkDetails)
            : contentsOrHandler
    ),
    true,
    "data"
);

export const getMatchMap = <ContentsT extends Contents> (
    mapOrTarget: MatchTransformationMap<ContentsT> | MatchTarget<ContentsT>,
    replacement?: ContentsT | ContentMatcherFunction<ContentsT>
): MatchTransformationMap<ContentsT> => (
    mapOrTarget instanceof Map
        ? mapOrTarget
        : new MatchTransformationMap<ContentsT>((
            Array.isArray(mapOrTarget)
                ? mapOrTarget.map((target) => [target, replacement!])
                : [[mapOrTarget, replacement!]]
        ) as any)
);


/* Match Target Helper Functions */

/**
 * Check if `x` is a valid {@link MatchTarget}.
 * 
 * @template T  The type of the {@link MatchTarget} being tested for.
 * 
 * @param x     The value being tested.
 * 
 * @returns     `T` if `x` is a `string`, {@link Buffer},
 *              {@link RegExp} object, or array of `string`
 *              or `Buffer` values.
 */
export const isMatchTarget = <T extends MatchTarget> ( x: unknown ): x is T => (
    typeof x == 'string'
    || Buffer.isBuffer(x)
    || x instanceof RegExp
    || (Array.isArray(x) && x.every((value) => isMatchTarget(value)))
);

export function getMatches <
    ContentsT extends Contents,
    TargetT extends MatchTarget<ContentsT>
> (
    contents: Contents.BaseContents<ContentsT>,
    target: TargetT,
    matchOptions?: getMatches.MatchOptions
): getMatches.MatchResult<ContentsT, TargetT>[] {

    interface CachedMatchResult {
        index: number;
        match: Contents;
    }
    type CachedMatchResultMap = Map<
        MatchTarget.SingleTarget<ContentsT, TargetT>,
        CachedMatchResult | null
    >;

    // assertIsDataType<["string", "'Buffer'"], string | Buffer>(contents, ["string", "'Buffer'"]);

    const isBufferContents = Buffer.isBuffer(contents);
    const directTargetSearchContents = (
        (!isBufferContents && matchOptions?.caseInsensitive)
            ? contents.toLowerCase()
            : contents
    );
    const patternTargetSearchContents = (
        isBufferContents
            ? contents.toString('hex')
            : contents
    );

    const hasAllDirectTargets = isContentsOrArray(target, true);
    const hasAllPatternTargets = isPatternOrArray(target, true);
    const searchTargets = Array.isArray(target) ? target : [target];

    let matches: getMatches.MatchResult<ContentsT, TargetT>[] = [];
    let cachedMatchResults: CachedMatchResultMap = new Map();
    let remainingMatches = (
        (typeof matchOptions?.limit == 'number' && matchOptions.limit > 0)
            ? matchOptions?.limit
            : Infinity
    );
    let maxMatches = (
        (typeof matchOptions?.limit == 'number' && matchOptions.limit < 0)
            ? Math.abs(matchOptions?.limit)
            : Infinity
    );
    let matchWasFound: boolean = false;
    let maxMatchIndex: number = -1;

    const hasEligibleMatches = () => (
        cachedMatchResults
            .values()
            .some((matchResult) => (matchResult !== null && matchResult.index < maxMatchIndex))
    );

    do {
        matchWasFound = false;

        for (let i = 0; i < searchTargets.length; i++) {
            let currentRawTarget: MatchTarget.SingleTarget<ContentsT, TargetT> = searchTargets[i];
            let isDirectTarget = hasAllDirectTargets
                ? true
                : isContents(currentRawTarget);
            let currentConvertedTarget = (() => {

                if (isDirectTarget) {
                    if (!isBufferContents && Buffer.isBuffer(currentRawTarget)) {
                        const currentTarget = decodeBufferContents(currentRawTarget, matchOptions as BaseOptions);
    
                        return matchOptions?.caseInsensitive
                            ? currentTarget.toLowerCase()
                            : currentTarget;
                    }
                    else if (isBufferContents && typeof currentRawTarget == 'string') {
                        return encodeStringContents(currentRawTarget, matchOptions as BaseOptions);
                    }
                }

                return currentRawTarget;

            })();
            let searchContents = (
                isDirectTarget
                    ? directTargetSearchContents
                    : patternTargetSearchContents
            );
            let searchContentsSegmentMethodName = (
                typeof searchContents == 'string'
                    ? 'substring' as const satisfies keyof string
                    : 'subarray' as const satisfies keyof Buffer
            );
            let searchContentsSearchMethodName = (
                matchOptions?.searchFromEnd
                    ? 'lastIndexOf' as const satisfies keyof (string | Buffer)
                    : 'indexOf' as const satisfies keyof (string | Buffer)
            );
            let lastMatchResult = cachedMatchResults.get(currentRawTarget);
            let lastMatchPos = lastMatchResult?.index;
            let nextMatchOffset: number = (
                lastMatchResult && lastMatchPos !== undefined && lastMatchPos >= 0
                    ? (lastMatchPos + lastMatchResult.match.length)
                    : 0
            );

            if (maxMatchIndex < 0 || (lastMatchPos === undefined || lastMatchPos >= 0 && lastMatchPos < maxMatchIndex) || !hasEligibleMatches()) {
                let nextMatch: number | RegExpMatchArray | null = (() => {

                    const segmentToSearch: Contents = searchContents[searchContentsSegmentMethodName](
                        lastMatchResult && lastMatchPos !== undefined
                            ? nextMatchOffset
                            : undefined
                    );

                    if (isContents(currentConvertedTarget)) {
                        let searchContentsSearchMethodName: keyof (string | Buffer) = (
                            matchOptions?.searchFromEnd
                                ? 'lastIndexOf'
                                : 'indexOf'
                        );

                        return segmentToSearch[searchContentsSearchMethodName](currentConvertedTarget as any);
                    }
                    else {
                        return (segmentToSearch as string).match(currentConvertedTarget);
                    }

                })();
                let nextMatchPos: number = (
                    typeof nextMatch == 'number'
                        ? nextMatch
                        : nextMatch?.index ?? -1
                );
                let adjustedNextMatchPos: number = (
                    nextMatchPos >= 0
                        ? nextMatchPos + nextMatchOffset
                        : -1
                );

                cachedMatchResults.set(currentRawTarget, {
                    index: adjustedNextMatchPos,
                    match: (
                        Array.isArray(nextMatch)
                            ? nextMatch[0]
                            : currentConvertedTarget as MatchTarget.DirectTarget
                    )
                });

                if ((typeof nextMatch == 'number' && nextMatch >= 0) || (typeof nextMatch == 'object' && nextMatch !== null)) {
                    const contentsMethodName = (
                        typeof searchContents == 'string'
                            ? 'substring' as const satisfies keyof string
                            : 'subarray' as const satisfies keyof Buffer
                    );
                    const overlappingMatch = matches.find(
                        (match) => (
                            match.match.index <= nextMatchPos
                            && nextMatchPos < (match.match.index + match.match.match.length)
                        )
                    );
                    const matchedContents: ContentsT = (
                        typeof nextMatch == 'number'
                            ? searchContents[contentsMethodName](
                                nextMatchPos,
                                nextMatchPos + (currentConvertedTarget as ContentsT).length
                            )
                            : (
                                typeof nextMatch[0] == typeof contents
                                    ? nextMatch[0]
                                    : Buffer.from(nextMatch[0], 'hex')
                            )
                    );
                    
                    if (overlappingMatch) {
                        const stringify = ( data: Contents | MatchTarget.SingleTarget ): string => (
                            Buffer.isBuffer(data)
                                ? `<Buffer ${data.toString('hex').toUpperCase().replaceAll(/[0-9a-fA-F]{2}(?!$)/g, '$& ')}>`
                                : data instanceof RegExp
                                    ? inspect(data)
                                    : `"${data}"`
                        );

                        handleOptionalError(
                            new Error(
                                "The specified match targets matched the same sequence of "
                                + (isBufferContents ? "bytes" : "characters")
                                + " more than once:"
                                + `\n\tOriginal Target: ${stringify(overlappingMatch.target)}`
                                + `\n\tOriginal Match: [Index: ${overlappingMatch.match.fileIndex}] ${stringify(overlappingMatch.match.match)}`
                                + "\n"
                                + `\n\tOverlapping Target: ${stringify(currentRawTarget)}`
                                + `\n\tOverlapping Match: [Index: ${adjustedNextMatchPos + (matchOptions?.fileOffset ?? 0)}] ${stringify(matchedContents)}`
                            ),
                            matchOptions?.errorReportingLevel,
                            matchOptions?.transformation
                        );
                        continue;
                    }

                    if (isContents<MatchTarget.DirectTarget<ContentsT>>(currentConvertedTarget) && typeof nextMatch == 'number') {
                        (matches as getMatches.MatchResult<ContentsT, MatchTarget.DirectTarget<ContentsT>>[]).push({
                            match: {
                                index: adjustedNextMatchPos,
                                fileIndex: adjustedNextMatchPos + (matchOptions?.fileOffset ?? 0),
                                match: matchedContents
                            } as MatchDetails<ContentsT, ContentsT>,
                            target: currentConvertedTarget
                        });
                    }
                    else if (isPattern(currentConvertedTarget) && typeof nextMatch == 'object') {
                        (matches as getMatches.MatchResult<ContentsT, MatchTarget.PatternTarget>[]).push({
                            match: {
                                index: adjustedNextMatchPos,
                                fileIndex: adjustedNextMatchPos + (matchOptions?.fileOffset ?? 0),
                                match: matchedContents,
                                groups: nextMatch.slice(1).map(
                                    (value, index) => ((
                                        value === undefined || typeof value == typeof contents
                                            ? value
                                            : Buffer.from(value, 'hex')
                                    ) as ContentsT)
                                ),
                                namedGroups: (() => {
            
                                    const matchGroups = nextMatch.groups ?? {};
                                    let namedGroups: Record<string, ContentsT | undefined> = {};
            
                                    for (let name in matchGroups) {
                                        let group = matchGroups[name];
            
                                        namedGroups[name] = (
                                            group === undefined || typeof contents == typeof group
                                                ? group
                                                : Buffer.from(group, 'hex')
                                        ) as ContentsT | undefined;
                                    }
            
                                    return namedGroups;
            
                                })()
                            },
                            target: currentConvertedTarget
                        });
                    }

                    matchWasFound = true;
                    remainingMatches--;
                }
            }
        }

        if (maxMatchIndex == -1 || !hasEligibleMatches()) {
            // matches.sort((a, b) => (a.match.index - b.match.index));
            // maxMatchIndex = matches[matches.length - 1]!.match.index;
            maxMatchIndex = cachedMatchResults
                .values()
                .toArray()
                .sort((a, b) => (b?.index ?? -1) - (a?.index ?? -1))
                [0]!
                .index;
        }
    } while (matchWasFound && (remainingMatches > 0 || hasEligibleMatches()));

    matches.sort((a, b) => (a.match.index - b.match.index));

    if (remainingMatches < 0)
        matches = matches.slice(0, remainingMatches);
    if (matches.length > maxMatches)
        matches = matches.slice(0, maxMatches);

    // if (isContentsOrArray(target, true)) {
    //     let searchContents = (
    //         !isBufferContents && matchOptions?.caseInsensitive
    //             ? contents.toLowerCase()
    //             : contents
    //     ) as Contents.BaseContents<ContentsT>;
    //     let targets = Array.isArray(target) ? target : [target];
    //     let matchResults: Map<typeof targets[number], number> = new Map();
    //     let matchWasFound: boolean = false;
    //     let maxMatchIndex: number = -1;

    //     const hasEligibleMatches = () => (
    //         matchResults
    //             .values()
    //             .some((matchIndex) => (matchIndex < maxMatchIndex))
    //     );

    //     do {
    //         matchWasFound = false;

    //         for (let i = 0; i < targets.length; i++) {
    //             let currentTarget: Exclude<Exclude<TargetT, RegExp>, MatchTarget.DirectTargetList<ContentsT>> = targets[i];
    //             let searchTarget = (() => {

    //                 let searchTarget = (
    //                     (!isBufferContents && typeof currentTarget != 'string')
    //                         ? decodeBufferContents(currentTarget, matchOptions as BaseOptions)
    //                         : (isBufferContents && typeof currentTarget == 'string')
    //                             ? encodeStringContents(currentTarget, matchOptions as BaseOptions)
    //                             : currentTarget
    //                 );

    //                 return (
    //                     typeof searchTarget == 'string' && matchOptions?.caseInsensitive
    //                         ? searchTarget.toLowerCase()
    //                         : searchTarget
    //                 );

    //             })();

    //             let searchContentsSearchMethodName: keyof (string | Buffer) = (
    //                 matchOptions?.searchFromEnd
    //                     ? 'lastIndexOf'
    //                     : 'indexOf'
    //             );
    //             let lastMatchPos: number | undefined = matchResults.get(currentTarget);

    //             if (maxMatchIndex < 0 || (lastMatchPos === undefined || lastMatchPos >= 0 && lastMatchPos < maxMatchIndex) || !hasEligibleMatches()) {
    //                 let nextMatchPos: number = searchContents[searchContentsSearchMethodName](
    //                     searchTarget as any,
    //                     (
    //                         lastMatchPos !== undefined
    //                             ? lastMatchPos + (matchOptions?.searchFromEnd ? -1 : 1)
    //                             : undefined
    //                     )
    //                 );
                    
    //                 matchResults.set(currentTarget, nextMatchPos);
        
    //                 if (nextMatchPos >= 0) {
    //                     const contentsMethodName = (
    //                         typeof searchContents == 'string'
    //                             ? 'substring' as const satisfies keyof string
    //                             : 'subarray' as const satisfies keyof Buffer
    //                     );
    
    //                     matches.forEach((match) => {

    //                         if (match.match.index == nextMatchPos) {
    //                             console.log(nextMatchPos, lastMatchPos, maxMatchIndex, matchResults);
    //                         }

    //                     });

    //                     (matches as unknown as getMatches.MatchResult<ContentsT, Exclude<TargetT, RegExp>>[]).push({
    //                         match: {
    //                             index: nextMatchPos,
    //                             fileIndex: nextMatchPos + (matchOptions?.fileOffset ?? 0),
    //                             match: contents[contentsMethodName](
    //                                 nextMatchPos,
    //                                 nextMatchPos + searchTarget.length
    //                             )
    //                         },
    //                         target: currentTarget
    //                     });
    //                     matchWasFound = true;
    //                     remainingMatches--;
    //                 }
    //             }
    //         }

    //         if (maxMatchIndex == -1 || !hasEligibleMatches()) {
    //             // matches.sort((a, b) => (a.match.index - b.match.index));
    //             // maxMatchIndex = matches[matches.length - 1]!.match.index;
    //             maxMatchIndex = matchResults
    //                 .values()
    //                 .toArray()
    //                 .sort((a, b) => b - a)
    //                 [0]!;
    //         }
    //     } while (matchWasFound && (remainingMatches > 0 || hasEligibleMatches()));

    //     matches.sort((a, b) => (a.match.index - b.match.index));

    //     if (remainingMatches < 0)
    //         matches = matches.slice(0, remainingMatches);
    //     if (matches.length > maxMatches)
    //         matches = matches.slice(0, maxMatches);
    // }
    // else if (isRegularExpressionOrArray(target, true)) {
    //     let searchString: string = (isBufferContents ? contents.toString('hex') : contents);
    //     let regexes = Array.isArray(target) ? target : [target];

    //     regexLoop: for (let i = 0; i < regexes.length; i++) {
    //         let regex = new RegExp(
    //             regexes[i].source,
    //             regexes[i].flags.replaceAll(/g|i|d/g, '')
    //                 + 'g'
    //                 + (!isBufferContents && matchOptions?.caseInsensitive ? 'i' : '')
    //                 + 'd'
    //         );
    //         let searchResults = (
    //             matchOptions?.searchFromEnd
    //                 ? [...searchString.matchAll(regex)].reverse()
    //                 : searchString.matchAll(regex)
    //         );
    
    //         matchLoop: for (let match of searchResults) {
    //             if (isBufferContents && match.index % 2 != 0)
    //                 continue;
    
    //             let matchIndex = (isBufferContents ? (match.index / 2) : match.index);
    
    //             (matches as unknown as getMatches.MatchResult<ContentsT, RegExp>[]).push({
    //                 match: {
    //                     index: matchIndex,
    //                     fileIndex: matchIndex + (matchOptions?.fileOffset ?? 0),
    //                     match: (
    //                         typeof match[0] == typeof contents
    //                             ? match[0]
    //                             : Buffer.from(match[0], 'hex')
    //                     ) as ContentsT,
    //                     groups: match.slice(1).map((value, index) => (
    //                         (
    //                             match[0] === undefined || typeof match[0] == typeof contents
    //                                 ? match[0]
    //                                 : Buffer.from(match[0], 'hex')
    //                         ) as ContentsT
    //                     )),
    //                     namedGroups: (() => {
    
    //                         const matchGroups = match.groups ?? {};
    //                         let namedGroups: Record<string, ContentsT | undefined> = {};
    
    //                         for (let name in matchGroups) {
    //                             let group = matchGroups[name];
    
    //                             namedGroups[name] = (
    //                                 group === undefined || typeof contents == typeof group
    //                                     ? group
    //                                     : Buffer.from(group, 'hex')
    //                             ) as ContentsT | undefined;
    //                         }
    
    //                         return namedGroups;
    
    //                     })()
    //                 },
    //                 target
    //             });
    //             remainingMatches--;
    
    //             if (matches.length > maxMatches)
    //                 matches.shift();
    //             if (remainingMatches == 0)
    //                 break regexLoop;
    //         }
    //     }
    // }
    // else {
    //     throw new TransformationTypeError({
    //         expectedType: ["string", "'Buffer'", "'RegExp'"],
    //         actualValue: contents
    //     });
    // }

    return matches;

}
export namespace getMatches {

    type TransformationMatchOptions = Pick<
        SearchOptions.StringContentOptions,
        'limit' | 'caseInsensitive' | 'searchFromEnd' | 'errorReportingLevel'
    >;

    export interface MatchOptions extends TransformationMatchOptions {

        searchOffset?: number;
        fileOffset?: number;
        transformation?: TransformationName;

    }

    export interface MatchResult <
        ContentsT extends Contents = Contents,
        TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>
    > {

        match: MatchDetails<ContentsT, TargetT>;
        target: MatchTarget.SingleTarget<ContentsT, TargetT>;

    }

}


/* Type Assertions */

/**
 * Assert that the specified `data` is of the specified {@link ContentType}.
 * 
 * This function is functionally equivalent to:
 * ```ts
 * assertIsContentType(data, type, passThrough, "data");
 * ```
 * 
 * To get the {@link ContentType} of an arbitrary piece of data,
 * see {@link getContentType `getContentType()`}.
 * 
 * To assert that two separate values are of the same
 * {@link ContentType}, see {@link assertMatchingContentTypes `assertMatchingContentTypes()`}.
 * 
 * @template ContentTypeT   The type of the `type` argument.
 * @template ContentsT      The {@link Contents} type to use, which is inferred from `ContentTypeT`.
 * 
 * @param data              The data being tested.
 * 
 * @param type              The {@link ContentType} to test for.
 * 
 *                          Defaults to `'string'`.
 * 
 * @param passThrough       Indicates if `data` should be returned on success.
 * 
 * @throws                  A {@link TransformationTypeError} if `data` is not of the specified `type`.
 * 
 * @see                     {@link getContentType `getContentType()`}
 * @see                     {@link assertMatchingContentTypes `assertMatchingContentTypes()`}
 * @see                     {@link assertTargetIsContentType `assertTargetIsContentType()`}
 * @see                     {@link assertTargetIsContentTypeOrRegExp `assertTargetIsContentTypeOrRegExp()`}
 * @see                     {@link assertReplacementIsContentType `assertReplacementIsContentType()`}
 * 
 * @internal
 */
export function assertDataIsContentType <
    ContentTypeT extends ContentType,
    ContentsT extends Contents = Contents<ContentTypeT>
> (
    data: unknown,
    type: ContentTypeT | undefined,
    passThrough?: false
): asserts data is ContentsT;
/**
 * Assert that the specified `data` is of the specified {@link ContentType}.
 * 
 * This function is functionally equivalent to calling:
 * ```ts
 * assertIsContentType(data, type, passThrough, "data");
 * ```
 * 
 * To get the {@link ContentType} of an arbitrary piece of data,
 * see {@link getContentType `getContentType()`}.
 * 
 * To assert that two separate values are of the same
 * {@link ContentType}, see {@link assertMatchingContentTypes `assertMatchingContentTypes()`}.
 * 
 * @template ContentTypeT   The type of the `type` argument.
 * @template ContentsT      The {@link Contents} type to use, which is inferred from `ContentTypeT`.
 * 
 * @param data              The data being tested.
 * 
 * @param type              The {@link ContentType} to test for.
 * 
 *                          Defaults to `'string'`.
 * 
 * @param passThrough       Indicates if `data` should be returned on success.
 * 
 * @returns                 `data` on success.
 * 
 * @throws                  A {@link TransformationTypeError} if `data` is not of the specified `type`.
 * 
 * @see                     {@link getContentType `getContentType()`}
 * @see                     {@link assertMatchingContentTypes `assertMatchingContentTypes()`}
 * @see                     {@link assertTargetIsContentType `assertTargetIsContentType()`}
 * @see                     {@link assertTargetIsContentTypeOrRegExp `assertTargetIsContentTypeOrRegExp()`}
 * @see                     {@link assertReplacementIsContentType `assertReplacementIsContentType()`}
 * 
 * @internal
 */
export function assertDataIsContentType <
    ContentTypeT extends ContentType,
    ContentsT extends Contents = Contents<ContentTypeT>
> (
    data: unknown,
    type: ContentTypeT | undefined,
    passThrough: true
): ContentsT;
export function assertDataIsContentType (
    data: unknown,
    type?: ContentType,
    passThrough?: boolean
) {

    return assertIsContentType(data, type, passThrough, "data");

};

/**
 * Assert that the specified `target` is of the specified {@link ContentType}.
 * 
 * This function is functionally equivalent to:
 * ```ts
 * assertIsContentType(target, type, passThrough, "match target");
 * ```
 * 
 * To get the {@link ContentType} of an arbitrary piece of data,
 * see {@link getContentType `getContentType()`}.
 * 
 * To assert that two separate values are of the same
 * {@link ContentType}, see {@link assertMatchingContentTypes `assertMatchingContentTypes()`}.
 * 
 * @template ContentTypeT   The type of the `type` argument.
 * @template ContentsT      The {@link Contents} type to use, which is inferred from `ContentTypeT`.
 * 
 * @param target            The {@link MatchTarget target} being tested.
 * 
 * @param type              The {@link ContentType} to test for.
 * 
 *                          Defaults to `'string'`.
 * 
 * @param passThrough       Indicates if `target` should be returned on success.
 * 
 * @throws                  A {@link TransformationTypeError} if `target` is not of the specified `type`.
 * 
 * @see                     {@link getContentType `getContentType()`}
 * @see                     {@link assertMatchingContentTypes `assertMatchingContentTypes()`}
 * @see                     {@link assertDataIsContentType `assertDataIsContentType()`}
 * @see                     {@link assertTargetIsContentTypeOrRegExp `assertTargetIsContentTypeOrRegExp()`}
 * @see                     {@link assertReplacementIsContentType `assertReplacementIsContentType()`}
 * 
 * @internal
 */
export function assertTargetIsContentType <
    ContentTypeT extends ContentType,
    ContentsT extends Contents = Contents<ContentTypeT>
> (
    target: unknown,
    type: ContentTypeT | undefined,
    passThrough?: false
): asserts target is ContentsT;
/**
 * Assert that the specified `target` is of the specified {@link ContentType}.
 * 
 * This function is functionally equivalent to:
 * ```ts
 * assertIsContentType(target, type, passThrough, "match target");
 * ```
 * 
 * To get the {@link ContentType} of an arbitrary piece of data,
 * see {@link getContentType `getContentType()`}.
 * 
 * To assert that two separate values are of the same
 * {@link ContentType}, see {@link assertMatchingContentTypes `assertMatchingContentTypes()`}.
 * 
 * @template ContentTypeT   The type of the `type` argument.
 * @template ContentsT      The {@link Contents} type to use, which is inferred from `ContentTypeT`.
 * 
 * @param target            The {@link MatchTarget target} being tested.
 * 
 * @param type              The {@link ContentType} to test for.
 * 
 *                          Defaults to `'string'`.
 * 
 * @param passThrough       Indicates if `target` should be returned on success.
 * 
 * @returns                 `target` on success.
 * 
 * @throws                  A {@link TransformationTypeError} if `target` is not of the specified `type`.
 * 
 * @see                     {@link getContentType `getContentType()`}
 * @see                     {@link assertMatchingContentTypes `assertMatchingContentTypes()`}
 * @see                     {@link assertDataIsContentType `assertDataIsContentType()`}
 * @see                     {@link assertTargetIsContentTypeOrRegExp `assertTargetIsContentTypeOrRegExp()`}
 * @see                     {@link assertReplacementIsContentType `assertReplacementIsContentType()`}
 * 
 * @internal
 */
export function assertTargetIsContentType <
    ContentTypeT extends ContentType,
    ContentsT extends Contents = Contents<ContentTypeT>
> (
    target: unknown,
    type: ContentTypeT | undefined,
    passThrough: true
): ContentsT;
export function assertTargetIsContentType (
    target: unknown,
    type?: ContentType,
    passThrough?: boolean
) {

    return assertIsContentType(target, type, passThrough, "match target");

};

/**
 * Assert that the specified `target` is of the specified {@link ContentType}
 * or is a {@link RegExp} object.
 * 
 * To get the {@link ContentType} of an arbitrary piece of data,
 * see {@link getContentType `getContentType()`}.
 * 
 * To assert that two separate values are of the same
 * {@link ContentType}, see {@link assertMatchingContentTypes `assertMatchingContentTypes()`}.
 * 
 * @template ContentTypeT   The type of the `type` argument.
 * @template ContentsT      The {@link Contents} type to use, which is inferred from `ContentTypeT`.
 * 
 * @param target            The {@link MatchTarget target} being tested.
 * 
 * @param type              The {@link ContentType} to test for.
 * 
 *                          Defaults to `'string'`.
 * 
 * @param passThrough       Indicates if `target` should be returned on success.
 * 
 * @throws                  A {@link TransformationTypeError} if `target` is not of the specified `type`
 *                          or a {@link RegExp} object.
 * 
 * @see                     {@link getContentType `getContentType()`}
 * @see                     {@link assertMatchingContentTypes `assertMatchingContentTypes()`}
 * @see                     {@link assertDataIsContentType `assertDataIsContentType()`}
 * @see                     {@link assertTargetIsContentType `assertTargetIsContentType()`}
 * @see                     {@link assertReplacementIsContentType `assertReplacementIsContentType()`}
 * 
 * @internal
 */
export function assertTargetIsContentTypeOrRegExp <
    ContentTypeT extends ContentType,
    ContentsT extends Contents = Contents<ContentTypeT>
> (
    target: unknown,
    type: ContentTypeT | undefined,
    passThrough?: false
): asserts target is ContentsT;
/**
 * Assert that the specified `target` is of the specified {@link ContentType}
 * or is a {@link RegExp} object.
 * 
 * To get the {@link ContentType} of an arbitrary piece of data,
 * see {@link getContentType `getContentType()`}.
 * 
 * To assert that two separate values are of the same
 * {@link ContentType}, see {@link assertMatchingContentTypes `assertMatchingContentTypes()`}.
 * 
 * @template ContentTypeT   The type of the `type` argument.
 * @template ContentsT      The {@link Contents} type to use, which is inferred from `ContentTypeT`.
 * 
 * @param target            The {@link MatchTarget target} being tested.
 * 
 * @param type              The {@link ContentType} to test for.
 * 
 *                          Defaults to `'string'`.
 * 
 * @param passThrough       Indicates if `target` should be returned on success.
 * 
 * @returns                 `target` on success.
 * 
 * @throws                  A {@link TransformationTypeError} if `target` is not of the specified `type`
 *                          or a {@link RegExp} object.
 * 
 * @see                     {@link getContentType `getContentType()`}
 * @see                     {@link assertMatchingContentTypes `assertMatchingContentTypes()`}
 * @see                     {@link assertDataIsContentType `assertDataIsContentType()`}
 * @see                     {@link assertTargetIsContentType `assertTargetIsContentType()`}
 * @see                     {@link assertReplacementIsContentType `assertReplacementIsContentType()`}
 * 
 * @internal
 */
export function assertTargetIsContentTypeOrRegExp <
    ContentTypeT extends ContentType,
    ContentsT extends Contents = Contents<ContentTypeT>
> (
    target: unknown,
    type: ContentTypeT | undefined,
    passThrough: true
): ContentsT;
export function assertTargetIsContentTypeOrRegExp (
    target: unknown,
    type?: ContentType,
    passThrough?: boolean
) {

    return assertIsDataType(
        target,
        [getContentTypeDataType(type ?? 'string'), "'RegExp'"],
        passThrough,
        "match target"
    );

};

/**
 * Assert that the specified `replacement` is of the specified {@link ContentType}.
 * 
 * This function is functionally equivalent to:
 * ```ts
 * assertIsContentType(replacement, type, passThrough, "replacement");
 * ```
 * 
 * To get the {@link ContentType} of an arbitrary piece of data,
 * see {@link getContentType `getContentType()`}.
 * 
 * To assert that two separate values are of the same
 * {@link ContentType}, see {@link assertMatchingContentTypes `assertMatchingContentTypes()`}.
 * 
 * @template ContentTypeT   The type of the `type` argument.
 * @template ContentsT      The {@link Contents} type to use, which is inferred from `ContentTypeT`.
 * 
 * @param replacement       The replacement data being tested.
 * 
 * @param type              The {@link ContentType} to test for.
 * 
 *                          Defaults to `'string'`.
 * 
 * @param passThrough       Indicates if `replacement` should be returned on success.
 * 
 * @throws                  A {@link TransformationTypeError} if `replacement` is not of the specified `type`.
 * 
 * @see                     {@link getContentType `getContentType()`}
 * @see                     {@link assertMatchingContentTypes `assertMatchingContentTypes()`}
 * @see                     {@link assertDataIsContentType `assertDataIsContentType()`}
 * @see                     {@link assertTargetIsContentType `assertTargetIsContentType()`}
 * @see                     {@link assertTargetIsContentTypeOrRegExp `assertTargetIsContentTypeOrRegExp()`}
 * 
 * @internal
 */
export function assertReplacementIsContentType <
    ContentTypeT extends ContentType,
    ContentsT extends Contents = Contents<ContentTypeT>
> (
    replacement: unknown,
    type: ContentTypeT | undefined,
    passThrough?: false
): asserts replacement is ContentsT;
/**
 * Assert that the specified `replacement` is of the specified {@link ContentType}.
 * 
 * This function is functionally equivalent to:
 * ```ts
 * assertIsContentType(replacement, type, passThrough, "replacement");
 * ```
 * 
 * To get the {@link ContentType} of an arbitrary piece of data,
 * see {@link getContentType `getContentType()`}.
 * 
 * To assert that two separate values are of the same
 * {@link ContentType}, see {@link assertMatchingContentTypes `assertMatchingContentTypes()`}.
 * 
 * @template ContentTypeT   The type of the `type` argument.
 * @template ContentsT      The {@link Contents} type to use, which is inferred from `ContentTypeT`.
 * 
 * @param replacement       The replacement data being tested.
 * 
 * @param type              The {@link ContentType} to test for.
 * 
 *                          Defaults to `'string'`.
 * 
 * @param passThrough       Indicates if `replacement` should be returned on success.
 * 
 * @returns                 `replacement` on success.
 * 
 * @throws                  A {@link TransformationTypeError} if `replacement` is not of the specified `type`.
 * 
 * @see                     {@link getContentType `getContentType()`}
 * @see                     {@link assertMatchingContentTypes `assertMatchingContentTypes()`}
 * @see                     {@link assertDataIsContentType `assertDataIsContentType()`}
 * @see                     {@link assertTargetIsContentType `assertTargetIsContentType()`}
 * @see                     {@link assertTargetIsContentTypeOrRegExp `assertTargetIsContentTypeOrRegExp()`}
 * 
 * @internal
 */
export function assertReplacementIsContentType <
    ContentTypeT extends ContentType,
    ContentsT extends Contents = Contents<ContentTypeT>
> (
    replacement: unknown,
    type: ContentTypeT | undefined,
    passThrough: true
): ContentsT;
export function assertReplacementIsContentType (
    replacement: unknown,
    type?: ContentType,
    passThrough?: boolean
) {

    return assertIsContentType(replacement, type, passThrough, 'replacement');

};


/* Content Transformation Helper Functions */

/**
 * Concatenate the contents of all of the specified
 * `string`s or {@link Buffer}s together.
 * 
 * The values are concatenated from **left-to-right**.
 * 
 * @template ContentsT  The {@link Contents} type of the values
 *                      being concatenated together.
 * 
 * @param first         The first `string` or {@link Buffer} all of
 *                      the `others` are being concatenated together with.
 * 
 * @param others        An arbitrary number of other `string` or {@link Buffer}
 *                      values to be concatenated together.
 * 
 * @returns             A new `string` or {@link Buffer} containing the concatenated
 *                      contents of all of the specified `string`s or `Buffer`s.
 * 
 * @throws              A {@link TransformationTypeError} if any of the values being
 *                      concatenated together are not the same type as `first`.
 * 
 * @internal
 */
export const concatContents = <ContentsT extends Contents> (
    first: ContentsT,
    ...others: ContentsT[]
): ContentsT => (
    others.forEach((next) => assertMatchingContentTypes(first, next)),
    typeof first == 'string'
        ? first.concat(...others as string[])
        : Buffer.concat([first, ...others as Buffer[]])
) as ContentsT;


export async function replaceInFile <
    ContentsT extends Contents = Contents,
    TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>
> (
    contents: ContentsT,
    target: TargetT,
    replacement: (InsertedContents<ContentsT, TargetT> | ReplacedContents<ContentsT, TargetT>),
    file: Vinyl,
    chunk: ChunkDetails | undefined,
    options: SearchOptions<ContentsT, TargetT> | undefined,
    transformationDetails?: TransformationDetails
): Promise<ContentsT>;
export async function replaceInFile <
    ContentsT extends Contents = Contents,
    TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>
> (
    contents: ContentsT,
    replacementMap: MatchTransformationMap<ContentsT>,
    file: Vinyl,
    chunk: ChunkDetails | undefined,
    options: SearchOptions<ContentsT, TargetT> | undefined,
    transformationDetails?: TransformationDetails
): Promise<ContentsT>;
export async function replaceInFile <
    ContentsT extends Contents = Contents,
    TargetT extends MatchTarget<ContentsT> = MatchTarget<ContentsT>
> (
    contents: ContentsT,
    targetOrReplacementMap: MatchTarget<ContentsT> | MatchTransformationMap<ContentsT>,
    replacementOrFile: (
          InsertedContents<ContentsT, TargetT> | ReplacedContents<ContentsT, TargetT> | Vinyl
    ),
    fileOrChunk: Vinyl | ChunkDetails | undefined,
    chunkOrOptions: ChunkDetails | SearchOptions<ContentsT, TargetT> | undefined,
    options?: SearchOptions<ContentsT, TargetT>,
    transformationDetails?: TransformationDetails
): Promise<ContentsT>;
export async function replaceInFile (
    contents: Contents,
    targetOrReplacementMap: MatchTarget | MatchTransformationMap,
    replacementOrFile: InsertedContents | ReplacedContents | Vinyl,
    fileOrChunk: Vinyl | ChunkDetails | undefined,
    chunkOrOptions: ChunkDetails | SearchOptions | undefined,
    optionsOrTransformationDetails?: SearchOptions | TransformationDetails,
    transformationDetails?: TransformationDetails
): Promise<Contents> {

    let replacementMap = getMatchMap(targetOrReplacementMap, replacementOrFile as InsertedContents | ReplacedContents);
    let modifiedContents: Contents = contents;
    let file = (
        replacementOrFile instanceof Vinyl
            ? replacementOrFile
            : fileOrChunk as Vinyl
    );
    let chunk = (
        fileOrChunk instanceof ChunkDetails
            ? fileOrChunk
            : chunkOrOptions instanceof ChunkDetails
                ? chunkOrOptions
                : undefined
    ) as ChunkDetails | undefined;
    let replacementOptions = (
        chunkOrOptions && !(chunkOrOptions instanceof ChunkDetails)
            ? chunkOrOptions
            : optionsOrTransformationDetails
    );
    let searchOptions = replacementOptions as (typeof replacementOptions & SearchOptions.StringContentOptions) | undefined;
    let contentType: ContentType.OptionValue = (
        searchOptions?.contentType != 'auto'
            ? (searchOptions?.contentType ?? 'string')
            : await getFileContentType(file, searchOptions)
    );
    let limit: number = (() => {
        
        let limit: number | SearchOptions.NoLimit = (searchOptions?.limit ?? 1);
    
        if (limit == false)
            limit = -1;

        return limit;

    })();
    let matchCount: number = 0;
    let lastMatchResult: getMatches.MatchResult | undefined;
    let resolvedTransformationDetails = (
        optionsOrTransformationDetails && !(chunkOrOptions instanceof ChunkDetails)
            ? TransformationDetails.getDetails(optionsOrTransformationDetails as TransformationDetails)
            : transformationDetails
                ? TransformationDetails.getDetails(transformationDetails)
                : undefined
    );
    let matchResults = getMatches(
        contents,
        replacementMap.keys().toArray().flat(),
        {
            limit: searchOptions?.limit ?? 1,
            errorReportingLevel: searchOptions?.errorReportingLevel,
            transformation: resolvedTransformationDetails?.transformation.name
        }
    ) as getMatches.MatchResult[];

    for (let i = 0; i < matchResults.length; i++) {
        const matchResult = matchResults[i]!;
        const replacement = replacementMap.get(matchResult.target);

        if (await checkMatchFilter(matchResult.match, matchResult.target, file, searchOptions, chunk)) {
            if (resolvedTransformationDetails) {
                resolvedTransformationDetails.transformation.emit(
                    TransformationEvent.BEFORE_MATCH_TRANSFORMATION,
                    resolvedTransformationDetails.transformation.name,
                    matchResult.match,
                    matchResult.target,
                    file,
                    modifiedContents,
                    chunk
                );
            }

            let nextMatchPos = matchResult.match.index + (modifiedContents.length - contents.length);
            let replacementContents = await promisify(
                typeof replacement == 'function'
                    ? replacement(matchResult.match, matchResult.target, file, chunk)
                    : typeof replacement == 'string'
                        // Adds support for special replacement patterns in `string` replacements.
                        // See: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/replace#specifying_a_string_as_the_replacement
                        ? (matchResult.match.match as string).replace(
                            matchResult.target as MatchTarget.SingleTarget<string>,
                            replacement
                        )
                        : replacement
            );

            if (typeof modifiedContents == 'string') {
                assertReplacementIsContentType(replacementContents, 'string');
                modifiedContents = (
                    modifiedContents.slice(0, nextMatchPos)
                    + replacementContents
                    + modifiedContents.slice(nextMatchPos + matchResult.match.match.length)
                );
            }
            else {
                assertReplacementIsContentType(replacementContents, 'buffer');
                modifiedContents = Buffer.concat([
                    modifiedContents.subarray(0, nextMatchPos),
                    replacementContents,
                    modifiedContents.subarray(nextMatchPos + matchResult.match.match.length)
                ]);
            }

            if (resolvedTransformationDetails) {
                resolvedTransformationDetails.transformation.emit(
                    TransformationEvent.AFTER_MATCH_TRANSFORMATION,
                    resolvedTransformationDetails.transformation.name,
                    matchResult.match,
                    matchResult.target,
                    file,
                    modifiedContents,
                    chunk
                );
            }
        }
    }

    // for (const [target, replacement] of replacementMap) {
    //     let matchResult = getMatches(
    //         contents,
    //         target,
    //         Object.assign(
    //             {},
    //             searchOptions,
    //             {
    //                 limit: 1,
    //                 searchOffset: (
    //                     lastMatchResult
    //                         ? lastMatchResult.match.index + (searchOptions?.searchFromEnd ? -1 : 1)
    //                         : undefined
    //                 ),
    //                 fileOffset: chunk?.offset
    //             } as getMatches.MatchOptions
    //         )
    //     )[0];
        
    //     if (matchResult && await checkMatchFilter(matchResult.match, matchResult.target, file, searchOptions, chunk)) {
    //         let nextMatchPos = matchResult.match.index + (contents.length - modifiedContents.length);
    //         let replacementContents = await promisify(
    //             typeof replacement == 'function'
    //                 ? replacement(matchResult.match, matchResult.target, file, chunk)
    //                 : replacement
    //         );

    //         if (typeof modifiedContents == 'string') {
    //             assertReplacementIsContentType(replacementContents, 'string');
    //             modifiedContents = (
    //                 modifiedContents.slice(0, nextMatchPos)
    //                 +  (matchResult.match.match as string).replace(
    //                     target as MatchTarget.SingleTarget<string>,
    //                     replacementContents
    //                 )
    //                 + modifiedContents.slice(nextMatchPos + matchResult.match.match.length)
    //             );
    //         }
    //         else {
    //             assertReplacementIsContentType(replacementContents, 'buffer');
    //             modifiedContents = Buffer.concat([
    //                 modifiedContents.subarray(0, nextMatchPos),
    //                 replacementContents,
    //                 modifiedContents.subarray(nextMatchPos + matchResult.match.match.length)
    //             ]);
    //         }

    //         matchCount++;
    //     }

    //     lastMatchResult = matchResult;

    //     if (matchCount >= limit)
    //         break;

    //     // // Direct Match Replacements
    //     // if ( !(target instanceof RegExp) ) {
    //     //     let nextMatchPos: number = -1;
    //     //     let searchTargets = Array.isArray(target) ? target : [target];
    //     //     let searchContents: Contents = modifiedContents;
    
    //     //     if (typeof searchContents == 'string' && searchOptions?.caseInsensitive)
    //     //         searchContents = searchContents.toLowerCase();
    
    //     //     for (let i = 0; i < searchTargets.length; i++) {
    //     //         let searchTarget = searchTargets[i];

    //     //         assertTargetIsContentTypeOrRegExp(searchTarget, contentType);
    
    //     //         if (typeof searchTarget == 'string' && searchOptions?.caseInsensitive)
    //     //             searchTarget = searchTarget.toLowerCase() as Contents;
    
    //     //         do {
    //     //             matchCount++;
    //     //             nextMatchPos = searchContents[searchOptions?.searchFromEnd ? 'lastIndexOf' : 'indexOf'](
    //     //                 searchTarget as any,
    //     //                 nextMatchPos >= 0
    //     //                     ? (nextMatchPos + (searchOptions?.searchFromEnd ? -1 : 1))
    //     //                     : undefined
    //     //             );
        
    //     //             if (nextMatchPos >= 0) {
    //     //                 let matchDetails: MatchDetails = {
    //     //                     match: modifiedContents[typeof modifiedContents == 'string' ? 'substring' : 'subarray'](
    //     //                         nextMatchPos,
    //     //                         nextMatchPos + searchTarget.length
    //     //                     ),
    //     //                     index: nextMatchPos,
    //     //                     fileIndex: (chunk ? (chunk.offset + nextMatchPos) : nextMatchPos)
    //     //                 };
        
    //     //                 if (await checkMatchFilter(matchDetails, searchTarget, file, searchOptions, chunk)) {
    //     //                     let replacementContents = await promisify(
    //     //                         typeof replacement == 'function'
    //     //                             ? replacement(matchDetails, searchTarget, file, chunk)
    //     //                             : replacement
    //     //                     );
                            
    //     //                     if (typeof searchContents == 'string' && typeof modifiedContents == 'string') {
    //     //                         assertReplacementIsContentType(replacementContents, 'string');
    //     //                         // if (typeof replacementContents != 'string')
    //     //                         //     throw new TypeError(`Expected 'string' but received '${typeof replacementContents}' from the replacement function.`);
        
    //     //                         modifiedContents = (
    //     //                             modifiedContents.slice(0, nextMatchPos)
    //     //                             + replacementContents
    //     //                             + modifiedContents.slice(nextMatchPos + searchTarget.length)
    //     //                         );
    //     //                         searchContents = (
    //     //                             searchContents.slice(0, nextMatchPos)
    //     //                             + searchOptions?.caseInsensitive
    //     //                                 ? replacementContents.toLowerCase()
    //     //                                 : replacementContents
    //     //                             + searchContents.slice(nextMatchPos + searchTarget.length)
    //     //                         );
    //     //                         nextMatchPos += (replacementContents.length - searchTarget.length);
    //     //                     }
    //     //                     else if (Buffer.isBuffer(searchContents) && Buffer.isBuffer(modifiedContents)) {
    //     //                         assertReplacementIsContentType(replacementContents, 'buffer');
    //     //                         // if ( !(replacementContents instanceof Buffer) ) {
    //     //                         //     throw new TypeError(
    //     //                         //         "Expected Buffer but received a "
    //     //                         //             + typeof replacementContents == 'object'
    //     //                         //                 ? "different type of "
    //     //                         //                 : ""
    //     //                         //             + `'${typeof replacementContents}'`
    //     //                         //     );
    //     //                         // }
        
    //     //                         modifiedContents = Buffer.concat([
    //     //                             modifiedContents.subarray(0, nextMatchPos),
    //     //                             replacementContents,
    //     //                             modifiedContents.subarray(nextMatchPos + searchTarget.length)
    //     //                         ]);
    //     //                         searchContents = Buffer.concat([
    //     //                             searchContents.subarray(0, nextMatchPos),
    //     //                             replacementContents,
    //     //                             searchContents.subarray(nextMatchPos + searchTarget.length)
    //     //                         ]);
    //     //                         nextMatchPos += (replacementContents.length - searchTarget.length);
    //     //                     }
    //     //                 }
    //     //             }
                    
    //     //         } while (nextMatchPos >= 0 && (matchCount < limit || limit < 0));
    //     //     }
    //     // }
    //     // // Regular Expression Replacements
    //     // else {
    //     //     const hexbufToString = ( buf: ContentsBuffer ): string => buf.toString('hex');
    //     //     const stringToHexbuf = ( str: string ): ContentsBuffer => Buffer.from(str, 'hex');

    //     //     let searchTarget = new RegExp(
    //     //         target.source,
    //     //         target.flags
    //     //             + (!target.global ? 'g' : '')
    //     //             + (!target.ignoreCase && (searchOptions?.caseInsensitive) ? 'i' : '')
    //     //             + (!target.hasIndices ? 'd' : '')
    //     //     );
    //     //     let searchContents: string = (
    //     //         typeof contents == 'string'
    //     //             ? contents
    //     //             : hexbufToString(contents)
    //     //     );
    //     //     let matchesToSkip: number = (
    //     //         !searchOptions?.searchFromEnd || limit <= 0
    //     //             ? 0
    //     //             : Math.max((searchContents.match(searchTarget) ?? []).length - limit, 0)
    //     //     );
    //     //     let matches = searchContents
    //     //         .matchAll(searchTarget)
    //     //         .toArray()
    //     //         .slice(0, limit >= 0 ? limit : undefined)
    //     //         .reverse();
    //     //     let indexOffset: number = 0;

    //     //     for (const match of matches) {
    //     //         const matchingSegment = match[0];
    
    //     //         matchCount++
        
    //     //         let matchDetails: MatchedRegexDetails = (() => {
    //     //             let matchDetails: MatchedRegexDetails = {
    //     //                 match: (
    //     //                     contentType == 'buffer'
    //     //                         ? stringToHexbuf(matchingSegment)
    //     //                         : matchingSegment
    //     //                 ),
    //     //                 index: match.index,
    //     //                 fileIndex: match.index,
    //     //                 groups: match.slice(1),
    //     //                 namedGroups: match.groups ?? {}
    //     //             };

    //     //             if (contentType == 'buffer') {
    //     //                 matchDetails.index /= 2;
    //     //                 matchDetails.fileIndex /= 2;
    //     //             }
    //     //             if (chunk) {
    //     //                 matchDetails.fileIndex += chunk.offset;
    //     //             }
    
    //     //             return matchDetails;
    
    //     //         })();

    //     //         // Skip invalid matches between bytes
    //     //         if (matchDetails.index != Math.trunc(matchDetails.index))
    //     //             continue;
    
    //     //         const replacementContents = (
    //     //             await checkMatchFilter(matchDetails, target, file, searchOptions, chunk)
    //     //                 ? await promisify(
    //     //                     typeof replacement == 'function'
    //     //                         ? replacement(matchDetails, target, file, chunk)
    //     //                         : replacement
    //     //                 )
    //     //                 : matchingSegment
    //     //         );

    //     //         if (typeof searchContents == 'string' && typeof modifiedContents == 'string') {
    //     //             assertReplacementIsContentType(replacementContents, 'string');
    //     //             // if (typeof replacementContents != 'string')
    //     //             //     throw new TypeError(`Expected 'string' but received '${typeof replacementContents}' from the replacement function.`);

    //     //             modifiedContents = (
    //     //                 modifiedContents.slice(0, match.index)
    //     //                 + replacementContents
    //     //                 + modifiedContents.slice(match.index + matchingSegment.length)
    //     //             );
    //     //             // searchContents = (
    //     //             //     searchContents.slice(0, match.index)
    //     //             //     + searchOptions?.caseInsensitive
    //     //             //         ? replacementContents.toLowerCase()
    //     //             //         : replacementContents
    //     //             //     + searchContents.slice(match.index + searchTarget.length)
    //     //             // );
    //     //             indexOffset += (replacementContents.length - matchingSegment.length);
    //     //         }
    //     //         else if (Buffer.isBuffer(searchContents) && Buffer.isBuffer(modifiedContents)) {
    //     //             assertReplacementIsContentType(replacementContents, 'buffer');
    //     //             // if ( !(replacementContents instanceof Buffer) ) {
    //     //             //     throw new TypeError(
    //     //             //         "Expected Buffer but received a "
    //     //             //             + typeof replacementContents == 'object'
    //     //             //                 ? "different type of "
    //     //             //                 : ""
    //     //             //             + `'${typeof replacementContents}'`
    //     //             //     );
    //     //             // }

    //     //             modifiedContents = Buffer.concat([
    //     //                 modifiedContents.subarray(0, match.index),
    //     //                 replacementContents,
    //     //                 modifiedContents.subarray(match.index + matchingSegment.length)
    //     //             ]);
    //     //             // searchContents = Buffer.concat([
    //     //             //     searchContents.subarray(0, match.index),
    //     //             //     replacementContents,
    //     //             //     searchContents.subarray(match.index + matchingSegment.length)
    //     //             // ]);
    //     //             indexOffset += (replacementContents.length - matchingSegment.length);
    //     //         }
    //     //     }
    //     // }
    // }

    return modifiedContents;

}

/**
 * Process the specified `data`, ensuring that
 * it meets the requirements specified in `options`
 * before passing it off to the designated `handler`.
 * 
 * This function is intended to be used to process and
 * validate the data used to perform a transformation
 * before attempting to perform it.
 * 
 * @template ContentsT      The {@link ContentType} used to represent the contents
 *                          of the files passing through the Gulp stream.
 * 
 * @template TargetT        The {@link MatchTarget} type inferred from `ContentsT`.
 * 
 * @param contents          The original file contents or chunk being transformed.
 * 
 * @param data              The data to be used to perform the transformation.
 * 
 * @param handler           The {@link InternalTransformationHandler handler function}
 *                          called after the designated `data` has been processed
 *                          responsible for implementing the transformation.
 * 
 *                          The handler is passed both original `contents` and transformation `data` and is
 *                          expected to return the transformed file contents or chunk.
 * 
 * @param options           The {@link TransformationOptions transformation options} that were
 *                          passed to the original transformation function.
 * 
 * @param errorDescription  The description of the `data` being processed to be used
 *                          when {@link TransformationTypeError.GeneratedMessageErrorOptions.dataDescription generating errors}.
 * 
 *                          Defaults to `"data"`.
 * 
 * @returns                 The transformed file contents or chunk returned by
 *                          the designated `handler`.
 * 
 *                          If `data` is `undefined`, the `handler` function
 *                          will be skipped entirely and `contents` will be returned unchanged.
 */
export const processTransformedData = <ContentsT extends Contents = Contents> (
    contents: ContentsT,
    data: ContentHandlerResult<ContentsT>,
    handler: InternalTransformationHandler<ContentsT>,
    options: AllTransformationOptions | undefined,
    errorDescription: string = "data"
): ContentsT => (
    data !== undefined
        ? handler(
            contents,
            assertIsContentType(
                data,
                options?.contentType !== 'auto'
                    ? options?.contentType
                    : getContentType(contents),
                true,
                errorDescription
            )
        )
        : contents
);


/* Miscellaneous Utilities */

/**
 * Create a new {@link Transform} stream specifically for working
 * with one of the following:
 * - `string` or {@link Buffer} data
 * - {@link NodeJS.TypedArray Typed Arrays}
 * - {@link DataView} objects
 * 
 * @template ChunkT         The type of the chunks passed to the `transformer` function.
 * 
 * @param transformer       The {@link TransformStreamHandler handler function} responsible
 *                          for processing each chunk of data passing through the {@link Transform} stream.
 * 
 *                          The handler function is nearly identical to the
 *                          {@link Transform.prototype._transform `transform()`} method
 *                          specified in the {@link Transform} constructor, with the exception
 *                          of simply returning the transformed chunk or throwing 
 *                          any errors rather than passing the result or error to a
 *                          callback function.
 * 
 * @param objectMode        Indicates if the {@link Transform} stream should be initialized
 *                          in [*Object Mode*](https://nodejs.org/docs/latest/api/stream.html#object-mode).
 * 
 *                          Should always be omitted or set to `false` when working with `string` or {@link Buffer} data,
 *                          as well as {@link NodeJS.TypedArray Typed Arrays} and {@link DataView} objects.
 * 
 * @param streamOptions     {@link TransformOptions Optional stream options} to pass to the {@link Transform} constructor.
 * 
 * @returns                 The new {@link Transform} stream.
 * 
 * @internal
 */
export function newTransformStream <ChunkT extends newTransformStream.StandardModeChunkType> (
    transformer: TransformStreamHandler<ChunkT>,
    objectMode?: boolean,
    streamOptions?: newTransformStream.StreamOptions
): Transform;
/**
 * Create a new {@link Transform} stream capable of
 * operating on any type of data except for `null`.
 * 
 * @template ChunkT         The type of the chunks passed to the `transformer` function.
 * 
 * @param transformer       The {@link TransformStreamHandler handler function} responsible
 *                          for processing each chunk of data passing through the {@link Transform} stream.
 * 
 *                          The handler function is nearly identical to the
 *                          {@link Transform.prototype._transform `transform()`} method
 *                          specified in the {@link Transform} constructor, with the exception
 *                          of simply returning the transformed chunk or throwing 
 *                          any errors rather than passing the result or error to a
 *                          callback function.
 * 
 *                          If the handler function returns `null`, it will be converted to `undefined`,
 *                          causing the current chunk to be consumed but not forwarded through the stream.
 * 
 * @param objectMode        Indicates if the {@link Transform} stream should be initialized
 *                          in [*Object Mode*](https://nodejs.org/docs/latest/api/stream.html#object-mode).
 * 
 *                          Should always be set to `true` when working with arbitrary types of data.
 * 
 * @param streamOptions     {@link TransformOptions Optional stream options} to pass to the {@link Transform} constructor.
 * 
 * @returns                 The new {@link Transform} stream.
 * 
 * @internal
 */
export function newTransformStream <ChunkT extends newTransformStream.ObjectModeChunkType> (
    transformer: TransformStreamHandler<ChunkT>,
    objectMode: true,
    streamOptions?: newTransformStream.StreamOptions
): Transform;
export function newTransformStream <ChunkT> (
    transformer: TransformStreamHandler<ChunkT>,
    objectMode?: boolean,
    streamOptions?: newTransformStream.StreamOptions
): Transform {

    return new Transform(Object.assign(
        {},
        streamOptions ?? {},
        {
            objectMode,
            transform: (
                chunk: ChunkT,
                encoding: BufferEncoding | undefined,
                callback: ( error: Error | null, transformedChunk?: ChunkT ) => void
            ) => {

                promisify(transformer, chunk, encoding as any).then(
                    ( transformedChunk: ChunkT | null ) => callback(null, transformedChunk ?? undefined),
                    callback
                );

            }
        } as TransformOptions
    ));

}
export namespace newTransformStream {

    /**
     * A union type comprised of the valid types that can be used
     * with a {@link Transform} stream when operating in
     * [*Standard Mode*](https://nodejs.org/docs/latest/api/stream.html#object-mode).
     * 
     * @see {@link ObjectModeChunkType}
     * 
     * @internal
     */
    export type StandardModeChunkType = string | Buffer | NodeJS.TypedArray | DataView;
    
    /**
     * A type representing the types that can be used with a {@link Transform}
     * stream when operating in [*Object Mode*](https://nodejs.org/docs/latest/api/stream.html#object-mode).
     * 
     * Technically, this type is `any` but does **not** include `null`,
     * which has special meaning in Node streams and will always
     * be implicitly converted to `undefined` if returned from a {@link TransformStreamHandler}.
     * 
     * @internal
     */
    export type ObjectModeChunkType = any;

    /**
     * An object type containing the valid {@link TransformOptions}
     * that can be passed to the {@link newTransformStream `newTransformStream()`} function.
     * 
     * @internal
     */
    export type StreamOptions = Omit<TransformOptions, 'objectMode' | '_transform'>;

}

/**
 * An empty {@link Buffer} containing zero bytes.
 * 
 * Since `Buffer` instances are *immutable*, the same instance
 * can be used anytime an empty `Buffer` is needed.
 */
export const EMPTY_BUFFER = Buffer.alloc(0);


/* Deprecated */

/**
 * @deprecated  Use `buf.toString()` or
 *              {@link decodeBufferContents `decodeBufferContents(buf)`} instead.
 * 
 * @internal
 */
export const bufferToString = <ContentTypeT extends ContentType.OptionValue> (
    buf: Buffer,
    options: BaseOptions | undefined
): string => buf.toString();

/**
 * @deprecated  Use {@link Buffer.from `Buffer.from(str)`} or
 *              {@link encodeStringContents `encodeStringContents(str)`} instead.
 * 
 * @internal
 */
export const stringToBuffer = <
    ContentTypeT extends ContentType.OptionValue,
    BufferT extends Buffer = Buffer
> (
    str: string,
    options: BaseOptions | undefined
): BufferT => Buffer.from(str) as BufferT;