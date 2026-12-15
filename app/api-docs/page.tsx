"use client";

import React, { useState } from "react";
import Link from "next/link";

const ENDPOINTS = [
  {
    method: "POST",
    path: "/api/playground/generate",
    summary: "Generate starter template files or code snippets from a prompt.",
    requestExample: `{
  "prompt": "Create a responsive navbar with dark mode",
  "framework": "react-ts"
}`,
    responseExample: `{
  "ok": true,
  "files": [
    { "path": "src/Navbar.tsx", "language": "tsx" }
  ]
}`,
  },
  {
    method: "GET",
    path: "/api/health",
    summary:
      "Lightweight database connectivity check for monitoring and keep-alive pings.",
    requestExample: `curl -X GET https://coffee-vibe-editor.vercel.app/api/health`,
    responseExample: `{
  "ok": true,
  "db": "connected"
}`,
  },
  {
    method: "GET",
    path: "/api/auth/session",
    summary: "Retrieve the active authenticated user session state.",
    requestExample: `fetch("https://coffee-vibe-editor.vercel.app/api/auth/session")`,
    responseExample: `{
  "user": {
    "name": "Developer",
    "email": "dev@example.com"
  }
}`,
  },
];

export default function ApiDocsPage() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div
      style={{ backgroundColor: "#09090b" }}
      className="min-h-screen w-full text-zinc-100"
    >
      <header className="sticky top-0 z-20 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
        <div
          style={{ width: "min(100%, 1120px)" }}
          className="mx-auto flex items-center justify-between px-4 py-3.5 sm:px-6"
        >
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-semibold text-white transition hover:text-amber-300"
            >
              <span>☕</span>
              <span>Coffee Vibe Editor</span>
            </Link>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
              API v1
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/docs/components/background-paths"
              className="text-xs font-medium text-zinc-300 transition hover:text-amber-300"
            >
              Docs
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg bg-rose-500 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-400"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main
        style={{ width: "min(100%, 1120px)" }}
        className="mx-auto px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 font-mono text-xs uppercase tracking-wider text-amber-400">
            Developer Reference
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Coffee Vibe Editor API
          </h1>
          <p className="mt-3 text-sm leading-6 text-zinc-400 sm:text-base">
            Endpoints for template generation, session inspection, and database
            health checks.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/90 px-4 py-2.5 font-mono text-xs text-zinc-300">
            <span className="text-zinc-500">Base URL:</span>
            <span className="text-amber-300">
              https://coffee-vibe-editor.vercel.app
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {ENDPOINTS.map((endpoint, idx) => (
            <section
              key={endpoint.path}
              style={{ backgroundColor: "rgba(24, 24, 27, 0.85)" }}
              className="rounded-2xl border border-white/10 p-5 shadow-xl sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-md px-2.5 py-1 font-mono text-xs font-bold ${
                      endpoint.method === "POST"
                        ? "border border-amber-500/30 bg-amber-500/15 text-amber-300"
                        : "border border-sky-500/30 bg-sky-500/15 text-sky-300"
                    }`}
                  >
                    {endpoint.method}
                  </span>
                  <code className="font-mono text-sm font-semibold text-white">
                    {endpoint.path}
                  </code>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(endpoint.requestExample, idx)}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
                >
                  {copiedIndex === idx ? "Copied!" : "Copy Example"}
                </button>
              </div>

              <p className="mt-3 text-sm text-zinc-400">{endpoint.summary}</p>

              <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div>
                  <p className="mb-2 font-mono text-xs text-zinc-400">
                    Request Example
                  </p>
                  <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/60 p-3.5 font-mono text-xs leading-5 text-zinc-200">
                    <code>{endpoint.requestExample}</code>
                  </pre>
                </div>

                <div>
                  <p className="mb-2 font-mono text-xs text-zinc-400">
                    Response Example
                  </p>
                  <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/60 p-3.5 font-mono text-xs leading-5 text-emerald-300">
                    <code>{endpoint.responseExample}</code>
                  </pre>
                </div>
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-400 sm:flex-row">
          <p>
            Built & Developed by{" "}
            <span className="font-semibold text-amber-300">Pranay Khojare</span>
          </p>
          <p className="text-zinc-500">Coffee Vibe Editor API Reference</p>
        </footer>
      </main>
    </div>
  );
}
