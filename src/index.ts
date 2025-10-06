/**
 * `gulp-transform-file`
 * 
 * ![NPM Version](https://img.shields.io/npm/v/gulp-transform-file)
 * ![Documentation Coverage](../docs/public/md/coverage.svg)
 * 
 * A [Gulp Plugin](https://gulpjs.com/plugins) used to inject, modify, and transform the contents of files.
 * 
 * ## Usage
 * You can either import everything from the main package:
 * ```ts
 * import transform, { prepend, replaceAll, applyTransformations } from "gulp-transform-file";
 * ```
 * 
 * or, you can import transformations from the individual submodules:
 * ```ts
 * import core, { prepend } from "gulp-transform-file/core";
 * import aliases, { replaceAll } from "gulp-transform-file/aliases";
 * import bulk, { applyTransformations } from "gulp-transform-file/bulk";
 * ```
 * 
 * You can then apply transformations to files by piping the
 * Gulp stream to the desired transformations within your build task:
 * ```ts
 * import { prepend, replaceAll } from "gulp-transform-file";
 * import { pipeline } from "node:stream/promises";
 * import gulp from "gulp";
 * 
 * // Using the recommended pattern
 * export const default () => pipeline(
 *    gulp.src("src/*.txt"),
 *    prepend("---> "),
 *    replaceAll(/ba([rz])/, "bla$1"),
 *    gulp.dest("dist")
 * );
 * 
 * // Using the classic Gulp pattern
 * export const default (cb) => gulp.src("src/*.txt")
 *    .pipe(prepend("---> "))
 *    .on("error", cb)
 *    .pipe(replaceAll(/ba([rz])/, "bla$1"))
 *    .on("error", cb)
 *    .pipe(gulp.dest("dist"))
 *    .on("finished", cb)
 * ```
 * 
 * @see {@link [GitHub Repository](https://github.com/FusedKush/gulp-transform-file)}
 * @see {@link [NPM Package](https://npmjs.org/package/gulp-transform-file)}
 * 
 * @packageDocumentation
 */
declare module "./index.js";

export type * from "./core/index.js";
export * from "./core/index.js";
export * as default from "./index.js";