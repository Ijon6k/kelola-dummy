import * as React from "react"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { cn } from "@/lib/utils"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface SelectLogsHeaderProps {
    searchQuery: string
    setSearchQuery: (query: string) => void
    wasteCategory: "sludge" | "domestic"
    onFilterChange: (category: "sludge" | "domestic") => void
    onClose: () => void
}

export function SelectLogsHeader({
    searchQuery,
    setSearchQuery,
    wasteCategory,
    onFilterChange,
    onClose,
}: SelectLogsHeaderProps) {
    return (
        <div className="flex flex-col sm:flex-row items-center justify-between px-6 pt-6 pb-4 gap-4">
            <div className="w-full sm:w-1/3 flex justify-start">
                <h2 className="text-xl font-bold text-black font-archivo shrink-0">Select Activity Log</h2>
            </div>
            
            <div className="w-full sm:w-1/3 flex justify-center">
                {/* Search Input */}
                <div className="relative w-full max-w-[400px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        aria-label="Search activity logs"
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 border border-[#E5E7EB] rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-300 bg-white placeholder:text-gray-400"
                    />
                </div>
            </div>

            <div className="w-full sm:w-1/3 flex items-center justify-end gap-3">
                {/* Filter Button */}
                <DropdownMenu>
                    <DropdownMenuTrigger className="flex items-center justify-center gap-2 px-4 py-2 bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-lg text-sm font-semibold text-black transition-colors shrink-0">
                        <span>Filter by</span>
                        <SlidersHorizontal className="w-3.5 h-3.5 text-black" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 bg-white">
                        <DropdownMenuItem onClick={() => onFilterChange("sludge")} className={cn("cursor-pointer text-sm text-black font-medium", wasteCategory === "sludge" && "bg-gray-100")}>
                            Sludge Waste Only
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onFilterChange("domestic")} className={cn("cursor-pointer text-sm text-black font-medium", wasteCategory === "domestic" && "bg-gray-100")}>
                            Domestic Waste Only
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* Close Icon */}
                <button type="button"
                    onClick={onClose}
                    className="p-1.5 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-700 sm:block hidden ml-2"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
        </div>
    )
}
