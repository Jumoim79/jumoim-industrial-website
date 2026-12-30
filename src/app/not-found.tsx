/* eslint-disable @next/next/no-html-link-for-pages -- this 404 document is rendered
   outside the [locale] app shell, so plain anchors are used on purpose. */
export default function RootNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#f7f8f9",
          color: "#0a1418",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          padding: "2rem",
        }}
      >
        <div style={{ maxWidth: 560 }}>
          <p style={{ letterSpacing: "0.16em", fontSize: 11, textTransform: "uppercase", color: "#8b9ba3" }}>
            Error 404
          </p>
          <h1 style={{ fontSize: 36, lineHeight: 1.1, margin: "0.75rem 0 1rem" }}>
            This page does not exist.
          </h1>
          <p style={{ color: "#45575f", lineHeight: 1.7 }}>
            <a href="/en" style={{ color: "#c71516" }}>English</a> ·{" "}
            <a href="/zh" style={{ color: "#c71516" }}>简体中文</a> ·{" "}
            <a href="/de" style={{ color: "#c71516" }}>Deutsch</a> ·{" "}
            <a href="/fr" style={{ color: "#c71516" }}>Français</a> ·{" "}
            <a href="/es" style={{ color: "#c71516" }}>Español</a> ·{" "}
            <a href="/it" style={{ color: "#c71516" }}>Italiano</a> ·{" "}
            <a href="/nl" style={{ color: "#c71516" }}>Nederlands</a> ·{" "}
            <a href="/pt" style={{ color: "#c71516" }}>Português</a> ·{" "}
            <a href="/sv" style={{ color: "#c71516" }}>Svenska</a> ·{" "}
            <a href="/ja" style={{ color: "#c71516" }}>日本語</a> ·{" "}
            <a href="/ko" style={{ color: "#c71516" }}>한국어</a>
          </p>
        </div>
      </body>
    </html>
  );
}