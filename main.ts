import { copyFile, mkdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// This entry is a program that copies the image the repository holds
// into the grader's output directory. No network, no drawing at run time.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

await mkdir(outDir, { recursive: true });
await copyFile(source, target);

// Verify the copy actually landed complete before reporting success:
// the destination must be a regular file whose size matches the source.
// A partial or missing write must fail loudly instead of passing silently.
const from = await stat(source);
const to = await stat(target);
if (!to.isFile() || to.size !== from.size) {
  throw new Error(
    `copy failed: ${target} is ${to.size} bytes, expected ${from.size}`,
  );
}
console.log(`wrote ${target} (${to.size} bytes, verified)`);
