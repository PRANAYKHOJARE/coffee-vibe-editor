import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main
      style={{ backgroundColor: "#131118" }}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-8 text-white"
    >
      {/* Warm coffee & amber ambient background glows */}
      <div
        style={{ backgroundColor: "rgba(217, 119, 6, 0.16)" }}
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl"
      />
      <div
        style={{ backgroundColor: "rgba(249, 115, 22, 0.16)" }}
        className="pointer-events-none absolute top-1/4 -right-24 h-96 w-96 rounded-full blur-3xl"
      />
      <div
        style={{ backgroundColor: "rgba(99, 102, 241, 0.12)" }}
        className="pointer-events-none absolute -bottom-24 left-1/3 h-96 w-96 rounded-full blur-3xl"
      />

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

      {/* Centered Auth Card — guaranteed ~460px on desktop, full width on mobile */}
      <div
        style={{
          width: "min(100%, 460px)",
          backgroundColor: "rgba(30, 28, 38, 0.92)",
        }}
        className="relative z-10 rounded-2xl border border-white/10 px-6 py-8 shadow-2xl backdrop-blur-xl sm:px-9 sm:py-10"
      >
        {children}
      </div>
    </main>
  );
};

export default AuthLayout;
