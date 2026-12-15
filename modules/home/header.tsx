import Link from "next/link";
import Image from "next/image";
import UserButton from "../auth/components/user-button";
import { ThemeToggle } from "@/components/ui/theme-toogle";

export function Header() {
  return (
    <header className="sticky top-0 left-0 right-0 z-50 px-2 sm:px-4">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center">
        <div
          className="
            relative flex w-full items-center justify-between
            rounded-b-[28px] border-x border-b
            border-zinc-200/80 dark:border-zinc-700/70
            bg-gradient-to-b from-white/90 via-gray-50/90 to-white/90
            dark:from-zinc-900/90 dark:via-zinc-800/90 dark:to-zinc-900/90
            px-4 py-2.5 shadow-[0_2px_20px_-2px_rgba(0,0,0,0.1)]
            backdrop-blur-md transition-all duration-300 ease-in-out
          "
        >
          <div className="relative z-10 flex w-full items-center justify-between gap-2">
            {/* Logo Section with Desktop Navigation Links */}
            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <Link
                href="/"
                className="flex items-center justify-center gap-2.5"
              >
                <Image
                  src="/logo.svg"
                  alt="Coffee Vibe Editor Logo"
                  height={44}
                  width={44}
                  className="h-10 w-10 object-contain"
                />

                <span className="hidden font-extrabold text-lg tracking-tight sm:block">
                  Coffee Vibe Editor
                </span>
              </Link>

              <span className="hidden text-zinc-300 dark:text-zinc-700 sm:inline">
                |
              </span>

              {/* Desktop Navigation Links */}
              <nav className="hidden items-center gap-5 sm:flex">
                <Link
                  href="/docs/components/background-paths"
                  className="text-sm font-medium text-zinc-600 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-300"
                >
                  Docs
                </Link>
                <Link
                  href="/api-docs"
                  className="flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-300"
                >
                  <span>API</span>
                  <span className="rounded-lg border border-green-500 px-1.5 py-0.5 text-xs text-green-600 dark:border-green-400 dark:text-green-400">
                    New
                  </span>
                </Link>
              </nav>
            </div>

            {/* Right side items (Desktop) */}
            <div className="hidden items-center gap-3 sm:flex">
              <span className="text-zinc-300 dark:text-zinc-700">|</span>
              <ThemeToggle />
              <UserButton />
            </div>

            {/* Mobile Navigation */}
            <div className="flex items-center gap-3.5 sm:hidden">
              <Link
                href="/docs/components/background-paths"
                className="text-sm font-medium text-zinc-600 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-300"
              >
                Docs
              </Link>
              <Link
                href="/api-docs"
                className="text-sm font-medium text-zinc-600 transition-colors hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-300"
              >
                API
              </Link>
              <ThemeToggle />
              <UserButton />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
