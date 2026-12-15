import { Button } from "@/components/ui/button";
import { ArrowUpRight, BookOpen, Code2, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative z-20 flex min-h-screen w-full flex-col items-center justify-between px-4 py-10 sm:px-6">
      {/* Main Hero Section */}
      <div className="mx-auto mt-6 flex w-full max-w-4xl flex-col items-center text-center sm:mt-10">
        {/* Subtle top pill */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-4 py-1.5 text-xs font-medium text-amber-300">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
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

        <p className="mt-5 max-w-2xl px-2 text-base leading-relaxed text-zinc-400 sm:text-lg">
          Coffee Vibe Editor is an intelligent browser-based code editor built
          for fast prototyping, live previews, and AI-assisted workflows—helping
          you write, debug, and ship code effortlessly.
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
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/80 px-5 text-sm font-medium text-zinc-200 transition hover:border-amber-400/40 hover:text-amber-300"
          >
            <BookOpen className="h-4 w-4 text-amber-400" />
            <span>Explore Docs</span>
          </Link>

          <Link
            href="/api-docs"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/80 px-5 text-sm font-medium text-zinc-200 transition hover:border-emerald-400/40 hover:text-emerald-300"
          >
            <Code2 className="h-4 w-4 text-emerald-400" />
            <span>API Reference</span>
          </Link>
        </div>
      </div>

      {/* Footer with Developer Credit */}
      <footer className="mt-16 w-full max-w-5xl border-t border-white/10 pt-6">
        <div className="flex flex-col items-center justify-between gap-3 text-xs text-zinc-400 sm:flex-row">
          <p>
            Built &amp; Developed by{" "}
            <span className="font-semibold text-amber-300">Pranay Khojare</span>
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/docs/components/background-paths"
              className="transition hover:text-white"
            >
              Docs
            </Link>
            <Link href="/api-docs" className="transition hover:text-white">
              API
            </Link>
            <Link href="/dashboard" className="transition hover:text-white">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
