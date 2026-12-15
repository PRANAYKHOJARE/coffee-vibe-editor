import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative z-20 border-t border-zinc-200/80 bg-white/60 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-1 px-4 py-4 text-center sm:px-6">
        <p className="text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">
          Built &amp; Developed by{" "}
          <span className="font-semibold text-amber-600 dark:text-amber-300">
            Pranay Khojare
          </span>
        </p>

        <p className="text-xs text-zinc-500 dark:text-zinc-500">
          © {new Date().getFullYear()} Coffee Vibe Editor. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
