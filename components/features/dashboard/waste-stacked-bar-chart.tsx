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
import { useMonthlyWasteGeneration } from "@/lib/api/queries"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/ui/empty-state"

const defaultChartData = [
  { month: "Jan", domestic: 0, industrial: 0 },
]

const chartConfig = {
  industrial: {
    label: "Industrial",
    color: "#e57373c9",
  },
  domestic: {
    label: "Domestic",
    color: "#3da650b9",
  },

} satisfies ChartConfig

export function WasteStackedBarChart() {
  const { data: apiData, isLoading } = useMonthlyWasteGeneration();
  const chartData = apiData || defaultChartData;

  const hasData = !!(apiData && apiData.length > 0 && apiData.some(d => d.domestic > 0 || d.industrial > 0));

  return (
    <div className="w-full border border-[var(--neutral-5)] rounded-lg p-6  bg-white">
      <div className="mb-4">
        <h3 className="text-base font-medium text-black">Monthly Waste Generation</h3>
        <p className="text-sm text-[var(--neutral-7)]">Monthly waste volume tracking</p>
      </div>
      {isLoading ? (
        <Skeleton className="h-[280px] w-full rounded-lg" />
      ) : !hasData ? (
        <EmptyState
          title="No Monthly Data Available"
          description="Monthly waste volume tracking will appear once data is collected."
          className="h-[280px] min-h-[280px]"
        />
      ) : (
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
        <BarChart accessibilityLayer data={chartData} margin={{ left: -10, right: 10, top: 10, bottom: 0 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={{ stroke: '#e5e7eb', strokeWidth: 1 }}
            tick={{ fill: 'var(--neutral-7)', fontSize: 12 }}
          />
          <YAxis
            tickLine={false}
            axisLine={{ stroke: '#e5e7eb', strokeWidth: 1 }}
            tickMargin={10}
            tickFormatter={(value) => `${value}`}
            width={45}
            tick={{ fill: 'var(--neutral-7)', fontSize: 12 }}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} verticalAlign="bottom" />
          <Bar
            dataKey="domestic"
            stackId="a"
            fill="var(--color-domestic)"
            radius={[0, 0, 4, 4]}
            maxBarSize={40}
          />
          <Bar
            dataKey="industrial"
            stackId="a"
            fill="var(--color-industrial)"
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          />
        </BarChart>
      </ChartContainer>
      )}
    </div>
  )
}
