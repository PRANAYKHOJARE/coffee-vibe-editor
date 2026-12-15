import { Metadata } from "next";
import { Footer } from "@/modules/home/footer";
import { Header } from "@/modules/home/header";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    template: "%s | Coffee Vibe Editor",
    default: "Coffee Vibe Editor — Vibe Code With Intelligence",
  },
  description:
    "AI-powered browser code editor and workspace built by Pranay Khojare.",
};

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-hidden">
      <Header />

      {/* Background Grid */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0",
          "bg-size-[40px_40px]",
          "bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:bg-[linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
        )}
      />

      {/* Radial Mask Overlay */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center 
        bg-white mask-[radial-gradient(ellipse_at_center,transparent_20%,black)] 
        dark:bg-black"
      />

      {/* Page Content */}
      <main className="relative z-20 flex flex-1 w-full items-center justify-center">
        {children}
      </main>

      <Footer />
    </div>
  );
}
