"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type FileEntry = { key: string; kind: "site" | "cases"; locale: string; path: string };
type Meta = {
  mode: "local" | "github";
  branch?: string;
  repo?: string;
  apiTokenConfigured: boolean;
  files: FileEntry[];
};

const LOCALE_LABELS: Record<string, string> = {
  en: "English",
  zh: "简体中文",
  de: "Deutsch",
  fr: "Français",
  ja: "日本語",
  ko: "한국어",
  es: "Español",
  it: "Italiano",
  nl: "Nederlands",
  pt: "Português",
  sv: "Svenska",
};

export function AdminClient() {
  const [status, setStatus] = useState<"loading" | "login" | "ready">("loading");
  const [password, setPassword] = useState("");
  const [meta, setMeta] = useState<Meta | null>(null);
  const [activeKey, setActiveKey] = useState<string>("site/en");
  const [text, setText] = useState("");
  const [original, setOriginal] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [commitMessage, setCommitMessage] = useState("");

  const dirty = text !== original;

  const loadFiles = useCallback(async () => {
    const response = await fetch("/api/admin/files", { cache: "no-store" });
    if (response.status === 401) {
      setStatus("login");
      return false;
    }
    const data = (await response.json()) as Meta;
    setMeta(data);
    setStatus("ready");
    return true;
  }, []);

  const loadFile = useCallback(async (key: string) => {
    setError("");
    setNote("");
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/content?file=${encodeURIComponent(key)}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error ?? "读取失败");
        return;
      }
      const pretty = JSON.stringify(data.content, null, 2);
      setText(pretty);
      setOriginal(pretty);
      setActiveKey(key);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    void (async () => {
      const ok = await loadFiles();
      if (ok) void loadFile("site/en");
    })();
  }, [loadFiles, loadFile]);

  const login = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      setError(data.error ?? "登录失败");
      return;
    }
    setPassword("");
    const ok = await loadFiles();
    if (ok) void loadFile("site/en");
  };

  const logout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setStatus("login");
    setMeta(null);
  };

  const validate = () => {
    setError("");
    try {
      JSON.parse(text);
      setNote("JSON 合法 ✓");
    } catch (err) {
      setError(`JSON 无效：${(err as Error).message}`);
    }
  };

  const formatJson = () => {
    try {
      setText(JSON.stringify(JSON.parse(text), null, 2));
      setNote("已格式化");
      setError("");
    } catch (err) {
      setError(`JSON 无效：${(err as Error).message}`);
    }
  };

  const save = async () => {
    setError("");
    setNote("");
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      setError(`JSON 无效：${(err as Error).message}`);
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          file: activeKey,
          content: parsed,
          message: commitMessage.trim() || undefined,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error ?? "保存失败");
        return;
      }
      setOriginal(text);
      setCommitMessage("");
      const parts = [`已保存 ${data.file}`];
      if (data.changed?.length) parts.push(`变更分区：${data.changed.join(", ")}`);
      if (data.mode === "github") parts.push(`GitHub ${data.repo}@${data.branch} 提交 ${data.commit ? data.commit.slice(0, 7) : ""}（Vercel 会自动重新部署）`);
      if (data.mode === "local") parts.push("本地文件已写入（需要重新构建/重启预览后生效）");
      setNote(parts.join(" · "));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const grouped = useMemo(() => {
    const files = meta?.files ?? [];
    return {
      site: files.filter((file) => file.kind === "site"),
      cases: files.filter((file) => file.kind === "cases"),
    };
  }, [meta]);

  if (status === "loading") {
    return <main className="grid min-h-screen place-items-center text-sm text-steel">正在加载后台…</main>;
  }

  if (status === "login") {
    return (
      <main className="grid min-h-screen place-items-center px-6">
        <form onSubmit={login} className="w-full max-w-sm border border-line bg-white p-7">
          <p className="mono text-steel-300">JUMOIM ADMIN</p>
          <h1 className="mt-2 text-2xl font-semibold">内容后台登录</h1>
          <p className="mt-2 text-sm text-steel">
            请输入管理员密码（环境变量 <code>ADMIN_PASSWORD</code>）。
          </p>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="管理员密码"
            autoFocus
            className="mt-5 w-full border border-line bg-white px-3.5 py-3 text-sm outline-none focus:border-ink"
          />
          {error ? <p className="mt-3 text-xs text-accent-700">{error}</p> : null}
          <button type="submit" className="btn btn-primary mt-5 w-full">
            登录
          </button>
        </form>
      </main>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div>
            <p className="mono text-steel-300">JUMOIM ADMIN</p>
            <h1 className="text-lg font-semibold">网站内容后台</h1>
          </div>
          <div className="flex items-center gap-3 text-xs text-steel">
            <span className="border border-line px-2 py-1">
              存储：{meta?.mode === "github" ? `GitHub · ${meta.repo}@${meta.branch}` : "本地文件"}
            </span>
            <span className={`border px-2 py-1 ${meta?.apiTokenConfigured ? "border-patina text-patina" : "border-line text-steel-300"}`}>
              AI API：{meta?.apiTokenConfigured ? "已启用" : "未配置 ADMIN_API_TOKEN"}
            </span>
            <button type="button" onClick={logout} className="btn btn-outline-dark px-3 py-1.5 text-xs">
              退出
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-6 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-6">
          {(["site", "cases"] as const).map((kind) => (
            <div key={kind}>
              <p className="mono text-steel-300">{kind === "site" ? "全站文案 site" : "案例文案 cases"}</p>
              <ul className="mt-2 border-t border-line">
                {grouped[kind].map((file) => (
                  <li key={file.key} className="border-b border-line">
                    <button
                      type="button"
                      onClick={() => void loadFile(file.key)}
                      className={`flex w-full items-center justify-between px-1 py-2 text-left text-sm transition-colors hover:bg-mist ${
                        file.key === activeKey ? "font-semibold text-ink" : "text-steel"
                      }`}
                    >
                      <span>{LOCALE_LABELS[file.locale] ?? file.locale}</span>
                      <span className="mono text-steel-300">{file.locale}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="border border-line bg-white p-4 text-xs leading-relaxed text-steel">
            <p className="font-semibold text-ink">给 AI 软件用的 HTTP API</p>
            <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-all font-mono text-[10px] leading-relaxed">{`GET  /api/admin/content?file=site/en
POST /api/admin/content
Authorization: Bearer <ADMIN_API_TOKEN>
{ "file": "site/en",
  "patch": { "home.hero.title": "新标题" } }`}</pre>
            <p className="mt-2">详见 docs/ADMIN_AND_AI_API.md</p>
          </div>
        </aside>

        <main className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="mono text-steel-300">编辑文件</p>
              <h2 className="font-mono text-sm font-semibold">
                {meta?.files.find((file) => file.key === activeKey)?.path ?? activeKey}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={validate} className="btn btn-outline-dark px-3 py-2 text-xs">
                校验 JSON
              </button>
              <button type="button" onClick={formatJson} className="btn btn-outline-dark px-3 py-2 text-xs">
                格式化
              </button>
              <button
                type="button"
                onClick={() => void loadFile(activeKey)}
                disabled={busy}
                className="btn btn-outline-dark px-3 py-2 text-xs"
              >
                重新加载
              </button>
              <button
                type="button"
                onClick={() => void save()}
                disabled={busy || !dirty}
                className="btn btn-primary px-4 py-2 text-xs disabled:opacity-40"
              >
                {busy ? "保存中…" : dirty ? "保存修改" : "无修改"}
              </button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <input
              value={commitMessage}
              onChange={(event) => setCommitMessage(event.target.value)}
              placeholder="提交说明（可选，例如：更新首页英文主标题）"
              className="min-w-[240px] flex-1 border border-line bg-white px-3 py-2 text-xs outline-none focus:border-ink"
            />
            {dirty ? <span className="text-xs font-semibold text-accent">● 有未保存修改</span> : null}
          </div>

          {error ? <p className="mt-3 border-l-2 border-accent bg-white p-3 text-xs text-accent-700">{error}</p> : null}
          {note ? <p className="mt-3 border-l-2 border-patina bg-white p-3 text-xs text-steel">{note}</p> : null}

          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            spellCheck={false}
            className="mt-4 h-[62vh] w-full resize-y border border-line bg-white p-4 font-mono text-xs leading-relaxed text-ink outline-none focus:border-ink"
          />
          <p className="mt-2 text-xs text-steel-300">
            提示：这是站点的多语言文案 JSON（英文 en 为源语言；其它语言缺键会自动回退英文）。保存后：GitHub 模式会自动提交并触发 Vercel 重新部署；本地模式直接写文件，需要重新 build / 重启预览。
          </p>
        </main>
      </div>
    </div>
  );
}