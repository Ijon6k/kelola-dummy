"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import { useSludgeTrends } from "@/lib/api/queries";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import * as React from "react";

const defaultChartData = [
    { month: "Jan", sludgeB3: 0, sludgeNonB3: 0 },
];

const chartConfig = {
    sludgeB3: {
        label: "Sludge B3",
        color: "#2563eb",
    },
    sludgeNonB3: {
        label: "Sludge Non-B3",
        color: "#c026d3",
    },
} satisfies ChartConfig;

interface SludgeTrendChartProps {
    customData?: { month: string; hazardous: number; nonHazardous: number }[];
}

export function SludgeTrendChart({ customData }: SludgeTrendChartProps = {}) {
    const { data: apiData, isLoading: isApiLoading } = useSludgeTrends();

    const dataToUse = customData !== undefined ? customData : apiData;
    const isLoading = customData !== undefined ? false : isApiLoading;

    const chartData = React.useMemo(() => {
        if (!dataToUse) return defaultChartData;
        return dataToUse.map(item => ({
            month: item.month,
            sludgeB3: item.hazardous,
            sludgeNonB3: item.nonHazardous
        }));
    }, [dataToUse]);

    return (
        <Card className="shadow-sm border-border">
            <CardHeader className="flex flex-row items-center justify-between px-10 pb-8 pt-4">
                <CardTitle className="text-base font-medium text-black">
                    Sludge Trend Analytics
                </CardTitle>

                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                        <div className="h-3 w-3 rounded-[2px] bg-[#2563eb]" />
                        <span className="text-sm font-medium text-black">
                            Sludge B3
                        </span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div className="h-3 w-3 rounded-[2px] bg-[#c026d3]" />
                        <span className="text-sm font-medium text-black">
                            Sludge Non-B3
                        </span>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="px-10 pb-10">
                {isLoading ? (
                    <Skeleton className="h-[500px] w-full rounded-lg" />
                ) : (!dataToUse || dataToUse.length === 0) ? (
                    <EmptyState
                        icon={<img src="https://placehold.co/120x120/eff6ff/3b82f6?text=Icon" alt="Empty State" className="w-16 h-16 rounded-full object-cover" />}
                        title="No Data Available"
                        description="Data will appear here once activity has been recorded"
                        className="h-[500px]"
                    />
                ) : (
                    <ChartContainer
                        config={chartConfig}
                        className="w-full h-[500px]"
                    >
                    <AreaChart
                        data={chartData}
                        margin={{
                            top: 5,
                            right: 10,
                            left: -20,
                            bottom: 0,
                        }}
                    >
                        <defs>
                            <linearGradient id="fillSludgeB3" x1="0" y1="0" x2="0" y2="1">
                                <stop
                                    offset="5%"
                                    stopColor="var(--color-sludgeB3)"
                                    stopOpacity={0.03}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="var(--color-sludgeB3)"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                            <linearGradient id="fillSludgeNonB3" x1="0" y1="0" x2="0" y2="1">
                                <stop
                                    offset="5%"
                                    stopColor="var(--color-sludgeNonB3)"
                                    stopOpacity={0.02}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="var(--color-sludgeNonB3)"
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
                            dataKey="sludgeB3"
                            stroke="var(--color-sludgeB3)"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#fillSludgeB3)"
                            dot={false}
                            activeDot={{ r: 4 }}
                        />
                        <Area
                            type="natural"
                            dataKey="sludgeNonB3"
                            stroke="var(--color-sludgeNonB3)"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#fillSludgeNonB3)"
                            dot={false}
                            activeDot={{ r: 4 }}
                        />
                    </AreaChart>
                </ChartContainer>
                )}
            </CardContent>
        </Card>
    );
}
