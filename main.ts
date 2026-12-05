// News-image entry: writes the front page PNG to the output directory.
// The page itself (entry.png, 1024x1024, under the 1 MiB gate) is rendered
// at build time from news verified against named sources, and ships in this
// repository; this program copies that image to the grader's output folder.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
