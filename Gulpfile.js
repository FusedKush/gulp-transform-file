/// <reference path="./Gulpfile.d.ts" />
/**
 * A Gulpfile responsible for compiling the TypeScript
 * source code files to JavaScript and emitting the
 * corresponding TypeScript Declaration Files.
 * 
 * Exposes three main tasks:
 * - `main`: Compiles the TypeScript source code to JavaScript.
 * - `declarations`: Emits all of the project TypeScript Declaration Files.
 * - `typescript`: Runs `main` and `declarations` in parallel.
 * 
 * Calling `gulp` without a task will invoke the `typescript` task.
 * In other words, `gulp` is equal to `gulp typescript`, which is itself
 * equal to running both `main` and `declarations` at the same time.
 * 
 * The main purpose of the Gulpfile is to compile the JavaScript and
 * Declaration Files separately, which is necessary to be able to
 * preserve documentation comments within the Declaration Files while
 * simultaneously removing all comments from the compiled JavaScript files.
 * 
 * The tasks exported by the Gulpfile also support generating sourcemaps
 * using the `gulp-sourcemaps` plugin. To generate sourcemaps,
 * launch Gulp with the `--generate-sourcemaps` option.
 * 
 * By default, the `/dist` output directory is not modified prior
 * to building the project files. To clear the `/dist` output directory
 * and perform a fresh build, launch Gulp with the `--fresh-build` option.
 * 
 * The Gulpfile also exposes the `watch` task for watching files and
 * automatically re-compiling any modified source code files and re-emitting
 * the associated declaration files using Incremental Compilation
 * (see https://github.com/ivogabe/gulp-typescript?tab=readme-ov-file#incremental-compilation).
 * 
 * When running the `watch` task, the `typescript` task will automatically be run
 * at least once before watching any files. If Gulp is launched with the
 * `--fresh-build` option, the `/dist` output directory will only be removed
 * during the *initial* build.
 * 
 * All tasks exposed by this Gulpfile incorporate `gulp-newer`,
 * which skips re-processing all files that haven't been modified
 * since the last build. As a result, successive builds will always
 * be faster than the first build.
 * 
 * If you need re-build all output files once at any time,
 * either delete the `/dist` directory or modify the `tsconfig.json` file,
 * which will cause all files to be processed in the next build.
 * 
 * If you need to re-build all of the output files with *every* build,
 * launch Gulp with the `--full-builds` option.
 * Launching Gulp with the `--fresh-build` option will also
 * cause all files to be included in the build, though only
 * in the *initial* build when running the `watch` task.
 */

