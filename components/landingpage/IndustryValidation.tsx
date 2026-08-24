"use client";

import React from "react";
import { Users, Building2, ShieldCheck } from "lucide-react";

const validations = [
    {
        icon: Users,
        text: "Industry validation through FGD with waste management practitioners",
    },
    {
        icon: Building2,
        text: "Pilot testing program with PT Pituku",
    },
    {
        icon: ShieldCheck,
        text: "Built for ESG, PROPER, and regulatory compliance",
    },
];

export default function IndustryValidation() {

    return (
        <section className="bg-white py-12 lg:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#94A3B8] shrink-0">
                        DEVELOPED WITH INDUSTRY VALIDATION
                    </span>
                    <div className="flex flex-wrap items-center gap-6 lg:gap-10 lg:justify-end flex-1">
                        {validations.map((item, idx) => {
                            const IconComponent = item.icon;
                            return (
                                <div key={idx} className="flex items-center gap-3">
                                    <IconComponent className="h-4 w-4 text-[#0B5D4D]" />
                                    <p className="text-xs font-medium text-[#64748B] leading-tight">
                                        {item.text}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
