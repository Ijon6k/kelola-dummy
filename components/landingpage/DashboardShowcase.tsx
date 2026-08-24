"use client";

import React from "react";

const SHOWCASE_PLACEHOLDER = "/placeholder-showcase.png";

export default function DashboardShowcase() {
    return (
        <section className="bg-white py-32 lg:py-48 border-b border-[#E5E7EB]" id="solutions">
            {/* Headline Section */}
            <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center mb-24 space-y-6">
                <span className="text-sm font-bold tracking-[0.2em] text-[#0B5D4D] uppercase">
                    PLATFORM OVERVIEW
                </span>
                <h2 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl md:text-6xl">
                    One Platform. Complete Visibility.
                </h2>
                <p className="text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
                    Unify sustainability management, waste movements, transport tracking, and environmental audit trails in a single dashboard built for heavy industry.
                </p>
            </div>

            {/* Widescreen Showcase Image - Almost full content width */}
            <div className="w-full px-4 lg:px-8 max-w-[100rem] mx-auto">
                <div className="w-full bg-white shadow-2xl transition-transform duration-500">
                    {/* Showcase Mockup Image */}
                    <img
                        src={SHOWCASE_PLACEHOLDER}
                        alt="KelolaLimbah Enterprise Dashboard Showcase"
                        className="w-full h-auto object-contain bg-white"
                    />
                </div>
            </div>
        </section>
    );
}
