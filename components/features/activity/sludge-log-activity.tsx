import * as React from "react"
import { cn } from "@/lib/utils"
import { StatusBadge } from "@/components/ui/status-badge"
import { DetailsButton } from "@/components/ui/details-button"

type ActivityStatus = "progress" | "completed" | "cancelled"

const mockActivityData: Array<{
  id: number
  sites: string
  provider: string
  sludgeType: string
  volume: string
  status: ActivityStatus
}> = [
  {
    id: 1,
    sites: "Cikarang",
    provider: "Pituku",
    sludgeType: "Hazardous (B3)",
    volume: "352 ton",
    status: "progress",
  },
  {
    id: 2,
    sites: "Cikarang",
    provider: "Pituku",
    sludgeType: "Hazardous (B3)",
    volume: "154 ton",
    status: "progress",
  },
  {
    id: 3,
    sites: "Cikarang",
    provider: "Pituku",
    sludgeType: "Hazardous (B3)",
    volume: "255 ton",
    status: "completed",
  },
  {
    id: 4,
    sites: "Cikarang",
    provider: "Pituku",
    sludgeType: "Hazardous (B3)",
    volume: "233 ton",
    status: "completed",
  },
  {
    id: 5,
    sites: "Cikarang",
    provider: "Pituku",
    sludgeType: "Hazardous (B3)",
    volume: "163 ton",
    status: "cancelled",
  },
  {
    id: 6,
    sites: "Cikarang",
    provider: "Pituku",
    sludgeType: "Hazardous (B3)",
    volume: "163 ton",
    status: "cancelled",
  },
  {
    id: 7,
    sites: "Cikarang",
    provider: "Pituku",
    sludgeType: "Hazardous (B3)",
    volume: "163 ton",
    status: "cancelled",
  },
  {
    id: 8,
    sites: "Cikarang",
    provider: "Pituku",
    sludgeType: "Hazardous (B3)",
    volume: "163 ton",
    status: "cancelled",
  },
]

export function SludgeLogActivity({ className }: { className?: string }) {
  const data = mockActivityData;

  return (
    <div className={cn("w-full bg-white", className)}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Recent Log Activity</h2>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <button type="button" className="flex items-center gap-2 hover:text-gray-900 transition-colors">
            <span>Filter Type</span>
            <i className="fi fi-rr-filter"></i>
          </button>
          <button type="button" className="flex items-center gap-2 hover:text-gray-900 transition-colors">
            <span>Sort By</span>
            <i className="fi fi-rr-app-sort"></i>
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-auto pb-4">
        <div className="max-h-[300px] overflow-y-auto pr-2
          [&::-webkit-scrollbar]:w-2
          [&::-webkit-scrollbar-track]:bg-gray-100
          [&::-webkit-scrollbar-thumb]:bg-gray-400
          [&::-webkit-scrollbar-thumb]:rounded-none
          [&::-webkit-scrollbar-thumb:hover]:bg-gray-500">
          <table className="w-full text-sm text-left border-separate border-spacing-0">
            <thead className="sticky top-0 z-10 bg-white">
              <tr className="[&_th]:px-4 [&_th]:py-3 [&_th]:font-medium [&_th]:text-gray-700 [&_th]:whitespace-nowrap [&_th]:border-y [&_th]:border-gray-200">
                <th className="border-l rounded-tl-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-[1.5px] h-4 bg-gray-200"></div>
                    <span>Sites</span>
                  </div>
                </th>
                <th>
                  <div className="flex items-center gap-3">
                    <div className="w-[1.5px] h-4 bg-gray-200"></div>
                    <span>Provider</span>
                  </div>
                </th>
                <th>
                  <div className="flex items-center gap-3">
                    <div className="w-[1.5px] h-4 bg-gray-200"></div>
                    <span>Sludge Type</span>
                  </div>
                </th>
                <th>
                  <div className="flex items-center gap-3">
                    <div className="w-[1.5px] h-4 bg-gray-200"></div>
                    <span>Volume</span>
                  </div>
                </th>
                <th>
                  <div className="flex items-center gap-3">
                    <div className="w-[1.5px] h-4 bg-gray-200"></div>
                    <span>Status</span>
                  </div>
                </th>
                <th className="border-r rounded-tr-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-[1.5px] h-4 bg-gray-200"></div>
                    <span>Action</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50/50">
                  <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-gray-100">{row.sites}</td>
                  <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-gray-100">{row.provider}</td>
                  <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-gray-100">{row.sludgeType}</td>
                  <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-gray-100">{row.volume}</td>
                  <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-gray-100">
                    <StatusBadge variant={row.status} />
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap border-b border-gray-100">
                    <DetailsButton href="#" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
