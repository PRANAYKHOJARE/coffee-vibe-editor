import { Button } from "@/components/ui/button";
import { ArrowUpRight, BookOpen, Code2, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative z-20 mx-auto flex min-h-[calc(100vh-140px)] w-full max-w-4xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
      {/* Top Pill */}
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-4 py-1.5 text-xs font-medium text-amber-600 dark:text-amber-300">
        <Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
        <span>AI-Powered Cloud Workspace • Coffee Vibe Editor</span>
      </div>

      {/* Hero Illustration */}
      <div className="relative flex items-center justify-center">
        <div className="pointer-events-none absolute inset-6 rounded-full bg-rose-500/15 blur-3xl" />
        <Image
          src="/hero.svg"
          alt="Coffee Vibe Editor Hero"
          height={420}
          width={420}
          priority
          className="relative z-10 h-auto w-72 sm:w-96 md:w-[420px]"
        />
      </div>

      {/* Responsive Heading */}
      <h1 className="z-20 mt-6 bg-gradient-to-r from-rose-500 via-amber-400 to-pink-500 bg-clip-text text-4xl font-extrabold leading-tight tracking-tight text-transparent sm:text-5xl md:text-6xl">
        Vibe Code With Intelligence
      </h1>

      <p className="mt-5 max-w-2xl px-2 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
        Coffee Vibe Editor is an intelligent browser-based code editor built for
        fast prototyping, live previews, and AI-assisted workflows—helping you
        write, debug, and ship code effortlessly.
      </p>

      {/* Primary & Secondary Action Buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <Link href="/dashboard">
          <Button
            variant="brand"
            size="lg"
            className="gap-2 rounded-xl px-6 font-semibold shadow-lg shadow-rose-500/20"
          >
            <span>Get Started</span>
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </Link>

        <Link
          href="/docs/components/background-paths"
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-5 text-sm font-medium text-zinc-800 transition hover:border-amber-400/50 hover:text-amber-600 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-amber-400/40 dark:hover:text-amber-300"
        >
          <BookOpen className="h-4 w-4 text-amber-500 dark:text-amber-400" />
          <span>Explore Docs</span>
        </Link>

        <Link
          href="/api-docs"
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-5 text-sm font-medium text-zinc-800 transition hover:border-emerald-400/50 hover:text-emerald-600 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300"
        >
          <Code2 className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
          <span>API Reference</span>
        </Link>
      </div>
    </div>
  );
}import { Button } from "@/components/ui/button";
import { ArrowUpRight, BookOpen, Code2, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative z-20 mx-auto flex min-h-[calc(100vh-140px)] w-full max-w-4xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
      {/* Top Pill */}
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-4 py-1.5 text-xs font-medium text-amber-600 dark:text-amber-300">
        <Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
        <span>AI-Powered Cloud Workspace • Coffee Vibe Editor</span>
      </div>

      {/* Hero Illustration */}
      <div className="relative flex items-center justify-center">
        <div className="pointer-events-none absolute inset-6 rounded-full bg-rose-500/15 blur-3xl" />
        <Image
          src="/hero.svg"
          alt="Coffee Vibe Editor Hero"
          height={420}
          width={420}
          priority
          className="relative z-10 h-auto w-72 sm:w-96 md:w-[420px]"
        />
      </div>

      {/* Responsive Heading */}
      <h1 className="z-20 mt-6 bg-gradient-to-r from-rose-500 via-amber-400 to-pink-500 bg-clip-text text-4xl font-extrabold leading-tight tracking-tight text-transparent sm:text-5xl md:text-6xl">
        Vibe Code With Intelligence
      </h1>

      <p className="mt-5 max-w-2xl px-2 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
        Coffee Vibe Editor is an intelligent browser-based code editor built for
        fast prototyping, live previews, and AI-assisted workflows—helping you
        write, debug, and ship code effortlessly.
      </p>

      {/* Primary & Secondary Action Buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <Link href="/dashboard">
          <Button
            variant="brand"
            size="lg"
            className="gap-2 rounded-xl px-6 font-semibold shadow-lg shadow-rose-500/20"
          >
            <span>Get Started</span>
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </Link>

        <Link
          href="/docs/components/background-paths"
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-5 text-sm font-medium text-zinc-800 transition hover:border-amber-400/50 hover:text-amber-600 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-amber-400/40 dark:hover:text-amber-300"
        >
          <BookOpen className="h-4 w-4 text-amber-500 dark:text-amber-400" />
          <span>Explore Docs</span>
        </Link>

        <Link
          href="/api-docs"
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-5 text-sm font-medium text-zinc-800 transition hover:border-emerald-400/50 hover:text-emerald-600 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300"
        >
          <Code2 className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
          <span>API Reference</span>
        </Link>
      </div>
    </div>
  );
}
