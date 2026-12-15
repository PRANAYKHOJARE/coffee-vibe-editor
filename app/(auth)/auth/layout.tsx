import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#131118] px-4 py-8 text-white">
      {/* Warm coffee & amber ambient background glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-amber-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/4 -right-24 h-[460px] w-[460px] rounded-full bg-orange-500/15 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-[380px] w-[380px] rounded-full bg-indigo-500/10 blur-[130px]" />

      {/* Subtle floating code glyphs */}
      <span className="pointer-events-none absolute top-[22%] left-[18%] hidden font-mono text-sm text-white/10 md:block">
        {"</>"}
      </span>
      <span className="pointer-events-none absolute top-[34%] right-[24%] hidden font-mono text-sm text-white/10 md:block">
        {"</>"}
      </span>
      <span className="pointer-events-none absolute bottom-[26%] left-[25%] hidden font-mono text-sm text-white/10 md:block">
        {">"}
      </span>

      {/* Centered Auth Card */}
      <div className="relative z-10 w-full max-w-[440px] rounded-2xl border border-white/10 bg-[#1e1c26]/90 px-7 py-9 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:px-9">
        {children}
      </div>
    </main>
  );
};

export default AuthLayout;
