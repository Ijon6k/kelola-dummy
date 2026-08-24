import * as React from "react";

interface WasteStatusCardProps {
    variant: "waste" | "weight" | "provider" | "facility";
    label: string;
    value: string;
}

export function WasteStatusCard({ variant, label, value }: WasteStatusCardProps) {
    const iconAlt = `${variant} icon`;

    let iconSrc = "";
    if (variant === "waste") iconSrc = "/illustration/wastecategory.svg";
    else if (variant === "weight") iconSrc = "/illustration/weight.svg";
    else if (variant === "provider") iconSrc = "/illustration/provider.svg";
    else if (variant === "facility") iconSrc = "/illustration/facility.svg";

    return (
        <div className="flex items-center gap-4 bg-[var(--neutral-2)] p-4 rounded-lg   border-l-2 border-b-2 border-l-[var(--neutral-3)] border-b-[var(--neutral-3)]">
            <img
                src={iconSrc}
                alt={iconAlt}
                className="w-10 h-10 object-contain flex-shrink-0"
            />
            <div className="flex flex-col">
                <span className="text-xs font-medium text-[var(--neutral-7)] mb-0.5">{label}</span>
                <span className="text-sm font-semibold text-black">{value}</span>
            </div>
        </div>
    );
}
