"use client";

import Image from "next/image";
import SignInFormClient from "@/modules/auth/components/sign-in-form-client";

const Page = () => {
  return (
    <div className="flex w-full flex-col items-center text-center">
      {/* Illustration */}
      <div className="relative mb-5 flex h-44 w-44 items-center justify-center">
        <div className="absolute inset-2 rounded-full bg-amber-500/15 blur-2xl" />
        <Image
          src="/login.svg"
          alt="Coffee Vibe Editor"
          width={176}
          height={176}
          priority
          className="relative z-10 h-full w-full object-contain drop-shadow-lg"
        />
      </div>

      {/* Brand Badge */}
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

      {/* Divider */}
      <div className="my-6 flex w-full items-center gap-3">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs font-medium text-zinc-400">Sign in</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      {/* OAuth Buttons */}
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
  );
};

export default Page;
