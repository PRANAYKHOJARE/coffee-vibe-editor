"use client";

import Image from "next/image";
import SignInFormClient from "@/modules/auth/components/sign-in-form-client";

const Page = () => {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0b0a10] px-4 py-10">
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-3xl" />

      {/* Centered Auth Card */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center rounded-2xl border border-white/10 bg-[#14121b]/90 px-6 py-8 text-center shadow-2xl backdrop-blur-md sm:px-8 sm:py-10">
        {/* Brand Badge */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-4 py-1 text-xs font-medium tracking-wide text-amber-300">
          <span>☕</span>
          <span>Coffee Vibe Editor</span>
        </div>

        {/* Illustration */}
        <div className="mb-5 flex h-44 w-44 items-center justify-center rounded-2xl border border-white/5 bg-white/[0.02] p-3">
          <Image
            src="/login.svg"
            alt="Login"
            width={160}
            height={160}
            priority
            className="h-full w-full object-contain"
          />
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Welcome Back 👋
        </h1>

        <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-400">
          Continue your coding journey by signing in with your Google account.
        </p>

        {/* Login Button */}
        <div className="mt-7 w-full">
          <SignInFormClient />
        </div>

        {/* Footer */}
        <p className="mt-6 text-xs text-zinc-500">
          🔒 Secure authentication powered by Google
        </p>
      </div>
    </div>
  );
};

export default Page;
