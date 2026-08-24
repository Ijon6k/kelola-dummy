"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useFacilityContributors } from "@/lib/api/queries"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/ui/empty-state"
import * as React from "react"

const defaultChartData = [
  { facility: "N/A", office: 0, factory: 0 },
]

const chartConfig = {
  office: {
    label: "Office",
    color: "#64B5F6",
  },
  factory: {
    label: "Factory",
    color: "#CB30E0",
  },
} satisfies ChartConfig

export function FacilityContributorsChart() {
  const { data: apiData, isLoading } = useFacilityContributors();
  
  const hasData = !!(apiData && apiData.data && apiData.data.length > 0);

  const chartData = React.useMemo(() => {
    if (!apiData?.data) return defaultChartData;
    return apiData.data.map(item => ({
      facility: item.site_name,
      office: item.facility_type?.toLowerCase() === "office" ? item.total_volume : 0,
      factory: item.facility_type?.toLowerCase() === "factory" ? item.total_volume : 0
    }));
  }, [apiData]);

  return (
    <div className="w-full border border-[var(--neutral-5)] rounded-lg p-6 bg-white shadow-sm mt-6">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-base font-medium text-black">Top Facility Contributors</h3>
      </div>
      {isLoading ? (
        <Skeleton className="h-[280px] w-full rounded-lg" />
      ) : !hasData ? (
        <EmptyState
          title="No Contributor Data Available"
          description="Leaderboard of top facilities contribution will be shown here once tracking starts."
          className="h-[280px] min-h-[280px]"
        />
      ) : (
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
        <BarChart
          accessibilityLayer
          data={chartData}
          layout="vertical"
          margin={{
            left: 10,
            right: 10,
            top: 0,
            bottom: 0,
          }}
        >
          <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            type="number"
            tickLine={false}
            axisLine={{ stroke: '#e5e7eb', strokeWidth: 1 }}
            tickMargin={5}
            domain={[0, 5000]}
            ticks={[0, 1000, 2000, 3000, 4000, 5000]}
            tick={{ fill: 'var(--neutral-9)', fontSize: 14, fontWeight: 500 }}
          />
          <YAxis
            dataKey="facility"
            type="category"
            tickLine={false}
            axisLine={{ stroke: '#e5e7eb', strokeWidth: 1 }}
            tickMargin={10}
            width={120}
            tick={{ fill: 'var(--neutral-9)', fontSize: 14, fontWeight: 500 }}
            tickFormatter={(value) => (value && value.length > 15) ? `${value.substring(0, 12)}...` : value}
          />
          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
          <ChartLegend
            content={<ChartLegendContent />}
            verticalAlign="top"
            align="right"
            wrapperStyle={{ top: -40 }}
          />
          <Bar
            dataKey="office"
            stackId="a"
            fill="var(--color-office)"
            radius={[0, 4, 4, 0]}
            barSize={15}
          />
          <Bar
            dataKey="factory"
            stackId="a"
            fill="var(--color-factory)"
            radius={[0, 4, 4, 0]}
            barSize={15}
          />
        </BarChart>
      </ChartContainer>
      )}
    </div>
  )
}
