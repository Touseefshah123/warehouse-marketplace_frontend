"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, ArrowLeft, AlertTriangle } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center overflow-hidden px-6 py-12 font-sans">

      {/* Radial glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(0,103,71,0.18)_0%,rgba(0,103,71,0.04)_55%,transparent_75%)]" />

      {/* 404 */}
      <div className="relative mb-8">

        {/* Badge */}
        <span className="absolute -top-2 -right-6 z-10 rotate-[3deg] bg-[#006747] text-white text-[0.65rem] font-bold tracking-widest uppercase px-2.5 py-0.5 select-none">
          ERR_NOT_FOUND
        </span>

        {/* Number */}
        <h1 className="text-[clamp(7rem,20vw,13rem)] font-black leading-none tracking-tight m-0 bg-gradient-to-b from-neutral-200 to-neutral-600 bg-clip-text text-transparent select-none relative">
          404

          {/* scratch line */}
          <svg
            className="absolute top-1/2 left-0 w-full -translate-y-1/2 -rotate-[6deg] overflow-visible"
            style={{ height: "4px" }}
            viewBox="0 0 300 4"
            preserveAspectRatio="none"
            aria-hidden
          >
            <line x1="0" y1="2" x2="300" y2="2" stroke="#006747" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </h1>
      </div>

      {/* Info card */}
      <div className="w-full max-w-[540px] bg-[#141414] border border-white/[0.07] rounded-sm px-10 py-8 mb-10">

        {/* Label */}
        <div className="flex items-center gap-2 mb-4 text-[#006747] text-[0.72rem] font-bold tracking-[0.12em] uppercase">
          <AlertTriangle size={14} strokeWidth={2.5} />
          System Malfunction
        </div>

        <h2 className="text-neutral-100 text-2xl font-bold m-0 mb-3">
          Page Not Found
        </h2>

        <p className="text-neutral-500 text-sm leading-relaxed mb-8">
          The requested resource could not be located in the current sector.
          It may have been moved, deleted, or never existed.
        </p>

        {/* Meta footer */}
        <div className="border-t border-white/[0.06] pt-4 flex justify-between text-neutral-700 text-[0.7rem] font-semibold tracking-[0.06em] uppercase">
          <span>CODE: 0x404</span>
          <span>STATUS: TERMINATED</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#006747] hover:bg-[#00855c] text-white px-7 py-3 rounded-sm font-bold text-[0.82rem] tracking-[0.08em] uppercase no-underline transition-all duration-200 hover:-translate-y-px"
        >
          <Home size={15} strokeWidth={2.5} />
          Return to Base
        </Link>

        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 bg-transparent text-neutral-400 hover:text-white px-7 py-3 rounded-sm border border-white/10 hover:border-[#006747] font-bold text-[0.82rem] tracking-[0.08em] uppercase cursor-pointer transition-all duration-200 hover:-translate-y-px"
        >
          <ArrowLeft size={15} strokeWidth={2.5} />
          Go Back
        </button>
      </div>
    </div>
  );
}