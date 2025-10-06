/**
 * A simple TypeScript Declaration File primarily used
 * to provide types for the configuration options for 
 * `typedoc` Plugins.
 */

import * as coveragePlugin from "typedoc-plugin-coverage";
import * as mdPlugin from "typedoc-plugin-markdown";


declare module "typedoc-plugin-coverage" {
    declare enum CoverageOutputType {
        svg = "svg",
        json = "json",
        all = "all"
    }
    declare interface PluginOptions {
        /**
         * Define the label for the coverage badge. Defaults to 'document'.
         */
        coverageLabel: string;
        /**
         * Define the define the color of the coverage badge background. Defaults to a dynamic color depending on coverage percentage.
         */
        coverageColor: string;
        /**
         * Defines the path where the coverage badge will be written, defaults to `<output directory>/coverage.svg`.
         */
        coverageOutputPath: string;
        /**
         * Defines the type of the coverage file to be written ('svg', 'json', 'all'). Defaults to 'svg'.
         */
        coverageOutputType: CoverageOutputType;
        /**
         * Defines the width, in pixels, of the generated svg file.
         */
        coverageSvgWidth: number;
    }
}

declare module "typedoc" {
    declare interface TypeDocOptionMap
        extends coveragePlugin.PluginOptions,
                Required<mdPlugin.PluginOptions> {}
}