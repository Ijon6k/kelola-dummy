"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function GlobalNotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-6 text-[#0F172A]">
      {/* Decorative clean background line grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb3a_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb3a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="relative z-10 text-center space-y-8 max-w-lg">
        {/* Editorial Eyebrow */}
        <span className="text-xs font-bold tracking-[0.2em] text-[#0B5D4D] uppercase">
          ERROR 404
        </span>

        {/* Large Bold Headline */}
        <h1 className="text-8xl sm:text-9xl font-extrabold tracking-tighter text-[#0F172A] leading-none">
          Lost at Sea.
        </h1>
        
        <div className="space-y-3 max-w-md mx-auto">
          <h2 className="text-xl font-bold text-[#0F172A] uppercase tracking-wider">Page Not Found</h2>
          <p className="text-sm text-[#64748B] leading-relaxed">
            The link you followed may be broken, or the page has been moved. Return to our homepage to continue exploring KelolaLimbah.
          </p>
        </div>

        {/* Home Button CTA */}
        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-[#0B5D4D] px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-[#094d3f] transition-all duration-200"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        {/* Simple minimal copyright */}
        <div className="pt-16">
          <div className="h-px bg-zinc-100 w-full mb-6" />
          <p className="text-xs text-[#64748B]">
            &copy; {new Date().getFullYear()} <span className="font-semibold">KelolaLimbah</span>. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
