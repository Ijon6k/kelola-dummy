"use client";

import React from "react";
import { FileText, EyeOff, ShieldAlert } from "lucide-react";

const problems = [
    {
        icon: FileText,
        title: "Manual Processes",
        points: [
            "70% of vendors still rely on paper records with no real-time tracking.",
            "Invoices and manifests with no digital proof of compliant waste handling.",
            "Prone to clerical errors, misplaced paperwork, and delayed reconciliation.",
        ],
    },
    {
        icon: EyeOff,
        title: "Limited Vendor Visibility",
        points: [
            "No visibility on whether waste is properly processed or illegally dumped.",
            "Lack of direct chain-of-custody confirmation from third-party logistics.",
            "Fragmented data across multiple facilities, vendors, and processing sites.",
        ],
    },
    {
        icon: ShieldAlert,
        title: "Compliance Risk",
        points: [
            "ESG Audit Failure: Loss of sustainability-focused investors and capital.",
            "Reputational and legal risks: illegal dumping leads to major fines (PP No. 22/2021).",
            "Sustainability reporting failure: inability to meet national PROPER audits.",
        ],
    },
];

export default function ProblemSection() {

    return (
        <section className="bg-white py-32 lg:py-48 border-b border-[#E5E7EB]" id="problems">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-5xl space-y-6 mb-32 text-left">
                    <span className="text-sm font-bold tracking-[0.2em] text-[#0B5D4D] uppercase">
                        THE WASTE MANAGEMENT GAP
                    </span>
                    <h2 className="text-4xl font-extrabold tracking-tight text-[#0F172A] md:text-6xl lg:text-[4.5rem] leading-[1.05]">
                        Most companies know how much waste they generate. <br className="hidden lg:block"/>
                        <span className="text-[#64748B]">Few know where it ends up.</span>
                    </h2>
                </div>

                {/* Grid without Cards */}
                <div className="grid grid-cols-1 gap-16 md:grid-cols-3 pt-16 border-t border-[#E5E7EB]">
                    {problems.map((prob, idx) => {
                        const IconComponent = prob.icon;
                        return (
                            <div key={idx} className="space-y-6 text-left">
                                <div className="flex items-center gap-3">
                                    <div className="text-[#0B5D4D]">
                                        <IconComponent className="h-6 w-6" strokeWidth={1.5} />
                                    </div>
                                    <h3 className="text-lg font-bold text-[#0F172A]">
                                        {prob.title}
                                    </h3>
                                </div>
                                <ul className="space-y-4 text-sm text-[#475569] leading-relaxed">
                                    {prob.points.map((pt, pIdx) => (
                                        <li key={pIdx} className="flex items-start gap-2.5">
                                            <span className="mt-2 h-1 w-1 shrink-0 bg-[#0B5D4D]/60" />
                                            <span>{pt}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
