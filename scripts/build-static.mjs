/**
 * Cross-platform static export: `npm run build:static` -> ./out
 * (used for plain Nginx / object storage deployments without Node.js).
 * The previous ./out folder is removed first so no stale assets survive.
 * Next is started through Node itself, so no shell / .cmd wrapper is needed on Windows.
 */
import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

rmSync(resolve(root, "out"), { recursive: true, force: true });

const result = spawnSync(process.execPath, [nextBin, "build"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, NEXT_OUTPUT: "static" },
});
if (result.error) console.error(result.error);
process.exit(result.status ?? 1);