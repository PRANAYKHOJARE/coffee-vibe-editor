"use client";

import React, { useState } from "react";
import Link from "next/link";

function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    opacity: 0.08 + i * 0.018,
    width: 0.6 + i * 0.03,
  }));

  return (
    <div className="pointer-events-none absolute inset-0">
      <svg
        className="h-full w-full text-amber-400"
        viewBox="0 0 696 316"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <title>Background Paths</title>
        {paths.map((path) => (
          <path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={path.opacity}
          />
        ))}
      </svg>
    </div>
  );
}

const USAGE_CODE = `import { BackgroundPaths } from "@/components/ui/background-paths";

export function HeroSection() {
  return (
    <BackgroundPaths title="Vibe Code With Intelligence">
      <p className="text-zinc-400">
        Build, debug, and ship faster inside Coffee Vibe Editor.
      </p>
    </BackgroundPaths>
  );
}`;

export default function BackgroundPathsDocPage() {
  const [title, setTitle] = useState("Vibe Code With Intelligence");
  const [mirrorPaths, setMirrorPaths] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(USAGE_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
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
          <div className="flex items-center gap-2 text-sm">
            <Link
              href="/"
              className="font-semibold text-white transition hover:text-amber-300"
            >
              ☕ Coffee Vibe Editor
            </Link>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-400">Docs</span>
            <span className="text-zinc-600">/</span>
            <span className="font-medium text-amber-300">Background Paths</span>
          </div>

          <Link
            href="/dashboard"
            className="rounded-lg bg-rose-500 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-400"
          >
            Dashboard
          </Link>
        </div>
      </header>

      <main
        style={{ width: "min(100%, 1120px)" }}
        className="mx-auto px-4 py-10 sm:px-6 sm:py-12"
      >
        <div className="mb-8">
          <span className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-300">
            UI Component
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Background Paths
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base">
            Layered SVG vector curves for hero sections and landing headers.
          </p>
        </div>

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-zinc-900/80 px-4 py-3 sm:px-6">
            <span className="font-mono text-xs text-zinc-400">Live Preview</span>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Hero heading..."
                className="rounded-lg border border-white/10 bg-black/50 px-3 py-1 text-xs text-white placeholder-zinc-500 focus:border-amber-400/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setMirrorPaths((prev) => !prev)}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
              >
                {mirrorPaths ? "Dual Layer: ON" : "Dual Layer: OFF"}
              </button>
            </div>
          </div>

          <div
            style={{ minHeight: "340px" }}
            className="relative flex w-full items-center justify-center overflow-hidden bg-[#0b0a10] px-6 py-16 text-center"
          >
            <FloatingPaths position={1} />
            {mirrorPaths && <FloatingPaths position={-1} />}

            <div className="relative z-10 max-w-xl">
              <h2 className="bg-gradient-to-r from-white via-amber-100 to-amber-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">
                {title || "Background Paths"}
              </h2>
              <p className="mt-4 text-sm text-zinc-400 sm:text-base">
                Crisp vector paths that scale cleanly across desktop and mobile.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-white/10 bg-zinc-900/70 p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Usage Example
            </h3>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
            >
              {copied ? "Copied!" : "Copy Code"}
            </button>
          </div>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/70 p-4 font-mono text-xs leading-6 text-amber-200">
            <code>{USAGE_CODE}</code>
          </pre>
        </section>

        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-400 sm:flex-row">
          <p>
            Built & Developed by{" "}
            <span className="font-semibold text-amber-300">Pranay Khojare</span>
          </p>
          <p className="text-zinc-500">Coffee Vibe Editor Docs</p>
        </footer>
      </main>
    </div>
  );
}
