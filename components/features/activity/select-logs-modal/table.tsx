import * as React from "react"
import { Check, Loader2, SlidersHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/ui/empty-state"
import type { SelectedLog } from "./index"

interface SelectLogsTableProps {
    logs: SelectedLog[]
    selectedIds: (string | number)[]
    onToggleSelect: (id: string | number) => void
    isLoading: boolean
}

export function SelectLogsTable({ logs, selectedIds, onToggleSelect, isLoading }: SelectLogsTableProps) {
    const renderRowStatus = (status: string) => {
        if (status === "completed") {
            return (
                <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-[5px] text-xs font-medium border border-[#e2f8dd] bg-[#f2fcf1] text-[#1c9d02]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1c9d02] animate-pulse"></span>
                    Completed
                </div>
            )
        }
        if (status === "cancelled") {
            return (
                <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-[5px] text-xs font-medium border border-[#fbd5d5] bg-[#fef2f2] text-[#b40f0f]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#b40f0f]"></span>
                    Cancelled
                </div>
            )
        }
        return (
            <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-[5px] text-xs font-medium border border-[#f5dbfc] bg-[#faf0fd] text-[#9333ea]">
                <Loader2 className="w-3 h-3 animate-spin text-[#9333ea]" />
                On Progress
            </div>
        )
    }

    return (
        <div className="flex-1 overflow-y-auto min-h-[400px] max-h-[60vh]">
            <table className="w-full text-sm text-center border-collapse">
                <thead>
                    <tr className="bg-white [&_th]:py-4 [&_th]:font-bold [&_th]:text-black [&_th]:whitespace-nowrap [&_th]:border-y [&_th]:border-[#E5E7EB] [&_th]:text-[13px]">
                        <th className="pl-6">Sites Name</th>
                        <th>Pickup Date</th>
                        <th>Provider</th>
                        <th>Volume</th>
                        <th>Waste Type</th>
                        <th className="pr-6">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {isLoading ? (
                        Array.from({ length: 6 }).map((_, i) => (
                            <tr key={i} className="border-b border-[#E5E7EB]">
                                <td className="py-4 pl-6 flex justify-center"><Skeleton className="h-4 w-24" /></td>
                                <td className="py-4"><Skeleton className="h-4 w-20 mx-auto" /></td>
                                <td className="py-4"><Skeleton className="h-4 w-20 mx-auto" /></td>
                                <td className="py-4"><Skeleton className="h-4 w-16 mx-auto" /></td>
                                <td className="py-4"><Skeleton className="h-4 w-24 mx-auto" /></td>
                                <td className="py-4 pr-6 flex justify-center"><Skeleton className="h-8 w-24 rounded-full" /></td>
                            </tr>
                        ))
                    ) : logs.length === 0 ? (
                        <tr>
                            <td colSpan={6} className="py-12">
                                <EmptyState
                                    icon={<div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mx-auto mb-2"><SlidersHorizontal className="w-6 h-6" /></div>}
                                    title="No Activity Logged"
                                    description="No activity logs found for your category or query."
                                />
                            </td>
                        </tr>
                    ) : (
                        logs.map((row) => {
                            const isSelected = selectedIds.includes(row.id)
                            return (
                                <tr
                                    key={row.id}
                                    className={cn(
                                        "hover:bg-[#F9FAFB] transition-colors cursor-pointer border-b border-[#E5E7EB] group",
                                        isSelected ? "bg-blue-50/40 hover:bg-blue-50/50" : ""
                                    )}
                                    onClick={() => onToggleSelect(row.id)}
                                >
                                    <td className="py-4 pl-6 whitespace-nowrap text-sm font-medium text-[#374151]">
                                        <div className="flex items-center justify-center gap-2 relative">
                                            {isSelected && <Check className="w-3.5 h-3.5 text-blue-600 absolute -left-5" />}
                                            <span>{row.site}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 whitespace-nowrap text-sm text-[#374151]">{row.date}</td>
                                    <td className="py-4 whitespace-nowrap text-sm text-[#374151] font-medium">{row.vendor}</td>
                                    <td className="py-4 whitespace-nowrap text-sm text-[#374151]">{row.volume}</td>
                                    <td className="py-4 whitespace-nowrap text-sm text-[#374151]">{row.wasteType}</td>
                                    <td className="py-4 pr-6 whitespace-nowrap flex justify-center">
                                        {renderRowStatus(row.status)}
                                    </td>
                                </tr>
                            )
                        })
                    )}
                </tbody>
            </table>
        </div>
    )
}