import { pipeline } from "node:stream/promises";
import gulp from "gulp";
import sourcemaps from "gulp-sourcemaps";
import ts from "typescript";
import * as typedoc from "typedoc";
import newer from "gulp-newer";
import gulpTs from "gulp-typescript";
import { inspect, styleText } from "node:util";
import { PassThrough } from "node:stream";
import { rm, open, constants, writeFile, readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import Path from "node:path";
import MarkdownIt from "markdown-it";

/** @import { FSWatcher } from "node:fs" */


/* Script Constants */

/**
 * An object defining the command line arguments
 * recognized by the Gulpfile.
 * 
 * @const
 * @satisfies {Record<string, `${'-' | '--'}${string}`>}
 * 
 * @see {@link commandLineOptions `commandLineOptions`}
 */
const COMMAND_LINE_ARGS = {
    generateSourcemaps: '--generate-sourcemaps',
    freshBuild: '--fresh-build',
    fullBuilds: '--full-builds',
    watchDocs: '--watch-docs',
    verbose: '--verbose'
};

/**
 * The path to the TypeScript Configuration File (`tsconfig.json`).
 * 
 * @const
 * @satisfies {`${string}tsconfig${string}.json`}
 */
const TS_CONFIG_FILE = './tsconfig.json';
/**
 * The glob pattern used to match the
 * project TypeScript Source Code files.
 * 
 * @const
 * @satisfies {gulp.Globs}
 * 
 * @see {@link DEST_PATH}
 */
const SRC_GLOB = "./src/**/*.ts";
/** 
 * The path to the main destination output directory.
 * 
 * @const
 * @satisfies {string}
 * 
 * @see {@link SRC_GLOB}
 * @see {@link resolvedDestPath `outputDir`}
 */
const DEST_PATH = "./dist";
const DOCS_PATH = "./docs";

/**
 * Additional TypeScript compiler options to use
 * specifically when compiling the source code files
 * to JavaScript.
 * 
 * These options will be merged with the base options
 * specified in the main project `tsconfig.json` file,
 * overriding any existing options.
 * 
 * @const
 * @satisfies {ts.CompilerOptions}
 * 
 * @see {@link DECLARATION_TSCONFIG_OPTIONS}
 */
const SOURCE_CODE_TSCONFIG_OPTIONS = {
    removeComments: true
};
/**
 * Additional TypeScript compiler options to use
 * specifically when emitting the Declaration Files.
 * 
 * These options will be merged with the base options
 * specified in the main project `tsconfig.json` file,
 * overriding any existing options.
 * 
 * @const
 * @satisfies {ts.CompilerOptions}
 * 
 * @see {@link SOURCE_CODE_TSCONFIG_OPTIONS}
 */
const DECLARATION_TSCONFIG_OPTIONS = {
    declaration: true,
    // stripInternal: true,
    emitDeclarationOnly: true
};

const HTML_TSDOC_THEME = 'typedoc-github-theme';

/**
 * @const
 * @satisfies {typedoc.Configuration.TypeDocOptions}
 */
const BASE_TSDOC_OPTIONS = {
    basePath: "src/",
    entryPointStrategy: "expand",
    alwaysCreateEntryPointModule: true,
    includeVersion: true,
    // For some reason, this is necessary instead of ['source-order']
    // to make it sort by location in the file.
    sort: [],
    kindSortOrder: [
        "Reference",
        "Project",
        "Module",
        "Enum",
        "EnumMember",
        "Class",
        "Interface",
        "TypeAlias",
        "Constructor",
        "Property",
        "Variable",
        "Function",
        "Accessor",
        "Method",
        "Parameter",
        "TypeParameter",
        "TypeLiteral",
        "CallSignature",
        "ConstructorSignature",
        "IndexSignature",
        "GetSignature",
        "SetSignature",
        "Namespace"
    ],
    defaultCategory: "Other Members",
    categoryOrder: [
        "Class Configuration",
        "Class Construction",
        "Basic Error Details",
        "Transformation Details",
        "Transformation Events",
        "Transformation Event Handlers",
        "Transformation Event Emitters",
        "Transformation Functions",
        "Transformation API",
        "Content Type",
        "Content Matching",
        "Transformations",
        "Base Options",
        "Group Options",
        "Aggregate Options",
        "Option Testing",
        "Option Management",
        "Plugin Configuration",
        "Chunk Dimensions",
        "Chunk Position",
        "Chunk Attributes",
        "Transformation Options",
        "*"
    ],
    groupOrder: [
        "Class Configuration",
        "Class Construction",
        "Transformations",
        "Transformed Content Handlers",
        "File Content Transformations",
        "Match Targets",
        "Match Target Lists",
        "Transformation Data",
        "Transformation Options",
        "Function Types",
        "Return Types",
        "File Extension Content Type Mapping",
        "Content Matching Limits",
        "*"
    ],
    // sortEntryPoints: false,
    // json: "./docs/reflections.json",
    plugin: [
        "typedoc-plugin-coverage",
        "typedoc-plugin-dt-links",
        "typedoc-plugin-mdn-links"
    ],
    externalSymbolLinkMappings: {
        "global": {
            "IArguments": "https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/arguments"
        },
        "typescript": {
            "IArguments": "https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/arguments"
        },
        "@types/node": {
            "__global.Buffer": "https://nodejs.org/docs/latest/api/buffer.html#buffer",
            "__global.BufferConstructor.from": "https://nodejs.org/docs/latest/api/buffer.html#static-method-bufferfromarray",
            "__global.NodeJS.Process.stderr": "https://nodejs.org/docs/latest/api/process.html#processstderr",
            "\"util\".inspect": "https://nodejs.org/docs/latest/api/util.html#utilinspectobject-options",
            "\"util\".InspectOptions": "https://nodejs.org/docs/latest/api/util.html#utilinspectobject-options"
        },
        "@types/gulp": {
            "GulpClient.Gulp.src": "https://gulpjs.com/docs/en/api/src"
        },
        "@types/vinyl": {
            "*": "https://gulpjs.com/docs/en/api/vinyl"
        },
        "@types/vinyl-fs": {
            "SrcOptions.buffer": "https://gulpjs.com/docs/en/api/src#options",
            "SrcOptions.encoding": "https://gulpjs.com/docs/en/api/src#options"
        }
    },
    requiredToBeDocumented: [
        "Enum",
        "Variable",
        "Function",
        "Class",
        "Interface",
        "Property",
        "Method",
        "GetSignature",
        "TypeAlias"
    ],
    navigationLinks: {
        "NPM": "https://npmjs.org/packages/gulp-transform-file",
        "GitHub": "https://github.com/FusedKush/gulp-transform-file"
    },
    skipErrorChecking: true,
    sourceLinkExternal: true,
    markdownLinkExternal: true,
    markdownItOptions: {
        "html": true,
        "linkify": true,
        "breaks": true
    },
    coverageLabel: "Documentation Coverage",
    coverageSvgWidth: 190
};
/**
 * @const
 * @satisfies {Record<'html' | 'md', typedoc.Configuration.TypeDocOptions>}
 */
const MAIN_TSDOC_OPTIONS = {
    html: Object.assign(
        {},
        BASE_TSDOC_OPTIONS,
        /** @const @satisfies {typedoc.Configuration.TypeDocOptions} */ ({
            plugin: BASE_TSDOC_OPTIONS.plugin.concat(HTML_TSDOC_THEME),
            customCss: "./docs/custom-styles.css"
        })
    ),
    md: Object.assign(
        {},
        BASE_TSDOC_OPTIONS,
        /** @const @satisfies {typedoc.Configuration.TypeDocOptions} */ ({
            plugin: BASE_TSDOC_OPTIONS.plugin.concat("typedoc-plugin-markdown"),
            useCodeBlocks: true
        })
    )
};

/**
 * @const
 * @satisfies {Record<'public' | 'private', string[]>}
 */
const TSDOC_ENTRY_POINTS = {
    public: ["src/core/index.ts", "src/index.ts"],
    private: ["src/core/index.ts", "src/common", "src/internal"]
};


/* Global Variables */

/**
 * An object containing the TypeScript project functions
 * responsible for compiling the TypeScript source code
 * files from the Gulp stream to JavaScript files and
 * emitting the corresponding TypeScript Declaration Files.
 * 
 * @remarks
 * The TypeScript projects are defined outside of the tasks they're used in to enable
 * [Incremental Compilation](https://github.com/ivogabe/gulp-typescript?tab=readme-ov-file#incremental-compilation)
 * when {@link watch watching files}.
 */
const tsProjects = {
    /**
     * The TypeScript project function responsible for
     * compiling the TypeScript source code files to JavaScript.
     */
    source: gulpTs.createProject(TS_CONFIG_FILE, SOURCE_CODE_TSCONFIG_OPTIONS),
    /**
     * The TypeScript project function responsible for
     * emitting the project Declaration Files.
     */
    declarations: gulpTs.createProject(TS_CONFIG_FILE, DECLARATION_TSCONFIG_OPTIONS)
};

/**
 * An object containing the options that can be
 * customized using {@link COMMAND_LINE_ARGS command line arguments}. 
 * 
 * @type {{
 *      [K in keyof typeof COMMAND_LINE_ARGS]: (
 *          K extends 'watchDocs'
 *              ? boolean | 'public' | 'private' | 'html' | 'md' | 'public-html' | 'public-md' | 'private-html' | 'private-md'
 *              : boolean
 *      )
 * }}
 * 
 * @see {@link COMMAND_LINE_ARGS}
 */
const commandLineOptions = (() => {

    /**
     * @type {{
     *      [K in keyof typeof COMMAND_LINE_ARGS]: (
     *          K extends 'watchDocs'
     *              ? boolean | 'public' | 'private' | 'html' | 'md' | 'public-html' | 'public-md' | 'private-html' | 'private-md'
     *              : boolean
     *      )
     * }}
     */
    let commandLineOptions = {
        generateSourcemaps: false,
        freshBuild: false,
        fullBuilds: false,
        watchDocs: false,
        verbose: false,
    };

    process.argv.forEach((arg, index) => {

        const lcArg = arg.toLowerCase();

        for (let option in COMMAND_LINE_ARGS) {
            const typedOption = /** @type {keyof typeof COMMAND_LINE_ARGS} */ (option);

            if (lcArg.startsWith(COMMAND_LINE_ARGS[typedOption])) {
                if (lcArg.includes('=') || lcArg == COMMAND_LINE_ARGS[typedOption]) {
                    commandLineOptions[typedOption] = /** @type {any} */ ((
                        option != 'watchDocs'
                            ? true
                            : (process.argv[index + 1] ?? true)
                    ));
                }
            }
        }

    });

    return commandLineOptions;

})();

/**
 * The resolved {@link DEST_PATH path} to the
 * main destination output directory.
 * 
 * @see {@link DEST_PATH}
 */
const resolvedDestPath = Path.resolve("./dist");


/* Helper Functions */

/**
 * Wrap the designated `pipeline` if `catchErrors`
 * is `true` to provide an error handling that will
 * catch any errors in the pipeline, print them to
 * the console, and continue the associated Gulp task.
 * 
 * If `catchErrors` is `false`, `pipeline` is returned immediately.
 * 
 * @param {Promise<any>} promise    The {@link promise} being wrapped.
 * 
 * @param {boolean} catchErrors     Indicates if any errors should be caught and prevent
 *                                  the Gulp task from failing with an error.
 * 
 *                                  Primarily used by the {@link watch} task to
 *                                  keep the watcher running even if the task fails.
 * 
 * @returns {Promise<any>}          The wrapped `pipeline` if `catchErrors` is `true` or
 *                                  just `pipeline` as-is if `catchErrors` is `false`.
 */
const wrapPromise = ( promise, catchErrors ) => (
    catchErrors
        ? promise.catch((error) => console.error(error))
        : promise
);

/**
 * Check if the {@link resolvedDestPath main destination output directory}
 * {@link existsSync exists} in the local filesystem or not.
 * 
 * @returns {boolean}   `true` if {@link resolvedDestPath `resolvedDestPath`} is
 *                      a valid path to a directory on the filesystem
 *                      or `false` if it is not.
 * 
 * @see                 {@link clearOutputFiles `clearOutputFiles()`}
 */
const outputDirExists = () => existsSync(resolvedDestPath);
/**
 * Clear out and remove the {@link resolvedDestPath main destination output directory}
 * if it currently exists.
 * 
 * @returns     A {@link Promise} that is fulfilled once {@link resolvedDestPath `resolvedDestPath`}
 *              and all of its contents have been removed from the filesystem.
 * 
 * @throws      Rejects with an {@link Error} in the event that
 *              {@link resolvedDestPath `resolvedDestPath`} is an invalid path.
 * 
 * @see         {@link outputDirExists `outputDirExists()`}
 */
const clearOutputFiles = async () => {

    // Try to make sure we don't delete the wrong thing
    if (!resolvedDestPath.endsWith(Path.join("gulp-transform-file", "dist")))
        throw new Error("Invalid Output File Path: " + resolvedDestPath);

    if (outputDirExists())
        await rm(resolvedDestPath, { recursive: true });

};

/**
 * Perform startup tasks for the Gulpfile.
 * 
 * This function is intended to be called by all
 * of the exported Gulp tasks, including:
 * - The *Default Task*
 * - {@link source}
 * - {@link declarations}
 * - {@link typescript}
 * - {@link watch}
 * 
 * @param {boolean} isWatchTask     Indicates if the {@link watch} task is being run or not.
 * 
 * @returns                         A {@link Promise} that is fulfilled once all of the
 *                                  Gulpfile startup tasks have been successfully completed.
 */
const getStartupTask = ( isWatchTask = false ) => async function startup () {

    if (commandLineOptions.freshBuild || !outputDirExists()) {
        console.log(styleText("cyan", "🛈 Performing a Fresh Build"));

        if (commandLineOptions.freshBuild)
            await clearOutputFiles();
    }

    if (isWatchTask || (!commandLineOptions.freshBuild && outputDirExists())) {
        if (!commandLineOptions.fullBuilds) {
            console.log(
                  styleText("cyan", "⏱ Only Building Modified Files\n")
                + styleText("gray", "(you can always remove the /dist folder or re-save the tsconfig.json file to force all files to be included in the next build)\n")
                + styleText("gray", "(to always build all files, launch with the '--full-builds' option)")
            );
        }
        else {
            if (isWatchTask)
                console.log(styleText("yellow", "⚠ Always Performing Full Builds"));
            else
                console.log(styleText("cyan", "🛈 Performing a Full Build"))

            console.log(styleText("gray", "(to only build modified files, launch without the '--full-builds' option)"));
        }
    }

    if (commandLineOptions.generateSourcemaps) {
        console.log(styleText("cyan", "✓ Generating Sourcemaps"));
    }
    else {
        console.log(
              styleText("yellow", "⚠ Not Generating Sourcemaps\n")
            + styleText("gray", "(to generate sourcemaps, launch with the '--generate-sourcemaps' option)")
        );
    }

};

/**
 * Get a Gulp task to compile all of the TypeScript
 * source code files to JavaScript.
 * 
 * See {@link source} for the actual task exposed to Gulp.
 * 
 * @param {boolean} [catchErrors]   Indicates if any errors should be caught and prevent
 *                                  the Gulp task from failing with an error.
 *      
 *                                  Primarily used by the {@link watch} task to
 *                                  keep the watcher running even if the task fails.
 * 
 * @returns                         A {@link gulp.TaskFunction Gulp Task Function}.
 * 
 * @see                             {@link source}
 * @see                             {@link getDeclarationsTask `getDeclarationsTask()`}
 * @see                             {@link getTypescriptTask `getTypescriptTask()`}
 */
const getSourceTask = ( catchErrors = false ) => /** @const @satisfies {gulp.TaskFunction} */ (async function source () {

    return wrapPromise(
        pipeline(
            gulp.src(SRC_GLOB),
            (
                !commandLineOptions.fullBuilds
                    ? newer({
                        dest: DEST_PATH,
                        ext: '.js',
                        extra: 'tsconfig.json'
                    })
                    : new PassThrough({ objectMode: true })
            ),
            ...(
                commandLineOptions.generateSourcemaps
                    ? [
                        sourcemaps.init(),
                        tsProjects.source(),
                        sourcemaps.write(".", { includeContent: true })
                    ]
                    : [tsProjects.source()]
            ),
            gulp.dest(DEST_PATH)
        ),
        catchErrors
    );

});
/**
 * Get a Gulp task to emit all of the
 * project TypeScript Declaration Files.
 * 
 * See {@link declarations} for the actual task exposed to Gulp.
 * 
 * @param {boolean} [catchErrors]   Indicates if any errors should be caught and prevent
 *                                  the Gulp task from failing with an error.
 * 
 *                                  Primarily used by the {@link watch} task to
 *                                  keep the watcher running even if the task fails.
 * 
 * @returns                         A {@link gulp.TaskFunction Gulp Task Function}.
 * 
 * @see                             {@link declarations}
 * @see                             {@link getSourceTask `getSourceTask()`}
 * @see                             {@link getTypescriptTask `getTypescriptTask()`}
 */
const getDeclarationsTask = ( catchErrors = false ) => /** @const @satisfies {gulp.TaskFunction} */ (async function declarations () {

    return wrapPromise(
        pipeline(
            gulp.src(SRC_GLOB),
            (
                !commandLineOptions.fullBuilds
                    ? newer({
                        dest: DEST_PATH,
                        ext: '.d.ts',
                        extra: 'tsconfig.json'
                    })
                    : new PassThrough({ objectMode: true })
            ),
            tsProjects.declarations(),
            gulp.dest(DEST_PATH)
        ),
        catchErrors
    );

});
/**
 * Get a Gulp task to compile the TypeScript source code files
 * to JavaScript and emit the corresponding TypeScript Declaration Files.
 * 
 * See {@link typescript} for the actual task exposed to Gulp.
 * 
 * @param {boolean} [catchErrors]   Indicates if any errors should be caught and prevent
 *                                  the Gulp task from failing with an error.
 * 
 *                                  Primarily used by the {@link watch} task to
 *                                  keep the watcher running even if the task fails.
 * 
 * @returns                         A {@link gulp.TaskFunction Gulp Task Function}.
 * 
 * @see                             {@link typescript}
 * @see                             {@link getSourceTask `getSourceTask()`}
 * @see                             {@link getDeclarationsTask `getDeclarationsTask()`}
 */
const getTypescriptTask = ( catchErrors = false ) => /** @const @satisfies {gulp.TaskFunction} */ (gulp.parallel(
    getSourceTask(catchErrors),
    getDeclarationsTask(catchErrors)
));

/**
 * @param {boolean} [catchErrors]
 * @param {`${'public' | 'private'}-${'html' | 'md'}`[]} [docsToBuild]
 */
const getDocsTask = ( catchErrors = false, docsToBuild ) => {

    const fn = /** @const @satisfies {gulp.TaskFunction} */ (async function docs () {

        /**
         * @type {Promise<any>[]}
         */
        let promises = [];
        
        (/** @type {const} */ (['public', 'private'])).forEach((type) => {
            
            if (docsToBuild?.length && !docsToBuild.some((doc) => doc.startsWith(type)))
                return;

            (/** @type {const} */ (['html', 'md'])).forEach((format) => {

                if (docsToBuild?.length && !docsToBuild.some((doc) => doc.endsWith(format)))
                    return;

                /**
                 * @type {Record<string, string>}
                 */
                let resolvedLinks = {}; 

                promises.push((async () => {

                    const outPath = Path.join(DOCS_PATH, type, format);
                    const app = await typedoc.Application.bootstrapWithPlugins(Object.assign(
                        {},
                        MAIN_TSDOC_OPTIONS[format],
                        /** @const @satisfies {typedoc.Configuration.TypeDocOptions} */ ({
                            entryPoints: TSDOC_ENTRY_POINTS[type],
                            out: outPath,
                            excludePrivate: type == 'public',
                            excludeReferences: true,
                            excludeInternal: type == 'public',
                            visibilityFilters: (
                                type == 'public'
                                    ? {
                                        "protected": false,
                                        "private": false,
                                        "inherited": true,
                                        "external": false
                                    }
                                    : {
                                        "protected": true,
                                        "private": true,
                                        "inherited": true,
                                        "external": true
                                    }
                            ),
                            logLevel: (commandLineOptions.verbose ? 'Verbose' : 'Info')
                        })
                    ));

                    // app.converter.on('resolveReflection', (context, reflection) => {

                    //     if (reflection.name == 'wrapContents' && reflection.isSignature()) {
                    //         console.log(reflection.parameters?.[0].comment);
                    //     }

                    // });

                    /**
                     * @param {import("typedoc").CommentDisplayPart} currentPart
                     * @param {number} index
                     * @param {import("typedoc").CommentDisplayPart[]} parts
                    */
                    const parseComment = (currentPart, index, parts) => {

                        if (currentPart.kind != 'code') {

                            // summary.text = summary.text.replaceAll(/(?<![-+*]+( ).+?\r?\n(?:(?: \1.+?)?\r?\n)*)(^ {2,})/gm, "");

                            const startNewline = currentPart.text.match(/(?<punctuation>\p{P}*)(?<whitespace> *)(?<!\r?\n)(?<newline>\r?\n)(?!\r?\n)(?!.*?(?:[-+]|[\d\w]+[.:])(?: |$))(?<whitespaceAfter> *)/dmu);

                            if (startNewline && index > 0) {
                                const matchIndex = /** @type {number} */ (startNewline.index);
                                const matchGroups = /** @type {NonNullable<RegExpMatchArray['groups']>} */ (startNewline.groups);
                                const prevPart = parts[index - 1];

                                if (prevPart.kind != 'code' || !prevPart.text.startsWith('```')) {
                                    currentPart.text = (
                                        currentPart.text.substring(0, matchIndex)
                                        + `${matchGroups.punctuation ?? ''} `
                                        + currentPart.text.substring(matchIndex + startNewline[0].length)
                                    );
                                }
                            }

                            const endNewline = currentPart.text.match(/(?<whitespaceBefore> *)(?<!(?:\r?\n)+?)(?<newline>\r?\n)(?!(?:\r?\n)+?)(?!.*?(?:[-+]|[\d\w]+[.:])(?: |$))(?<whitespaceAfter> *)(?<punctuation>\p{P}*)/dmu);

                            if (endNewline && index < (parts.length - 1)) {
                                const matchIndex = /** @type {number} */ (endNewline.index);
                                const matchGroups = /** @type {NonNullable<RegExpMatchArray['groups']>} */ (endNewline.groups);
                                const nextPart = parts[index + 1];

                                if (nextPart.kind != 'code' || !nextPart.text.startsWith('```')) {
                                    currentPart.text = (
                                        currentPart.text.substring(0, matchIndex)
                                        + ` ${matchGroups.punctuation ?? ''}`
                                        + currentPart.text.substring(matchIndex + endNewline[0].length)
                                    );
                                }
                            }

                            currentPart.text = currentPart.text.replaceAll(
                                /(?<!^ *#+.+?)(?:(?:(?<=^-?( *).+?)(\r?\n(\1| \1)))|(?:(?<=^ -?.+?)(\r?\n)))(?=[^\s+-]|(?:[\d\w]+(?: |$)))/gm,
                                " "
                            );
                        }

                    };

                    // app.converter.on('resolveReflection', (context, reflection) => {

                    //     if (reflection.comment) {
                    //         reflection.comment.summary.forEach(parseComment);
                            
                    //         reflection.comment.blockTags.forEach(
                    //             (tag) => tag.content.forEach(parseComment)
                    //         );
                    //     }
                    //     if (reflection.isDeclaration() && reflection.type && reflection.type.type == 'union') {
                    //         reflection.type.elementSummaries?.forEach(
                    //             (summary) => summary.forEach(parseComment)
                    //         );
                    //     }

                    // });

                    app.converter.on('resolveEnd', (context) => {

                        if (context.project.readme) {
                            context.project.readme.forEach(async (comment) => {

                                if (comment.kind == 'relative-link' && comment.text.startsWith('./docs/public/md')) {
                                    let components = (
                                        /**
                                         * @type {{
                                         *    module?: string,
                                         *    namespaces?: string,
                                         *    type?: string,
                                         *    filename: string,
                                         *    extension?: string,
                                         *    hash?: string
                                         * }}
                                         */
                                        (comment.text.match(/(?<=\.\/docs\/public\/md\/)(?:(?<module>core|common|internal)\/)?(?:(?<namespaces>.+?)\/)??(?:(?<type>[^\/]+)\/)?(?<filename>[^\/]+?)(?<extension>\.[^\/.#]*)(?:#(?<hash>.+))?$/)?.groups)
                                    );
                                    
                                    if (components) {
                                        const filename = `${components.filename}${components.extension}`;
                                        let increment = 0;
                                        let incrementedFileName = filename;
                                        /** @type {string} */
                                        let resolvedLink;

                                        if (type == 'private') {
                                            if (components.module == 'core' && components.namespaces) {
                                                components.module = (() => {

                                                    if (components.namespaces.startsWith('namespaces/Configuration')) {
                                                        const COMMON_MEMBERS = [
                                                            'PluginConfiguration',
                                                            'TransformationOptionManager',
                                                            'validateOptions'
                                                        ];
                                                        
                                                        return COMMON_MEMBERS.includes(components.filename)
                                                            ? "common_common-dependent"
                                                            : "common_config";
                                                    }
                                                    else if (components.namespaces.startsWith('namespaces/Errors')) {
                                                        return "common_public-dependent";
                                                    }
                                                    else {
                                                        return "common_public-standalone";
                                                    }

                                                })();
                                                components.namespaces = components.namespaces.replace(/namespaces\/[^\/]+\/?/, "");
                                            }
                                        }

                                        if (format == 'md') {
                                            resolvedLink = (
                                                "./"
                                                + comment.text.match(/(?<=\.\/docs\/public\/md\/)(.+?)(#.+)?$/)?.[1]
                                            );
                                        }
                                        else {
                                            resolvedLink = (
                                                "./"
                                                + (
                                                    (components.type && components.type != 'index')
                                                        ? (
                                                            components.type == 'type-aliases'
                                                                ? 'types'
                                                                : components.type
                                                        ) + "/"
                                                        : (
                                                            filename == 'README.md'
                                                                ? 'modules/'
                                                                : ''
                                                        )
                                                )
                                                + (
                                                    components.module
                                                        ? `${components.module}${filename != 'README.md' ? '.' : ''}`
                                                        : ""
                                                )
                                                + (
                                                    components.namespaces
                                                        ? `${components.namespaces.split(/\/?namespaces\//).slice(1).join('.')}.`
                                                        : ""
                                                )
                                                + (
                                                    filename != 'README.md'
                                                        ? components.extension == '.md'
                                                            ? `${components.filename}.html`
                                                            : filename
                                                        : `${components.type == 'index' ? 'index' : ''}.html`
                                                )
                                            );
                                        }

                                        while (incrementedFileName in resolvedLinks && resolvedLinks[incrementedFileName] != resolvedLink)
                                            incrementedFileName = `${components.filename}-${++increment}${components.extension}`;

                                        resolvedLinks[incrementedFileName] = resolvedLink;
                                    }
                                }

                            });
                        }

                    });

                    app.renderer.on('endPage', (file) => {

                        if (file.contents) {
                            const isIndexPage = (
                                (format == 'html' && file.filename.endsWith(Path.join('html', 'index.html')))
                                || (format == 'md' && file.filename.endsWith(Path.join('md', 'README.md')))
                            );

                            if (isIndexPage) {
                                /**
                                 * @param {string[]} links
                                 */
                                const getPattern = ( links ) => {

                                    const linkPatterns = links.map(
                                        (link) => link.replace(
                                            /(.+?)(\.[^\.]+)?$/,
                                            "(?<filename>$1)(?:-(?<increment>\\d+))?(?<extension>$2)"
                                        )
                                    );

                                    return new RegExp(
                                        format == 'html'
                                            ? `(?<=(?:href|src)=")media\\/(?<link>(?<file>(?:${linkPatterns.join(')|(?:')}))(?:#(?<hash>.+?))?)(?=")`
                                            : `(?<=\\[.+?\\]\\()_media\\/(?<link>(?<file>(?:${linkPatterns.join(')|(?:')}))(?:#(?<hash>.+?))?)(?=\\))`,
                                        'gi'
                                    );

                                };
                                
                                file.contents = file.contents
                                    .replace("./docs/public/md/modules.md", `./modules.${format}`)
                                    .replaceAll(
                                        getPattern(Object.keys(resolvedLinks)),
                                        function () {

                                            const groups = arguments[arguments.length - 1];
                                            
                                            return (
                                                resolvedLinks[groups.file]
                                                + (groups.hash ? `#${groups.hash}` : '')
                                            );

                                        }
                                    );
                            }

                            if (format == 'html') {
                                file.contents = file.contents.replaceAll("<br>", "");
                                // file.contents = file.contents
                                //     .replaceAll(
                                //         /<pre>\s*<code>\s+((?:.|\r?\n)+?)\s*<\/code>\s*<\/pre>/g,
                                //         (match, p1) => `<p>${p1.replace(/&([lg])t;/)}</p>`
                                //     )
                                //     .replaceAll(/(^ {2,})/gm, "");
                            }
                            else {
                                file.contents = file.contents
                                    // .replaceAll(/(?<!^( *)(?:[-+*]|(?:[\w\d]+[.:])) .+?(?:(?:\1  .+?)?\r?\n)+)(^ {2,})/gm, "")
                                    .replaceAll(
                                        /(?<=\[.*?)(?<symbols>(?:\\[`*_]){1,2})(?<text>.+?)\1(?=.*?\]\(.*?\))/g,
                                        (match, symbols, text) => {
                            
                                            const unescapedSymbols = symbols.replaceAll(/\\{1}/g, '');
                                            return `${unescapedSymbols}${text}${unescapedSymbols}`;
                            
                                        }
                                    );
                            }
                        }

                    });

                    const project = await app.convert();
                    
                    if (!project)
                        throw null;

                    await app.generateOutputs(project);

                    // Patch `typedoc-github-style.css` to fix one of the styles
                    if (format == 'html') {
                        const STYLE_TO_PATCH = (
                              ".tsd-accordion-details a,\n"
                            + ".tsd-accordion a,\n"
                            + ".tsd-page-toolbar a.title {\n"
                            + "\tcolor: var(--color-text);\n"
                            + "\ttext-decoration: none;\n"
                            + "}"
                        );
                        const PATCHED_STYLE = (
                            //   ".tsd-accordion-details a,\n"
                            // + ".tsd-accordion a\n,"
                            + ".tsd-page-toolbar a.title {\n"
                            + "\tcolor: var(--color-text);\n"
                            + "\ttext-decoration: none;\n"
                            + "}"
                        );
                        
                        const stylesheet = Path.join(outPath, 'assets', 'typedoc-github-style.css');

                        await writeFile(
                            stylesheet,
                            (await readFile(stylesheet))
                                .toString()
                                .replace(STYLE_TO_PATCH, PATCHED_STYLE)
                        );
                    }
                    // await app.generateDocs(project, `${DOCS_PATH}/${type}/${format}`);

                })());

            });

        });

        return wrapPromise(Promise.all(promises), catchErrors);

    });

    if (docsToBuild?.length === 1) {
        Object.defineProperty(fn, 'name', { value: `docs-${docsToBuild[0]}` });
    }
    else if (docsToBuild?.length === 2) {
        const firstPieces = docsToBuild[0].split('-');
        const secondPieces = docsToBuild[1].split('-');

        if (firstPieces[0] == secondPieces[0])
            Object.defineProperty(fn, 'name', { value: `docs-${firstPieces[0]}` });
        else if (firstPieces[1] == secondPieces[1])
            Object.defineProperty(fn, 'name', { value: `docs-${firstPieces[1]}` });
    }

    return fn;

};


/* Main Gulp Tasks */

/**
 * A Gulp task to compile all of the TypeScript
 * source code files to JavaScript.
 * 
 * See {@link declarations} for the Gulp task responsible
 * for emitting the Declaration Files and {@link typescript}
 * for the Gulp task that runs this task and `declarations` in parallel.
 * 
 * @returns     A promise that resolves when the task has finished
 *              or rejects if it has failed.
 * 
 * @see         {@link declarations}
 * @see         {@link typescript}
 * @see         {@link getSourceTask `getSourceTask()`}
 */
export const source = gulp.series(getStartupTask(), getSourceTask());
/**
 * A Gulp task to emit all of the
 * project TypeScript Declaration Files.
 * 
 * See {@link source} for the Gulp task responsible
 * for compiling the source code files to JavaScript and {@link typescript}
 * for the Gulp task that runs this task and `source` in parallel.
 * 
 * @returns     A promise that resolves when the task has finished
 *              or rejects if it has failed.
 * 
 * @see         {@link source}
 * @see         {@link typescript}
 * @see         {@link getDeclarationsTask `getDeclarationsTask()`}
 */
export const declarations = gulp.series(getStartupTask(), getDeclarationsTask());
/**
 * A Gulp task to compile the TypeScript source code files
 * to JavaScript and emit the corresponding TypeScript Declaration Files.
 * 
 * See {@link source} for the Gulp task solely responsible
 * for compiling the source code files to JavaScript and {@link declarations}
 * for the Gulp task that emits the Declaration Files.
 * 
 * @returns     A promise that resolves when the task has finished
 *              or rejects if it has failed.
 * 
 * @see         {@link source}
 * @see         {@link declarations}
 * @see         {@link getTypescriptTask `getTypescriptTask()`}
 * @see         {@link watch}
 */
export const typescript = gulp.series(getStartupTask(), getTypescriptTask());
/**
 * The default Gulp task, which compiles the TypeScript source code files
 * to JavaScript and emits the corresponding TypeScript Declaration Files.
 * 
 * This task is identical to the {@link typescript} task.
 * 
 * @returns     A promise that resolves when the task has finished
 *              or rejects if it has failed.
 * 
 * @see         {@link source}
 * @see         {@link declarations}
 * @see         {@link typescript}
 * @see         {@link watch}
 */
export default typescript;

export const docs = gulp.series(
    getStartupTask(),
    gulp.parallel(
        getDocsTask(false, ['public-html']),
        getDocsTask(false, ['public-md']),
        getDocsTask(false, ['private-html']),
        getDocsTask(false, ['private-md'])
    )
);
const publicDocs = gulp.series(
    getStartupTask(),
    gulp.parallel(
        getDocsTask(false, ['public-html']),
        getDocsTask(false, ['public-md']),
    )
);
const privateDocs = gulp.series(
    getStartupTask(),
    gulp.parallel(
        getDocsTask(false, ['private-html']),
        getDocsTask(false, ['private-md']),
    )
);
const htmlDocs = gulp.series(
    getStartupTask(),
    gulp.parallel(
        getDocsTask(false, ['public-html']),
        getDocsTask(false, ['private-html']),
    )
);
const mdDocs = gulp.series(
    getStartupTask(),
    gulp.parallel(
        getDocsTask(false, ['public-md']),
        getDocsTask(false, ['private-md']),
    )
);
const publicHtmlDocs = gulp.series(getStartupTask(), getDocsTask(false, ['public-html']));
const publicMdDocs = gulp.series(getStartupTask(), getDocsTask(false, ['public-md']));
const privateHtmlDocs = gulp.series(getStartupTask(), getDocsTask(false, ['private-html']));
const privateMdDocs = gulp.series(getStartupTask(), getDocsTask(false, ['private-md']));
export {
    publicDocs as "docs-public",
    privateDocs as "docs-private",
    htmlDocs as "docs-html",
    mdDocs as "docs-md",
    publicHtmlDocs as "docs-public-html",
    publicMdDocs as "docs-public-md",
    privateHtmlDocs as "docs-private-html",
    privateMdDocs as "docs-private-md"
};


/* Gulp Watcher Tasks */

/**
 * A private Gulp task to watch the TypeScript source code files
 * and automatically compile them to Javascript and emit the corresponding
 * TypeScript Declaration Files anytime they are changed.
 * 
 * In other words, this is a Gulp Watcher task that automatically
 * runs the {@link getTypescriptTask} task anytime any of the project
 * TypeScript source code files are modified.
 * 
 * This task is identical to {@link watch} with the exception of
 * not running the {@link getTypescriptTask} task before running
 * {@link watchMainFiles} and {@link watchInternalFiles}
 * (as well as being a *private* task instead of a public one).
 * 
 * @param {gulp.TaskFunctionCallback} cb
 *    The Gulp callback function to be invoked once
 *    the watch task has been stopped using `CTRL + C`.
 * 
 * @returns
 *    The {@link FSWatcher file watcher} responsible for watching
 *    the source code files and automatically rebuilding the modified files.
 * 
 * @see {@link typescript}
 * @see {@link watch}
 */
const watchFiles = (cb) => {

    const watcher = gulp.watch(
        SRC_GLOB,
        (
            commandLineOptions.watchDocs
                ? gulp.series(
                    getTypescriptTask(false),
                    getDocsTask(
                        true,
                        (() => {

                            switch (commandLineOptions.watchDocs) {

                                case true:
                                    return undefined;

                                case 'public':
                                case 'private':
                                    return [`${commandLineOptions.watchDocs}-html`, `${commandLineOptions.watchDocs}-md`];

                                case 'html':
                                case 'md':
                                    return [`public-${commandLineOptions.watchDocs}`, `private-${commandLineOptions.watchDocs}`];

                                default:
                                    return [commandLineOptions.watchDocs];

                            }

                        })()
                    )
                )
                : getTypescriptTask(true)
        )
    );

    process.once('SIGINT', () => {

        watcher.close();
        cb();

    });
    
    return watcher;

};

/**
 * A Gulp task to watch the TypeScript source code files
 * and automatically compile them to Javascript and emit the
 * corresponding TypeScript Declaration Files anytime they are changed.
 * 
 * In other words, this is a Gulp Watcher task that automatically
 * runs the {@link getTypescriptTask} task anytime any of the project
 * TypeScript source code files are modified.
 * 
 * Before watching any files, the {@link getTypescriptTask} task will
 * first be run and all project TypeScript source code files
 * will be compiled into JavaScript and all of the corresponding
 * TypeScript Declaration Files will be emitted.
 * 
 * @param {gulp.TaskFunctionCallback} cb
 *    The Gulp callback function to be invoked once
 *    the watch task has been stopped using `CTRL + C`.
 * 
 * @returns
 *    A {@link gulp.TaskFunction Gulp Task Function}.
 * 
 * @see {@link typescript}
 */
export const watch = async (cb) => {

    await getStartupTask(true);

    if (commandLineOptions.watchDocs) {
        gulp.series(
            getTypescriptTask(true),
            getDocsTask(
                true,
                (() => {

                    switch (commandLineOptions.watchDocs) {

                        case true:
                            return undefined;

                        case 'public':
                        case 'private':
                            return [`${commandLineOptions.watchDocs}-html`, `${commandLineOptions.watchDocs}-md`];

                        case 'html':
                        case 'md':
                            return [`public-${commandLineOptions.watchDocs}`, `private-${commandLineOptions.watchDocs}`];

                        default:
                            return [commandLineOptions.watchDocs];

                    }

                })()
            ),
            watchFiles
        )(cb)

    }
    else
        gulp.series(getTypescriptTask(true), watchFiles)(cb);

};