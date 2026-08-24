"use client";

import React from "react";
import Link from "next/link";
import { Play } from "lucide-react";

const HERO_BACKGROUND = "/placeholder-industrial.jpg";
const DASHBOARD_PLACEHOLDER = "/placeholder-dashboard.png";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-white py-20 lg:py-32 border-b border-[#E5E7EB]">
            {/* Background industrial image with low opacity */}
            <div className="absolute inset-0 z-0">
                <img
                    src={HERO_BACKGROUND}
                    alt="Industrial Refinery Background"
                    className="h-full w-full object-cover opacity-10"
                />
            </div>

            {/* Desktop Gradient Overlay (Left to Right) */}
            <div
                className="absolute inset-0 z-10 hidden lg:block"
                style={{
                    background:
                        "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.98) 30%, rgba(255,255,255,0.85) 60%, rgba(255,255,255,0.4) 100%)",
                }}
            />
            {/* Mobile/Tablet Gradient Overlay (Top to Bottom) */}
            <div
                className="absolute inset-0 z-10 block lg:hidden"
                style={{
                    background:
                        "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.98) 50%, rgba(255,255,255,0.95) 100%)",
                }}
            />

            {/* Content Container */}
            <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12">
                    {/* Left Column (Text Content) - 30% Width */}
                    <div className="w-full lg:w-[35%] flex flex-col space-y-10 text-left shrink-0 max-w-[450px]">
                        <div className="space-y-6">
                            <span className="inline-block text-xs font-bold tracking-[0.2em] text-[#0B5D4D] uppercase">
                                INDUSTRIAL WASTE TRACEABILITY PLATFORM
                            </span>

                            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl md:text-6xl leading-[1.1]">
                                Know Where <br />
                                Your Waste <br />
                                Ends Up.
                            </h1>

                            <p className="text-sm text-[#64748B] sm:text-base leading-relaxed font-normal">
                                KelolaLimbah helps industrial companies track, verify, and report waste across facilities and vendors with transparent, auditable data.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-start gap-4 pt-4">
                            <Link
                                href="/request-demo"
                                className="inline-flex items-center justify-center rounded-sm bg-[#0B5D4D] px-6 py-4 text-base font-semibold text-white shadow-sm hover:bg-[#094d3f] transition-all duration-200 w-full sm:w-auto"
                            >
                                Request Demo
                            </Link>
                            <Link
                                href="#how-it-works"
                                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#E5E7EB] bg-white px-6 py-4 text-base font-semibold text-[#0F172A] shadow-sm hover:bg-zinc-50 transition-all duration-200 w-full sm:w-auto"
                            >
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-100 text-[#0F172A]">
                                    <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
                                </span>
                                See How It Works
                            </Link>
                        </div>
                    </div>

                    {/* Right Column (Dashboard Image Preview) - 70% Width Oversized */}
                    <div className="w-full lg:w-[75%] flex justify-end shrink-0 relative lg:-mr-48">
                        <div className="w-full shadow-2xl transition-transform duration-500 bg-white">
                            {/* Dashboard mockup image directly (clean presentation) */}
                            <img
                                src={DASHBOARD_PLACEHOLDER}
                                alt="KelolaLimbah System Dashboard Overview"
                                className="w-full h-auto object-contain bg-white"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
