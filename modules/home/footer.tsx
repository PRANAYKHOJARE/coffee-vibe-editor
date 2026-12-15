import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative z-20 border-t border-zinc-200/80 bg-white/60 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left space-y-1">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Built &amp; Developed by{" "}
            <span className="font-semibold text-amber-600 dark:text-amber-300">
              Pranay Khojare
            </span>
          </p>

          <p className="text-xs text-zinc-500 dark:text-zinc-500">
            © {new Date().getFullYear()} Coffee Vibe Editor. All rights reserved.
          </p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <Link
            href="/docs/components/background-paths"
            className="transition-colors hover:text-amber-600 dark:hover:text-amber-300"
          >
            Docs
          </Link>
          <Link
            href="/api-docs"
            className="transition-colors hover:text-amber-600 dark:hover:text-amber-300"
          >
            API
          </Link>
          <Link
            href="/dashboard"
            className="transition-colors hover:text-amber-600 dark:hover:text-amber-300"
          >
            Dashboard
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
