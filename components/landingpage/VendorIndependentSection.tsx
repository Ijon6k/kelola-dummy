"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const VENDOR_DASHBOARD_PLACEHOLDER = "/placeholder-vendor-dashboard.png";

export default function VendorIndependentSection() {
    return (
        <section className="bg-zinc-50/50 py-32 lg:py-48 border-b border-[#E5E7EB]" id="platform">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-center">
                    {/* Left side: content (approx 40% width) */}
                    <div className="lg:col-span-5 space-y-6 lg:max-w-xl text-left">
                        <span className="text-sm font-bold tracking-[0.2em] text-[#0B5D4D] uppercase">
                            WHY KELOLA
                        </span>
                        
                        <h2 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl leading-[1.1]">
                            Most waste platforms belong to a vendor. <br />
                            Kelola belongs to you.
                        </h2>

                        <p className="text-sm text-[#475569] sm:text-base leading-relaxed">
                            Kelola aggregates waste data from multiple vendors and facilities into one centralized, audit-ready platform—so you stay compliant and own your data, not your vendor.
                        </p>

                        {/* List of features */}
                        <div className="space-y-4 pt-2">
                            {[
                                "Vendor-neutral aggregation across all third-party haulers",
                                "Unified environmental tracking manifests for multi-facility operations",
                                "Audit-ready ESG reports with verified digital chain of custody",
                            ].map((feat, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B5D4D]/10 text-[#0B5D4D]">
                                        <Check className="h-3.5 w-3.5" />
                                    </div>
                                    <span className="text-sm font-medium text-[#475569]">{feat}</span>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4">
                            <Link
                                href="/platform-overview"
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B5D4D] hover:text-[#094d3f] transition-all duration-200 group"
                            >
                                Explore Platform
                                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </Link>
                        </div>
                    </div>

                    {/* Right side: image mock (approx 60% width) */}
                    <div className="lg:col-span-7 flex justify-center lg:justify-end">
                        <div className="w-full shadow-2xl transition-transform duration-500 bg-white">
                            <img
                                src={VENDOR_DASHBOARD_PLACEHOLDER}
                                alt="Kelola Multi-Vendor Data Consolidation Hub"
                                className="w-full h-auto object-contain bg-white"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
