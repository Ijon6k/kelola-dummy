"use client";

import { ContentLayout } from "@/components/layout/dashboard/content-layout";
import SummaryCard from "@/components/features/dashboard/summary-card";
import { ActivityLogTable } from "@/components/features/activity/activity-log-table";
import { useSludgeSummary } from "@/lib/api/queries";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const SludgeTrendChart = dynamic(() => import("@/components/features/dashboard/sludge-trend-chart").then(mod => mod.SludgeTrendChart), {
    ssr: false,
    loading: () => <Skeleton className="h-[500px] w-full rounded-lg" />
});

export default function Page() {
    const { data: summary, isLoading } = useSludgeSummary();

    return (
        <ContentLayout>
            <section className="flex w-full gap-[20px] justify-between ">
                <SummaryCard
                    title="Sludge B3 managed"
                    description="Converted into alternative fuel"
                    value={`${(summary?.hazardous ?? 0).toLocaleString()} Ton`}
                    loading={isLoading}
                />
                <SummaryCard
                    title="Non-B3 managed"
                    description="Processed for safe disposal"
                    value={`${(summary?.nonHazardous ?? 0).toLocaleString()} Ton`}
                    loading={isLoading}
                />
                <SummaryCard
                    title="Landfill Diversion"
                    description="% of waste diverted from landfill"
                    value={`${summary?.landfillDiversionRate ?? 0}%`}
                    loading={isLoading}
                />
                <SummaryCard
                    title="Compliance Rate"
                    description="Regulatory requirement met"
                    value={`${summary?.complianceRate ?? 0}%`}
                    loading={isLoading}
                />
            </section>
            <section>
                <div className="mt-6">
                    <SludgeTrendChart />
                </div>
            </section>
            <section className="mt-8">
                <ActivityLogTable variant="dashboard" defaultCategory="sludge" />
            </section>
        </ContentLayout>
    );
}
