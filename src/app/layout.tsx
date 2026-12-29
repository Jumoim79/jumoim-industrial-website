/**
 * Root layout is a pass-through: the real <html>/<body> shell lives in
 * app/[locale]/layout.tsx so every route gets the correct lang attribute.
 * app/not-found.tsx renders its own document for unmatched root paths.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}