import { getAllPlaygroundForUser } from "@/modules/dashboard/actions";
import AddNewButton from "@/modules/dashboard/components/add-new";
import AddRepo from "@/modules/dashboard/components/add-repo";
import EmptyState from "@/modules/dashboard/components/empty-state";
import ProjectTable from "@/modules/dashboard/components/project-table";
import { Coffee, FolderCode, Sparkles } from "lucide-react";
import Link from "next/link";
import React from "react";

const Page = async () => {
  const playgrounds = await getAllPlaygroundForUser();
  const projectList = playgrounds || [];

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between bg-zinc-50 text-zinc-900 dark:bg-[#09090b] dark:text-zinc-100">
      {/* Subtle ambient background glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-72 w-full max-w-4xl -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-8 sm:px-6 sm:py-10">
        {/* Top Dashboard Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-zinc-200/80 pb-6 dark:border-white/10 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-600 dark:text-amber-300">
              <Coffee className="h-3.5 w-3.5" />
              <span>Coffee Vibe Workspace</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Your Playgrounds
            </h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Create a new template, import a GitHub repository, or resume an
              active project.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <div className="flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-2.5 text-xs font-medium shadow-sm dark:border-white/10 dark:bg-zinc-900/80">
              <FolderCode className="h-4 w-4 text-amber-500 dark:text-amber-400" />
              <span className="text-zinc-500 dark:text-zinc-400">
                Total Projects:
              </span>
              <span className="font-bold text-zinc-900 dark:text-white">
                {projectList.length}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Action Cards (Create New / Import Repo) */}
        <section aria-label="Create or Import Playground">
          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
            <AddNewButton />
            <AddRepo />
          </div>
        </section>

        {/* Projects List / Empty State */}
        <section
          aria-label="Workspace Projects"
          className="mt-10 flex w-full flex-1 flex-col"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-rose-500" />
              <h2 className="text-base font-semibold tracking-tight sm:text-lg">
                Recent Workspaces
              </h2>
            </div>
          </div>

          <div className="w-full rounded-2xl border border-zinc-200/80 bg-white/70 p-4 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/60 sm:p-6">
            {projectList.length === 0 ? (
              <EmptyState />
            ) : (
              <ProjectTable projects={projectList} />
            )}
          </div>
        </section>
      </div>

      {/* Dashboard Footer */}
      <footer className="relative z-10 mt-12 border-t border-zinc-200/80 bg-white/60 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:px-6">
          <p>
            Built & Developed by{" "}
            <span className="font-semibold text-amber-600 dark:text-amber-300">
              Pranay Khojare
            </span>
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="transition-colors hover:text-amber-600 dark:hover:text-amber-300"
            >
              Home
            </Link>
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
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Page;
