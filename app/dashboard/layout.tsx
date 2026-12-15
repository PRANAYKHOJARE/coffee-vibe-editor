import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { getAllPlaygroundForUser } from "@/modules/dashboard/actions";
import { DashboardSidebar } from "@/modules/dashboard/components/dashboard-sidebar";
import Link from "next/link";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const playgroundData = await getAllPlaygroundForUser();

  const technologyIconMap: Record<string, string> = {
    REACT: "Zap",
    NEXTJS: "Lightbulb",
    EXPRESS: "Database",
    VUE: "Compass",
    HONO: "FlameIcon",
    ANGULAR: "Terminal",
  };

  const formattedPlaygroundData =
    playgroundData?.map((item) => ({
      id: item.id,
      name: item.title,
      starred: item.Starmark?.[0]?.isMarked || false,
      icon: technologyIconMap[item.template] || "Code2",
    })) ?? [];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full overflow-x-hidden bg-[#09090b] text-zinc-100">
        {/* Sidebar */}
        <DashboardSidebar initialPlaygroundData={formattedPlaygroundData} />

        {/* Main Content Area */}
        <div className="flex flex-1 flex-col overflow-x-hidden bg-[#0e0d12]">
          {/* Compact Top Bar with Sidebar Trigger (great for mobile & collapsing sidebar) */}
          <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-white/10 bg-zinc-950/80 px-4 backdrop-blur-md sm:px-6">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="text-zinc-400 hover:bg-white/10 hover:text-white" />
              <span className="h-4 w-px bg-white/10" />
              <span className="text-xs font-medium text-zinc-400">
                Coffee Vibe Editor
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-zinc-400">
              <Link
                href="/docs/components/background-paths"
                className="transition hover:text-amber-300"
              >
                Docs
              </Link>
              <Link
                href="/api-docs"
                className="transition hover:text-amber-300"
              >
                API
              </Link>
            </div>
          </header>

          {/* Page Children */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
