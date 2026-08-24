import type { FC } from "react";
import { Skeleton } from "@/components/ui/skeleton";

interface SummaryCardProps {
    title: string;
    description: string;
    value?: string | number | null;
    variant?: "sludge" | "domestic";
    loading?: boolean;
}

const SummaryCard: FC<SummaryCardProps> = ({ title, description, value, variant = "sludge", loading = false }) => {
    if (loading) {
        return (
            <div className="py-5 px-6 border-border border-2 rounded-xl flex-1 bg-white">
                <Skeleton className="h-4 w-24 mb-4" />
                {variant === "domestic" ? (
                    <div className="flex flex-col gap-2">
                        <Skeleton className="h-8 w-32" />
                        <Skeleton className="h-4 w-40" />
                    </div>
                ) : (
                    <>
                        <Skeleton className="h-4 w-40 mb-4" />
                        <Skeleton className="h-8 w-32" />
                    </>
                )}
            </div>
        );
    }

    const valueStr = value !== undefined && value !== null ? String(value) : "-";
    const displayValue = valueStr.includes("undefined") || valueStr.includes("NaN") ? "-" : valueStr;

    return (
        <div className="py-5 px-6 border-border border-2 rounded-xl flex-1 bg-white">
            <h3 className="text-base font-semibold text-black mb-4">{title}</h3>
            {variant === "domestic" ? (
                <div className="flex flex-col gap-2">
                    <p className="text-2xl font-semibold text-black">{displayValue}</p>
                    <p className="text-sm text-[var(--neutral-7)] font-normal">{description}</p>
                </div>
            ) : (
                <>
                    <p className="text-sm mb-4 text-[var(--neutral-7)] font-normal">{description}</p>
                    <p className="text-2xl font-semibold text-black">{displayValue}</p>
                </>
            )}
        </div>
    );
};

export default SummaryCard;
