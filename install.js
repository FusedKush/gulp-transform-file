import { existsSync } from "node:fs";
import { readFile, rm, writeFile } from "node:fs/promises";

const LOCAL_DOCS_PATH = "./docs/public/md";
const HOSTED_DOCS_PATH = "https://github.com/FusedKush/gulp-transform-file/docs/public.md";

// Rewrite all links in the Project README.md
// if no local /docs directory is present
if (!existsSync(LOCAL_DOCS_PATH)) {
    await writeFile(
        "./README.md",
        (await readFile("./README.md"))
            .toString()
            .replaceAll(LOCAL_DOCS_PATH, HOSTED_DOCS_PATH)
    );
}

// Remove the install script after installation has completed
rm("./install.js");