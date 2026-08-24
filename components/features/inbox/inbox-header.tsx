import * as React from "react"
import { Search, SlidersHorizontal } from "lucide-react"

export function InboxHeader() {
    return (
        <div className="flex items-center justify-between mb-8">
            {/* Search Bar matching Figma specs */}
            <div className="flex items-center gap-2 px-5 py-2.5 bg-white border border-[#D9D9D9] rounded-lg w-[361px] h-[42px]">
                <Search className="w-4 h-4 text-gray-400 shrink-0" />
                <input
                    aria-label="Search inbox"
                    type="text"
                    placeholder="Search..."
                    className="w-full text-sm text-black focus:outline-none bg-transparent placeholder:text-gray-400"
                />
            </div>

            {/* Filter Button matching Figma specs */}
            <button type="button" className="flex flex-row items-center justify-center gap-2 px-3 py-2.5 bg-[#F0F0F0] rounded-lg w-[145px] h-[42px] hover:bg-[#E5E5E5] transition-colors">
                <span className="text-sm font-medium text-black">Filter by</span>
                <SlidersHorizontal className="w-4 h-4 text-black" />
            </button>
        </div>
    )
}
