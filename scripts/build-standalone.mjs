/**
 * Self-hosted Node build: `npm run build:node` -> .next/standalone
 * Independent of the default `npm run build`, which stays Vercel-compatible.
 * Next is started through Node itself, so no shell / .cmd wrapper is needed on Windows.
 */
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

const result = spawnSync(process.execPath, [nextBin, "build"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, NEXT_OUTPUT: "standalone" },
});
if (result.error) console.error(result.error);
process.exit(result.status ?? 1);