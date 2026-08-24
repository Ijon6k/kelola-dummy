"use client";

import * as React from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    ChartLegend,
    ChartLegendContent,
} from "@/components/ui/chart";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDomesticTrends, useDomesticBreakdown } from "@/lib/api/queries";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";

const defaultTrendData = [
    { month: "Jan", domestic: 0 },
];

const trendConfig = {
    domestic: {
        label: "Domestic Waste",
        color: "#2563eb",
    },
} satisfies ChartConfig;

const defaultBreakdownData = [
    { category: "N/A", residual: 0, recyclable: 0, organic: 0 },
];

const breakdownConfig = {
    organic: {
        label: "Organic",
        color: "#3DA650",
    },
    recyclable: {
        label: "Recyclable",
        color: "#64B5F6",
    },
    residual: {
        label: "Residual",
        color: "#E57373",
    },
} satisfies ChartConfig;

export function DomesticTrendChart() {
    const [view, setView] = React.useState<"analytics" | "breakdown">("analytics");
    
    const { data: apiTrends, isLoading: isTrendsLoading } = useDomesticTrends();
    const { data: apiBreakdown, isLoading: isBreakdownLoading } = useDomesticBreakdown();

    const trendData = React.useMemo(() => {
        if (!apiTrends) return defaultTrendData;
        return apiTrends.map(item => ({
            month: item.month,
            domestic: item.value
        }));
    }, [apiTrends]);

    const breakdownData = React.useMemo(() => {
        if (!apiBreakdown) return defaultBreakdownData;
        return apiBreakdown.map(item => ({
            category: item.type,
            organic: item.category === "ORGANIC" ? item.value : 0,
            recyclable: item.category === "RECYCLABLE" ? item.value : 0,
            residual: item.category === "RESIDUAL" ? item.value : 0
        }));
    }, [apiBreakdown]);

    return (
        <Card className="shadow-sm border-border">
            <CardHeader className="flex flex-row items-center justify-between px-10 pb-8 pt-4">
                <CardTitle className="text-base font-medium text-black">
                    {view === "analytics" ? "Domestic Trend Analytics" : "Domestic Waste Breakdown"}
                </CardTitle>
                <div className="flex items-center gap-6">
                    <DropdownMenu>
                        <DropdownMenuTrigger className="flex items-center gap-2 text-sm font-medium text-black hover:opacity-75 focus:outline-none">
                            Switch View
                            <i className="fi fi-rr-angle-small-down text-[var(--neutral-7)]"></i>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40 bg-white">
                            <DropdownMenuItem onClick={() => setView("analytics")} className="cursor-pointer flex items-center gap-3 text-black">
                                <i className="fi fi-rr-chart-line-up"></i> Analytics
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setView("breakdown")} className="cursor-pointer flex items-center gap-3 text-black">
                                <i className="fi fi-rr-chart-pie-alt"></i> Breakdown
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </CardHeader>

            <CardContent className="px-10 pb-10">
                {view === "analytics" ? (
                    isTrendsLoading ? (
                        <Skeleton className="h-[500px] w-full rounded-lg" />
                    ) : (!apiTrends || apiTrends.length === 0) ? (
                        <EmptyState
                            icon={<img src="https://placehold.co/120x120/eff6ff/3b82f6?text=Icon" alt="Empty State" className="w-16 h-16 rounded-full object-cover" />}
                            title="No Data Available"
                            description="Data will appear here once activity has been recorded"
                            className="h-[500px]"
                        />
                    ) : (
                        <ChartContainer
                            config={trendConfig}
                            className="w-full h-[500px]"
                        >
                        <AreaChart
                            data={trendData}
                            margin={{
                                top: 5,
                                right: 10,
                                left: -20,
                                bottom: 0,
                            }}
                        >
                            <defs>
                                <linearGradient id="fillDomestic" x1="0" y1="0" x2="0" y2="1">
                                    <stop
                                        offset="5%"
                                        stopColor="var(--color-domestic)"
                                        stopOpacity={0.05}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="var(--color-domestic)"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>
                            <CartesianGrid
                                vertical={false}
                                strokeDasharray="3 3"
                                stroke="#e5e7eb"
                            />

                            <XAxis
                                dataKey="month"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                tick={{ fill: 'var(--neutral-7)', fontSize: 12 }}
                            />

                            <YAxis
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                tick={{ fill: 'var(--neutral-7)', fontSize: 12 }}
                            />

                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent />}
                            />

                            <Area
                                type="natural"
                                dataKey="domestic"
                                stroke="var(--color-domestic)"
                                strokeWidth={2}
                                fillOpacity={1}
                                fill="url(#fillDomestic)"
                                dot={false}
                                activeDot={{ r: 4 }}
                            />
                        </AreaChart>
                    </ChartContainer>
                    )
                ) : (
                    isBreakdownLoading ? (
                        <Skeleton className="h-[500px] w-full rounded-lg" />
                    ) : (!apiBreakdown || apiBreakdown.length === 0) ? (
                        <EmptyState
                            icon={<img src="https://placehold.co/120x120/eff6ff/3b82f6?text=Icon" alt="Empty State" className="w-16 h-16 rounded-full object-cover" />}
                            title="No Breakdown Data"
                            description="Data will appear here once domestic waste activity has been recorded"
                            className="h-[500px]"
                        />
                    ) : (
                        <ChartContainer
                            config={breakdownConfig}
                            className="w-full h-[500px]"
                        >
                        <BarChart
                            accessibilityLayer
                            data={breakdownData}
                            layout="vertical"
                            margin={{
                                left: 10,
                                right: 10,
                                top: 20,
                                bottom: 0,
                            }}
                        >
                            <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis
                                type="number"
                                tickLine={false}
                                axisLine={true}
                                tickMargin={10}
                                ticks={[0, 50, 100, 200, 300, 400]}
                                domain={[0, 400]}
                                tick={{ fill: 'var(--neutral-7)', fontSize: 12 }}
                            />
                            <YAxis
                                dataKey="category"
                                type="category"
                                tickLine={false}
                                axisLine={true}
                                tickMargin={10}
                                width={120}
                                tick={{ fill: 'var(--neutral-7)', fontSize: 14 }}
                            />
                            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                            <ChartLegend
                                content={<ChartLegendContent />}
                                verticalAlign="top"
                                align="right"
                                wrapperStyle={{ top: -30, right: 0 }}
                            />
                            <Bar
                                dataKey="organic"
                                stackId="a"
                                fill="var(--color-organic)"
                                fillOpacity={0.75}
                                radius={[0, 4, 4, 0]}
                                barSize={20}
                            />
                            <Bar
                                dataKey="recyclable"
                                stackId="a"
                                fill="var(--color-recyclable)"
                                fillOpacity={0.75}
                                radius={[0, 4, 4, 0]}
                                barSize={20}
                            />
                            <Bar
                                dataKey="residual"
                                stackId="a"
                                fill="var(--color-residual)"
                                fillOpacity={0.75}
                                radius={[0, 4, 4, 0]}
                                barSize={20}
                            />
                        </BarChart>
                    </ChartContainer>
                    )
                )}
            </CardContent>
        </Card>
    );
}
