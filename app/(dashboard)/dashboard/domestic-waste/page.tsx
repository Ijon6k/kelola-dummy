"use client";

import { ContentLayout } from "@/components/layout/dashboard/content-layout";
import SummaryCard from "@/components/features/dashboard/summary-card";
import { ActivityLogTable } from "@/components/features/activity/activity-log-table";
import { useDomesticSummary } from "@/lib/api/queries";
import * as React from "react";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const DomesticTrendChart = dynamic(() => import("@/components/features/dashboard/domestic-trend-chart").then(mod => mod.DomesticTrendChart), {
    ssr: false,
    loading: () => <Skeleton className="h-[500px] w-full rounded-lg" />
});

export default function Page() {
    const { data: summary, isLoading } = useDomesticSummary();

    return (
        <ContentLayout>
            <section className="flex w-full gap-[20px] justify-between">
                <SummaryCard
                    title="Organic Waste Managed"
                    description="Processed into compost"
                    value={`${(summary?.organic ?? 0).toLocaleString()} Ton`}
                    variant="domestic"
                    loading={isLoading}
                />
                <SummaryCard
                    title="Recyclable Waste Managed"
                    description="Converted into reusable materials"
                    value={`${(summary?.recyclable ?? 0).toLocaleString()} Ton`}
                    variant="domestic"
                    loading={isLoading}
                />
                <SummaryCard
                    title="Total Residual Waste"
                    description="Non-processable waste"
                    value={`${(summary?.residual ?? 0).toLocaleString()} Ton`}
                    variant="domestic"
                    loading={isLoading}
                />
                <SummaryCard
                    title="Landfill Diversion"
                    description="% of waste ended up to landfill"
                    value={`${(summary?.landfillDiversion ?? 0)}%`}
                    variant="domestic"
                    loading={isLoading}
                />
            </section>
            <section>
                <div className="mt-6">
                    <DomesticTrendChart />
                </div>
            </section>
            <section className="mt-8">
                <ActivityLogTable variant="dashboard" defaultCategory="domestic" />
            </section>
        </ContentLayout>
    );
}
