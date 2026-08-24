"use client"
import * as React from "react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { ReusableDropdown } from "@/components/ui/reusable-dropdown"

import { useUserPlan } from "@/hooks/use-user-plan"
import Link from "next/link"
import { FacilityDetailModal } from "./facility-detail-modal"
import { useFacilities } from "@/lib/api/queries"
import { ApiFacility } from "@/lib/api/types"

export function FacilitiesTable({ className }: { className?: string }) {
    const { canSeeFullDetails, isStarter } = useUserPlan()
    const [searchQuery, setSearchQuery] = React.useState("")
    const [typeFilter, setTypeFilter] = React.useState<string | null>(null)
    const [isDetailModalOpen, setIsDetailModalOpen] = React.useState(false)
    const [selectedFacilityId, setSelectedFacilityId] = React.useState<number | null>(null)
    const [selectedFacilityName, setSelectedFacilityName] = React.useState("")
    const [areaFilter, setAreaFilter] = React.useState<{ province?: string } | null>(null)

    const { data: facilitiesResponse, isLoading: loading, error: queryError } = useFacilities();

    const facilities = facilitiesResponse?.data || [];
    const error = queryError ? (queryError as Error).message : null;

    const typeDropdownItems = [
        { label: "All Types", onClick: () => setTypeFilter(null) },
        { label: "Factory", onClick: () => setTypeFilter("Factory") },
        { label: "Office", onClick: () => setTypeFilter("Office") }
    ];

    const areaDropdownItems = [
        { label: "All Areas", onClick: () => setAreaFilter(null) },
        {
            label: "Province",
            items: [
                { label: "Jakarta", onClick: () => setAreaFilter({ province: "Jakarta" }) },
                { label: "Bekasi", onClick: () => setAreaFilter({ province: "Bekasi" }) },
                { label: "Tangerang", onClick: () => setAreaFilter({ province: "Tangerang" }) },
                { label: "Bandung", onClick: () => setAreaFilter({ province: "Bandung" }) },
            ]
        }
    ];

    let filteredData = facilities;

    if (searchQuery) {
        filteredData = filteredData.filter(item =>
            item.site_name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    if (typeFilter) {
        filteredData = filteredData.filter(item => item.facility_type?.toLowerCase() === typeFilter.toLowerCase());
    }

    if (areaFilter?.province) {
        filteredData = filteredData.filter(item => item.province === areaFilter.province);
    }

    // Limit to 2 items for starter plan
    if (isStarter) {
        filteredData = filteredData.slice(0, 2);
    }

    const renderTypePill = (type: string) => {
        if (type?.toLowerCase() === "factory") {
            return (
                <span className="inline-flex items-center justify-center w-24 px-4 py-1 rounded-full text-sm font-regular bg-[#F5E6FE] text-[#A855F7]">
                    Factory
                </span>
            )
        }
        return (
            <span className="inline-flex items-center justify-center w-24 px-4 py-1 rounded-full text-sm font-regular bg-[#E6F4FE] text-[#3B82F6]">
                Office
            </span>
        )
    }

    return (
        <div className={cn("w-full", className)}>
            <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
                <div className="relative w-full sm:w-[400px]">
                    <i className="fi fi-rr-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input
                        aria-label="Search facilities"
                        type="text"
                        placeholder="Search Facilities"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-[var(--neutral-5)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--neutral-5)]/20"
                    />
                </div>

                <div className="flex items-center gap-6 w-full sm:w-auto">
                    <ReusableDropdown
                        trigger={
                            <button type="button" className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors cursor-pointer">
                                <span>Facility Type</span>
                                <i className="fi fi-rr-angle-small-down text-xs"></i>
                            </button>
                        }
                        items={typeDropdownItems}
                        className="w-40 bg-white"
                    />

                    <ReusableDropdown
                        trigger={
                            <button type="button" className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors cursor-pointer">
                                <span>Filter Area</span>
                                <i className="fi fi-rr-angle-small-down text-xs"></i>
                            </button>
                        }
                        items={areaDropdownItems}
                        className="w-48 bg-white"
                    />
                </div>
            </div>

            <section className="bg-white rounded-lg border border-[var(--neutral-5)] p-2 sm:p-6">
                <div className="w-full overflow-x-auto">
                    <div className="overflow-y-auto pr-2 max-h-[70vh] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-400 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-thumb:hover]:bg-gray-500">
                        <table className="w-full text-mp text-left border-separate border-spacing-0">
                            <thead className="sticky top-0 z-10 bg-white">
                                <tr className="[&_th]:px-4 [&_th]:py-3 [&_th]:font-medium [&_th]:text-gray-700 [&_th]:whitespace-nowrap [&_th]:border-y [&_th]:border-[var(--neutral-5)]">
                                    <th className="border-l rounded-tl-lg">
                                        <div className="flex items-center gap-3">
                                            <div className="w-[1.5px] h-4 bg-gray-200"></div>
                                            <span>Site Name</span>
                                        </div>
                                    </th>
                                    <th>
                                        <div className="flex items-center gap-3">
                                            <div className="w-[1.5px] h-4 bg-gray-200"></div>
                                            <span>Province</span>
                                        </div>
                                    </th>
                                    <th>
                                        <div className="flex items-center gap-3">
                                            <div className="w-[1.5px] h-4 bg-gray-200"></div>
                                            <span>Location</span>
                                        </div>
                                    </th>
                                    <th>
                                        <div className="flex items-center gap-3">
                                            <div className="w-[1.5px] h-4 bg-gray-200"></div>
                                            <span>Facility Type</span>
                                        </div>
                                    </th>
                                    <th>
                                        <div className="flex items-center gap-3">
                                            <div className="w-[1.5px] h-4 bg-gray-200"></div>
                                            <span>PIC</span>
                                        </div>
                                    </th>
                                    <th className={cn(!canSeeFullDetails && "border-r rounded-tr-lg")}>
                                        <div className="flex items-center gap-3">
                                            <div className="w-[1.5px] h-4 bg-gray-200"></div>
                                            <span>Status</span>
                                        </div>
                                    </th>
                                    {canSeeFullDetails && (
                                        <>
                                            <th>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-[1.5px] h-4 bg-gray-200"></div>
                                                    <span>Contribution</span>
                                                </div>
                                            </th>
                                            <th className="border-r rounded-tr-lg">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-[1.5px] h-4 bg-gray-200"></div>
                                                    <span>Action</span>
                                                </div>
                                            </th>
                                        </>
                                    )}
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan={canSeeFullDetails ? 8 : 6} className="text-center py-8 text-gray-500">
                                            Loading facilities...
                                        </td>
                                    </tr>
                                ) : error ? (
                                    <tr>
                                        <td colSpan={canSeeFullDetails ? 8 : 6} className="text-center py-8 text-red-500">
                                            {error}
                                        </td>
                                    </tr>
                                ) : filteredData.length === 0 ? (
                                    <tr>
                                        <td colSpan={canSeeFullDetails ? 8 : 6} className="text-center py-8 text-gray-500">
                                            No facilities found.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredData.map((row) => (
                                        <tr key={row.id} className="hover:bg-gray-50/50">
                                            <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)]">
                                                <span className="truncate max-w-[150px] inline-block" title={row.site_name}>
                                                    {row.site_name.length > 18 ? row.site_name.substring(0, 18) + "..." : row.site_name}
                                                </span>
                                            </td>
                                            <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)]">{row.province}</td>
                                            <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)]">{row.location}</td>
                                            <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)]">
                                                {renderTypePill(row.facility_type)}
                                            </td>
                                            <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)]">

                                                <TooltipProvider delayDuration={100}>
                                                    <AvatarGroup>
                                                         {[row.pic_site, row.pic_vendor].filter(Boolean).map((pic, i) => (
                                                             <Tooltip key={i}>
                                                                 <TooltipTrigger asChild>
                                                                     <Avatar className={i === 0 ? "bg-purple-700 text-white cursor-pointer hover:ring-2 hover:ring-purple-400" : "bg-blue-700 text-white cursor-pointer hover:ring-2 hover:ring-blue-400"}>
                                                                         <AvatarFallback className="bg-transparent text-white font-medium text-xs">
                                                                             {pic?.name ? pic.name.charAt(0).toUpperCase() : "-"}
                                                                         </AvatarFallback>
                                                                     </Avatar>
                                                                 </TooltipTrigger>
                                                                 <TooltipContent className="flex flex-col gap-1 px-3 py-2">
                                                                     <p className="font-semibold">{pic?.name}</p>
                                                                     <p className="text-xs opacity-90">{pic?.email}</p>
                                                                     <p className="text-[10px] mt-1 opacity-70 uppercase tracking-wider">{i === 0 ? "Site PIC" : "Vendor PIC"}</p>
                                                                 </TooltipContent>
                                                             </Tooltip>
                                                         ))}
                                                         {(!row.pic_site && !row.pic_vendor) && (
                                                            <span className="text-xs text-gray-400">No PIC</span>
                                                        )}
                                                    </AvatarGroup>
                                                </TooltipProvider>
                                            </td>
                                            <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)]">
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-2 h-2 rounded-full ${row.status ? 'bg-green-400' : 'bg-red-400'}`}></div>
                                                    <span className="text-gray-700">{row.status ? "Active" : "Inactive"}</span>
                                                </div>
                                            </td>
                                            {canSeeFullDetails && (
                                                <>
                                                    <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)]">{row.contribution ? `${row.contribution} Ton` : '-'}</td>
                                                    <td className="px-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)]">
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setSelectedFacilityId(row.id)
                                                                setSelectedFacilityName(row.site_name)
                                                                setIsDetailModalOpen(true)
                                                            }}
                                                            className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors cursor-pointer bg-transparent border-0"
                                                        >
                                                            View Detail
                                                            <i className="fi fi-rr-info text-gray-900"></i>
                                                        </button>
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {isDetailModalOpen && selectedFacilityId !== null && (
                <FacilityDetailModal
                    isOpen={isDetailModalOpen}
                    onClose={() => {
                        setIsDetailModalOpen(false)
                        setSelectedFacilityId(null)
                    }}
                    facilityId={selectedFacilityId}
                    facilityName={selectedFacilityName}
                />
            )}
        </div>
    )
}
