import { locales, type Locale } from "@/i18n/config";

export type ContentKind = "site" | "cases";
export type StorageMode = "local" | "github";

export type ContentFile = {
  /** e.g. "site/en" */
  key: string;
  kind: ContentKind;
  locale: Locale;
  /** repo-relative path */
  path: string;
};

export const contentFiles: ContentFile[] = (["site", "cases"] as ContentKind[]).flatMap((kind) =>
  locales.map((locale) => ({
    key: `${kind}/${locale}`,
    kind,
    locale,
    path: `src/content/${kind}/${locale}.json`,
  })),
);

export function parseFileKey(key: string | null | undefined): ContentFile | undefined {
  if (!key) return undefined;
  return contentFiles.find((file) => file.key === key.trim());
}

export function githubConfig() {
  const token = (process.env.GITHUB_TOKEN ?? "").trim();
  const repo = (process.env.GITHUB_REPO ?? "Jumoim79/jumoim-industrial-website").trim();
  const branch = (process.env.GITHUB_BRANCH ?? "main").trim();
  return { token, repo, branch };
}

/**
 * GitHub mode (commits through the GitHub API) is used as soon as a GITHUB_TOKEN is configured.
 * Without it the admin writes files on the local disk, which only works for `next dev` /
 * `next start` on the machine that runs the project (Vercel's filesystem is read-only).
 */
export function storageMode(): StorageMode {
  return githubConfig().token ? "github" : "local";
}

type ReadResult = { data: unknown; sha?: string };

function githubHeaders(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "jumoim-admin",
    "Content-Type": "application/json",
  };
}

export async function readContent(file: ContentFile): Promise<ReadResult> {
  const { token, repo, branch } = githubConfig();
  if (token) {
    const url = `https://api.github.com/repos/${repo}/contents/${file.path}?ref=${encodeURIComponent(branch)}`;
    const response = await fetch(url, { headers: githubHeaders(token), cache: "no-store" });
    if (!response.ok) {
      throw new Error(`GitHub read failed (${response.status}): ${(await response.text()).slice(0, 200)}`);
    }
    const payload = (await response.json()) as { content?: string; sha?: string; encoding?: string };
    const text = Buffer.from(payload.content ?? "", "base64").toString("utf8");
    return { data: JSON.parse(text), sha: payload.sha };
  }

  const { readFile } = await import("node:fs/promises");
  const { resolve } = await import("node:path");
  const absolute = resolve(process.cwd(), file.path);
  const text = await readFile(absolute, "utf8");
  return { data: JSON.parse(text) };
}

export type WriteResult = {
  mode: StorageMode;
  sha?: string;
  commit?: string;
  branch?: string;
  repo?: string;
};

export async function writeContent(
  file: ContentFile,
  data: unknown,
  message: string,
  previousSha?: string,
): Promise<WriteResult> {
  const text = `${JSON.stringify(data, null, 2)}\n`;
  const { token, repo, branch } = githubConfig();

  if (token) {
    const headers = githubHeaders(token);
    let sha = previousSha;
    if (!sha) {
      const current = await fetch(
        `https://api.github.com/repos/${repo}/contents/${file.path}?ref=${encodeURIComponent(branch)}`,
        { headers, cache: "no-store" },
      );
      if (current.ok) sha = ((await current.json()) as { sha?: string }).sha;
    }
    const response = await fetch(`https://api.github.com/repos/${repo}/contents/${file.path}`, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message,
        content: Buffer.from(text, "utf8").toString("base64"),
        branch,
        ...(sha ? { sha } : {}),
      }),
    });
    if (!response.ok) {
      const detail = (await response.text()).slice(0, 300);
      throw new Error(`GitHub write failed (${response.status}): ${detail}`);
    }
    const payload = (await response.json()) as { content?: { sha?: string }; commit?: { sha?: string } };
    return { mode: "github", sha: payload.content?.sha, commit: payload.commit?.sha, branch, repo };
  }

  const { writeFile, mkdir } = await import("node:fs/promises");
  const { resolve, dirname } = await import("node:path");
  const absolute = resolve(process.cwd(), file.path);
  await mkdir(dirname(absolute), { recursive: true });
  await writeFile(absolute, text, "utf8");
  return { mode: "local" };
}

/** Applies `{ "a.b.0.c": value }` dot-path assignments onto a deep copy of the document. */
export function applyPatch(document: unknown, patch: Record<string, unknown>): unknown {
  const clone = JSON.parse(JSON.stringify(document)) as unknown;
  for (const [path, value] of Object.entries(patch)) {
    const segments = path.split(".").filter(Boolean);
    if (!segments.length) throw new Error(`Invalid patch path: ${path}`);
    let cursor: Record<string, unknown> | unknown[] = clone as Record<string, unknown>;
    for (let index = 0; index < segments.length - 1; index += 1) {
      const segment = segments[index];
      const next = (cursor as Record<string, unknown>)[segment];
      if (typeof next !== "object" || next === null) {
        throw new Error(`Patch path does not exist: ${path}`);
      }
      cursor = next as Record<string, unknown>;
    }
    const last = segments[segments.length - 1];
    if (Array.isArray(cursor)) {
      const position = Number(last);
      if (!Number.isInteger(position) || position < 0 || position > cursor.length) {
        throw new Error(`Invalid array index in patch path: ${path}`);
      }
      cursor[position] = value;
    } else {
      (cursor as Record<string, unknown>)[last] = value;
    }
  }
  return clone;
}

/** Shallow list of top-level keys that differ between two content documents. */
export function changedSections(before: unknown, after: unknown): string[] {
  if (typeof before !== "object" || before === null || typeof after !== "object" || after === null) {
    return [];
  }
  const a = before as Record<string, unknown>;
  const b = after as Record<string, unknown>;
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].filter((key) => JSON.stringify(a[key]) !== JSON.stringify(b[key]));
}