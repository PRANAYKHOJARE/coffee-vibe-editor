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
    <div className="relative mx-auto flex min-h-[calc(100vh-7rem)] w-full max-w-7xl flex-col justify-between text-zinc-100">
      {/* Subtle ambient amber glow */}
      <div className="pointer-events-none absolute -top-10 left-1/2 h-64 w-full max-w-3xl -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative z-10 flex w-full flex-1 flex-col">
        {/* Top Dashboard Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
              <Coffee className="h-3.5 w-3.5" />
              <span>Coffee Vibe Workspace</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Your Playgrounds
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Create a new template, import a GitHub repository, or resume an
              active project.
            </p>
          </div>

          {/* Total Projects Stat Pill */}
          <div className="flex items-center gap-2 self-start rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-2.5 text-xs font-medium shadow-sm sm:self-auto">
            <FolderCode className="h-4 w-4 text-amber-400" />
            <span className="text-zinc-400">Total Projects:</span>
            <span className="font-bold text-white">{projectList.length}</span>
          </div>
        </div>

        {/* Quick Action Cards */}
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
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-rose-500" />
            <h2 className="text-base font-semibold tracking-tight text-white sm:text-lg">
              Recent Workspaces
            </h2>
          </div>

          <div className="w-full rounded-2xl border border-white/10 bg-zinc-900/60 p-4 shadow-xl backdrop-blur-md sm:p-6">
            {projectList.length === 0 ? (
              <EmptyState />
            ) : (
              <ProjectTable projects={projectList} />
            )}
          </div>
        </section>
      </div>

      {/* Dashboard Footer */}
      <footer className="relative z-10 mt-12 border-t border-white/10 pt-5">
        <div className="flex flex-col items-center justify-between gap-3 text-xs text-zinc-400 sm:flex-row">
          <p>
            Built & Developed by{" "}
            <span className="font-semibold text-amber-300">Pranay Khojare</span>
          </p>
          <div className="flex items-center gap-5">
            <Link href="/" className="transition-colors hover:text-amber-300">
              Home
            </Link>
            <Link
              href="/docs/components/background-paths"
              className="transition-colors hover:text-amber-300"
            >
              Docs
            </Link>
            <Link
              href="/api-docs"
              className="transition-colors hover:text-amber-300"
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
