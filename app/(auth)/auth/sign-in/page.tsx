"use client";

import Image from "next/image";
import SignInFormClient from "@/modules/auth/components/sign-in-form-client";

const Page = () => {
  return (
    <div className="fixed inset-0 z-50 flex min-h-screen w-screen items-center justify-center overflow-y-auto bg-[#131118] px-4 py-8 text-white">
      {/* Warm ambient background glows matching the coffee theme */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-amber-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/4 -right-24 h-[460px] w-[460px] rounded-full bg-orange-500/15 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-[380px] w-[380px] rounded-full bg-indigo-500/10 blur-[130px]" />

      {/* Subtle floating code glyphs in background */}
      <span className="pointer-events-none absolute top-[22%] left-[18%] hidden font-mono text-sm text-white/10 md:block">
        {"</>"}
      </span>
      <span className="pointer-events-none absolute top-[34%] right-[24%] hidden font-mono text-sm text-white/10 md:block">
        {"</>"}
      </span>
      <span className="pointer-events-none absolute bottom-[26%] left-[25%] hidden font-mono text-sm text-white/10 md:block">
        {">"}
      </span>

      {/* Main Centered Card */}
      <div className="relative z-10 flex w-full max-w-[440px] flex-col items-center rounded-2xl border border-white/10 bg-[#1e1c26]/90 px-7 py-9 text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:px-9">
        {/* Illustration */}
        <div className="relative mb-5 flex h-44 w-44 items-center justify-center">
          <div className="absolute inset-2 rounded-full bg-amber-500/15 blur-2xl" />
          <Image
            src="/login.svg"
            alt="Coffee Vibe Editor Developer"
            width={176}
            height={176}
            priority
            className="relative z-10 h-full w-full object-contain drop-shadow-lg"
          />
        </div>

        {/* Brand Pill */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-amber-500/20 bg-[#2a2633] px-3.5 py-1.5 text-xs font-medium text-zinc-200 shadow-inner">
          <span className="text-amber-400">☕</span>
          <span>Coffee Vibe Editor</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Welcome Back <span className="inline-block">👋</span>
        </h1>

        <p className="mt-2.5 text-sm text-zinc-400">
          Continue your coding journey by signing in.
        </p>

        {/* Divider with "Sign in" */}
        <div className="my-6 flex w-full items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs font-medium text-zinc-400">Sign in</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        {/* OAuth Buttons (Google + GitHub) */}
        <div className="w-full">
          <SignInFormClient />
        </div>

        {/* Terms & Privacy */}
        <p className="mt-6 text-[11px] leading-relaxed text-zinc-500">
          By continuing, you agree to our{" "}
          <span className="text-zinc-400 underline decoration-zinc-600 underline-offset-2">
            Terms of Service
          </span>{" "}
          and{" "}
          <span className="text-zinc-400 underline decoration-zinc-600 underline-offset-2">
            Privacy Policy
          </span>
          .
        </p>

        {/* Developer Credit */}
        <div className="mt-5 w-full border-t border-white/5 pt-4">
          <p className="text-xs text-zinc-400">
            Built &amp; Developed by{" "}
            <span className="font-semibold text-amber-300">Pranay Khojare</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Page;
