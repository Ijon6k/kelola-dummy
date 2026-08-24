"use client";

import React from "react";
import { Factory, Inbox, Truck, RefreshCw, FileText } from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Waste Generated",
        description: "Waste is generated from industrial or operational activities.",
        icon: Factory,
    },
    {
        number: "02",
        title: "Collection",
        description: "Licensed vendors collect waste and update status in real time.",
        icon: Inbox,
    },
    {
        number: "03",
        title: "Transportation",
        description: "Real-time tracking of waste transportation with geo-visibility.",
        icon: Truck,
    },
    {
        number: "04",
        title: "Processing",
        description: "Waste is processed at certified facilities with documented proof.",
        icon: RefreshCw,
    },
    {
        number: "05",
        title: "Compliance Report",
        description: "AI-powered reports ready for ESG, PROPER, and regulatory audits.",
        icon: FileText,
    },
];

export default function WorkflowSection() {

    return (
        <section className="bg-white py-32 lg:py-48 border-b border-[#E5E7EB]" id="how-it-works">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-4xl space-y-6 mb-24 text-left">
                    <span className="text-sm font-bold tracking-[0.2em] text-[#0B5D4D] uppercase">
                        HOW IT WORKS
                    </span>
                    <h2 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl md:text-6xl">
                        A Transparent Waste Lifecycle
                    </h2>
                    <p className="text-[#475569] text-base leading-relaxed max-w-2xl">
                        A seamless digital chain of custody from initial waste generation to final compliance audit.
                    </p>
                </div>

                {/* Flow Grid */}
                <div className="grid grid-cols-1 gap-16 sm:grid-cols-2 lg:grid-cols-5 lg:gap-12">
                    {steps.map((step, idx) => {
                        const IconComponent = step.icon;
                        return (
                            <div key={idx} className="flex flex-col items-start text-left">
                                <div className="text-[#0B5D4D] mb-6">
                                    <IconComponent className="h-6 w-6" strokeWidth={1.5} />
                                </div>

                                <span className="text-xs font-bold text-[#64748B] tracking-wider mb-3">
                                    STEP {step.number}
                                </span>

                                <h3 className="text-base font-bold text-[#0F172A] mb-2">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-[#475569] leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
