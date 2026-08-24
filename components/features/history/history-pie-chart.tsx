"use client"

import * as React from "react"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

export interface HistoryPieChartData {
  name: string
  value: number
  color: string
}

interface HistoryPieChartProps {
  data: HistoryPieChartData[]
}

interface PieLabelProps {
  cx?: number
  cy?: number
  midAngle?: number
  innerRadius?: number
  outerRadius?: number
  value?: number
}

const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, value }: PieLabelProps) => {
  if (
    typeof cx !== "number" ||
    typeof cy !== "number" ||
    typeof midAngle !== "number" ||
    typeof innerRadius !== "number" ||
    typeof outerRadius !== "number" ||
    typeof value !== "number"
  ) {
    return null
  }

  const RADIAN = Math.PI / 180;
  // Position the label slightly outside the center of the slice
  const radius = innerRadius + (outerRadius - innerRadius) * 0.7;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  // Use a heuristic for total value to not render small slices or overlap
  return (
    <g>
      <rect x={x - 35} y={y - 12} width={70} height={24} rx={12} fill="white" stroke="#e5e7eb" strokeWidth={1} />
      <text x={x} y={y} fill="#111827" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight="600">
        {value} ton
      </text>
    </g>
  );
};

export function HistoryPieChart({ data }: HistoryPieChartProps) {
  const total = React.useMemo(() => data.reduce((acc, curr) => acc + curr.value, 0), [data]);

  return (
    <div className="flex flex-row items-center justify-between w-full p-4 bg-neutral-2 ">
      {/* Chart Area */}
      <div className="w-48 h-48 -ml-6 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              stroke="#ffffff"
              strokeWidth={2}
              labelLine={false}
              label={renderCustomizedLabel}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend Area */}
      <div className="flex flex-col gap-3 pr-2">
        {data.map((item, i) => {
          const percentage = total > 0 ? Math.round((item.value / total) * 100) : 0;
          return (
            <div key={i} className="flex items-center gap-3">
              {/* Added Arrow line connector as in office design optionally hidden in mobile */}
              <div className="flex-1 border-t border-gray-200 w-8 hidden sm:block"></div>

              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-xs sm:text-sm font-medium text-gray-800">
                  {item.name} {percentage}%
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
