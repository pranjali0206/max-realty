// Writes the byte size of every public/videos/*.mp4 to src/app/media/[file]/sizes.json.
// The /media route needs each file's total size to answer Range requests, and on Cloudflare the
// ASSETS binding returns video bodies without a Content-Length. Runs before `npm run build` / `npm run dev`.
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = "public/videos";
const sizes = Object.fromEntries(
  readdirSync(dir)
    .filter((f) => f.endsWith(".mp4"))
    .sort()
    .map((f) => [f, statSync(join(dir, f)).size]),
);
writeFileSync("src/app/media/[file]/sizes.json", JSON.stringify(sizes, null, 2) + "\n");
console.log(`video sizes written for ${Object.keys(sizes).length} files`);
