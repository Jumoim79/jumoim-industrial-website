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
            <a href="/en" style={{ color: "#e85c1a" }}>English</a> ·{" "}
            <a href="/zh" style={{ color: "#e85c1a" }}>简体中文</a> ·{" "}
            <a href="/de" style={{ color: "#e85c1a" }}>Deutsch</a> ·{" "}
            <a href="/fr" style={{ color: "#e85c1a" }}>Français</a> ·{" "}
            <a href="/es" style={{ color: "#e85c1a" }}>Español</a> ·{" "}
            <a href="/it" style={{ color: "#e85c1a" }}>Italiano</a> ·{" "}
            <a href="/nl" style={{ color: "#e85c1a" }}>Nederlands</a> ·{" "}
            <a href="/pt" style={{ color: "#e85c1a" }}>Português</a> ·{" "}
            <a href="/sv" style={{ color: "#e85c1a" }}>Svenska</a> ·{" "}
            <a href="/ja" style={{ color: "#e85c1a" }}>日本語</a> ·{" "}
            <a href="/ko" style={{ color: "#e85c1a" }}>한국어</a>
          </p>
        </div>
      </body>
    </html>
  );
}