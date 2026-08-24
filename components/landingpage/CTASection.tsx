"use client";

import React from "react";
import Link from "next/link";

export default function CTASection() {
    return (
        <section className="relative overflow-hidden bg-[#0A2540] py-32 lg:py-48 text-white">
            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="max-w-4xl space-y-8 text-left">
                    <span className="text-sm font-bold tracking-[0.2em] text-emerald-500 uppercase">
                        THE FUTURE WE BUILD
                    </span>

                    <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05]">
                        Let&apos;s drive industry <br className="hidden md:block"/>
                        toward net-zero emission.
                    </h2>

                    <p className="text-base text-zinc-300 max-w-2xl leading-relaxed">
                        Join forward-thinking companies that trust KelolaLimbah to manage, verify, and report waste transparently.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-8">
                        <Link
                            href="/request-demo"
                            className="inline-flex items-center justify-center rounded-sm bg-emerald-600 px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-emerald-700 transition-all duration-200 w-full sm:w-auto"
                        >
                            Request Demo
                        </Link>
                        <Link
                            href="/login"
                            className="inline-flex items-center justify-center rounded-sm border border-white/30 bg-transparent px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-white/10 transition-all duration-200 w-full sm:w-auto"
                        >
                            Contact Sales
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
