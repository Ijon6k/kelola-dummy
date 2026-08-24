"use client"
import * as React from "react"
import { cn } from "@/lib/utils"
import { StatusBadge } from "@/components/ui/status-badge"
import { DetailsButton } from "@/components/ui/details-button"
import { ReusableDropdown } from "@/components/ui/reusable-dropdown"
import { useActivityLogs } from "@/lib/api/queries"
import { formatDate } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/ui/empty-state"

// Define the interface for API integration readiness
export interface ActivityLogEntry {
    id: string | number;
    sites: string;
    logDate: string;
    provider: string;
    type: string;
    volume: string;
    status: "progress" | "completed" | "cancelled";
}

interface ActivityLogTableProps {
    className?: string;
    initialData?: ActivityLogEntry[];
    variant?: "default" | "dashboard";
    defaultCategory?: "sludge" | "domestic";
}

export function ActivityLogTable({ className, initialData, variant = "default", defaultCategory = "sludge" }: ActivityLogTableProps) {
    const [wasteCategory, setWasteCategory] = React.useState<"sludge" | "domestic">(defaultCategory)
    const [wasteTypeFilter, setWasteTypeFilter] = React.useState<string | null>(null)
    const [searchQuery, setSearchQuery] = React.useState("")
    const [sortBy, setSortBy] = React.useState<"waktu" | "volume" | null>(null)
    const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("desc")

    const filterDropdownItems = [
        {
            label: "Sludge Waste",
            items: [
                { label: "Hazardous (B3)", onClick: () => handleFilter("sludge", "Hazardous (B3)") },
                { label: "Non Hazardous", onClick: () => handleFilter("sludge", "Non Hazardous") }
            ]
        },
        { label: "Domestic Waste", onClick: () => handleFilter("domestic") }
    ];

    const sortDropdownItems = [
        { label: "Date (Newest)", onClick: () => { setSortBy("waktu"); setSortOrder("desc"); } },
        { label: "Date (Oldest)", onClick: () => { setSortBy("waktu"); setSortOrder("asc"); } },
        { label: "Volume (Highest)", onClick: () => { setSortBy("volume"); setSortOrder("desc"); } },
        { label: "Volume (Lowest)", onClick: () => { setSortBy("volume"); setSortOrder("asc"); } }
    ];

    const filterTypeDropdownItems = wasteCategory === "sludge" ? [
        { label: "Hazardous (B3)", onClick: () => handleFilter("sludge", "Hazardous (B3)") },
        { label: "Non Hazardous", onClick: () => handleFilter("sludge", "Non Hazardous") },
        { label: "All Sludge", onClick: () => handleFilter("sludge", null) }
    ] : [
        { label: "Organic", onClick: () => handleFilter("domestic", "Organic Waste Managed") },
        { label: "Recyclable", onClick: () => handleFilter("domestic", "Recyclable Waste Managed") },
        { label: "Residual", onClick: () => handleFilter("domestic", "Total Residual Waste") },
        { label: "All Domestic", onClick: () => handleFilter("domestic", null) }
    ];

    const mappedWasteType = React.useMemo(() => {
        // Since the user's db.json uses the full strings like "Hazardous (B3)", 
        // we should send those directly to json-server.
        return wasteTypeFilter;
    }, [wasteTypeFilter]);

    const { data: fetchedData, isLoading } = useActivityLogs(
        wasteCategory === "sludge" ? "SLUDGE" : "DOMESTIC",
        mappedWasteType
    );

    const handleFilter = (category: "sludge" | "domestic", type?: string | null) => {
        setWasteCategory(category)
        if (type) setWasteTypeFilter(type)
        else setWasteTypeFilter(null)
    }

    // Map fetched API data to the component's expected format
    const apiData: ActivityLogEntry[] = React.useMemo(() => {
        if (!fetchedData) return [];

        const sorted = [...fetchedData];
        if (sortBy === "waktu") {
            sorted.sort((a, b) => {
                const dateA = new Date(a.date).getTime();
                const dateB = new Date(b.date).getTime();
                return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
            });
        } else if (sortBy === "volume") {
            sorted.sort((a, b) => {
                return sortOrder === "asc" ? a.volume - b.volume : b.volume - a.volume;
            });
        }

        return sorted.map(log => ({
            id: log.id,
            sites: log.site,
            logDate: formatDate(log.date),
            provider: log.vendor,
            type: log.wasteType,
            volume: `${log.volume} ${log.unit}`,
            status: log.status === "ON_PROGRESS" ? "progress" : log.status === "COMPLETED" ? "completed" : "cancelled",
        }))
    }, [fetchedData, sortBy, sortOrder]);

    let data = initialData || apiData;

    // Apply local search filtering if needed
    if (searchQuery) {
        data = data.filter(item =>
            item.sites.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.type.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    return (
        <div className={cn("w-full", className)}>
            {variant === "default" ? (
                <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
                    <div className="relative w-full sm:w-[300px]">
                        <i className="fi fi-rr-search absolute left-3 top-1/2 -translate-y-1/2 text-[var(--neutral-7)]"></i>
                        <input
                            aria-label="Search activity logs"
                            type="text"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-[var(--neutral-5)] rounded-lg text-sm text-black focus:outline-none focus:ring-2 focus:ring-[var(--neutral-5)]/20"
                        />
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <ReusableDropdown
                            trigger={
                                <button type="button" className="flex items-center justify-center gap-2 px-4 py-2 bg-[var(--neutral-4)] rounded-lg text-sm font-medium text-black hover:opacity-90 transition-opacity w-full sm:w-auto cursor-pointer">
                                    <span>Filter</span>
                                    <i className="fi fi-rr-angle-small-down mt-1"></i>
                                </button>
                            }
                            items={filterDropdownItems}
                            className="w-48 bg-white"
                        />

                        <ReusableDropdown
                            trigger={
                                <button type="button" className="flex items-center justify-center gap-2 px-4 py-2 bg-[var(--neutral-4)] rounded-lg text-sm font-medium text-black hover:opacity-90 transition-opacity w-full sm:w-auto cursor-pointer">
                                    <span>Sort</span>
                                    <i className="fi fi-rr-apps-sort flex items-center"></i>
                                </button>
                            }
                            items={sortDropdownItems}
                            className="w-48 bg-white"
                        />
                    </div>
                </div>
            ) : (
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-medium text-black">Recent Log Activity</h2>
                    <div className="flex items-center gap-8">
                        <ReusableDropdown
                            trigger={
                                <button type="button" className="flex items-center gap-2 text-base font-medium text-black hover:opacity-70 transition-opacity cursor-pointer">
                                    <span>Filter Type</span>
                                    <i className="fi fi-rr-apps-sort flex items-center"></i>
                                </button>
                            }
                            items={filterTypeDropdownItems}
                            className="w-48 bg-white"
                        />

                        <ReusableDropdown
                            trigger={
                                <button type="button" className="flex items-center gap-2 text-base font-medium text-black hover:opacity-70 transition-opacity cursor-pointer">
                                    <span>Sort By</span>
                                    <i className="fi fi-rr-apps-sort flex items-center"></i>
                                </button>
                            }
                            items={sortDropdownItems}
                            className="w-48 bg-white"
                        />
                    </div>
                </div>
            )}

            <section className={cn(
                "bg-white",
                variant === "default" ? "rounded-lg border border-[var(--neutral-5)] p-6" : ""
            )}>
                <div className="w-full overflow-x-auto">
                    <div className={cn(
                        "overflow-y-auto pr-2",
                        variant === "default" ? "max-h-[70vh]" : "max-h-[300px]",
                        "[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-400 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-thumb:hover]:bg-gray-500"
                    )}>
                        <table className="w-full text-sm text-left border-separate border-spacing-0">
                            <thead className="sticky top-0 z-10 bg-white">
                                <tr className="[&_th]:px-4 [&_th]:py-3 [&_th]:font-medium [&_th]:text-black [&_th]:whitespace-nowrap [&_th]:border-y [&_th]:border-[var(--neutral-5)] [&_th]:text-sm">
                                    <th className="border-l rounded-tl-lg">
                                        <div className="flex items-center gap-3">
                                            <div className="w-[1.5px] h-4 bg-gray-200"></div>
                                            <span>Sites</span>
                                        </div>
                                    </th>
                                    {variant === "default" && (
                                        <th>
                                            <div className="flex items-center gap-3">
                                                <div className="w-[1.5px] h-4 bg-gray-200"></div>
                                                <span>Log Dates</span>
                                            </div>
                                        </th>
                                    )}
                                    <th>
                                        <div className="flex items-center gap-3">
                                            <div className="w-[1.5px] h-4 bg-gray-200"></div>
                                            <span>Provider</span>
                                        </div>
                                    </th>
                                    <th>
                                        <div className="flex items-center gap-3">
                                            <div className="w-[1.5px] h-4 bg-gray-200"></div>
                                            <span>{wasteCategory === "sludge" ? "Sludge Type" : "Waste Type"}</span>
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
                                {isLoading ? (
                                    Array.from({ length: 5 }).map((_, i) => (
                                        <tr key={i}>
                                            <td className="px-4 py-4 border-b border-[var(--neutral-5)]"><Skeleton className="h-4 w-24" /></td>
                                            {variant === "default" && (
                                                <td className="px-4 py-4 border-b border-[var(--neutral-5)]"><Skeleton className="h-4 w-24" /></td>
                                            )}
                                            <td className="px-4 py-4 border-b border-[var(--neutral-5)]"><Skeleton className="h-4 w-32" /></td>
                                            <td className="px-4 py-4 border-b border-[var(--neutral-5)]"><Skeleton className="h-4 w-20" /></td>
                                            <td className="px-4 py-4 border-b border-[var(--neutral-5)]"><Skeleton className="h-4 w-24" /></td>
                                            <td className="px-4 py-4 border-b border-[var(--neutral-5)]"><Skeleton className="h-8 w-24 rounded-full" /></td>
                                            <td className="px-4 py-4 border-b border-[var(--neutral-5)]"><Skeleton className="h-8 w-8 rounded-full" /></td>
                                        </tr>
                                    ))
                                ) : data.length === 0 ? (
                                    <tr>
                                        <td colSpan={variant === "default" ? 7 : 6} className="py-12">
                                            <EmptyState
                                                icon={
                                                    <img
                                                        src="https://placehold.co/200x200/eff6ff/3b82f6?text=Illustration"
                                                        alt="Empty Illustration"
                                                        className={variant === "dashboard" ? "w-16 h-16 rounded-full object-cover" : "w-32 h-32 object-contain"}
                                                    />
                                                }
                                                title={variant === "dashboard" ? "No Data Available" : "No Activity Logged Yet"}
                                                description={variant === "dashboard"
                                                    ? "Data will appear here once activity has been recorded"
                                                    : "Waste management activities will appear here once a service has been scheduled and initiated"}
                                            />
                                        </td>
                                    </tr>
                                ) : (
                                    data.map((row) => (
                                        <tr key={row.id} className="hover:bg-gray-50/50">
                                            <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)] text-sm font-normal text-black">{row.sites}</td>
                                            {variant === "default" && (
                                                <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)] text-sm font-normal text-black">{row.logDate}</td>
                                            )}
                                            <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)] text-sm font-normal text-black">{row.provider}</td>
                                            <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)] text-sm font-normal text-black">
                                                {/* Show dynamic type for demo purposes if a filter is active */}
                                                {wasteCategory === "domestic" && wasteTypeFilter ? wasteTypeFilter : row.type}
                                            </td>
                                            <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)] text-sm font-normal text-black">{row.volume}</td>
                                            <td className="px-4 pl-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)]">
                                                <StatusBadge variant={row.status} />
                                            </td>
                                            <td className="px-4 py-4 whitespace-nowrap border-b border-[var(--neutral-5)]">
                                                <DetailsButton href={`/operations/activity-log/details/${row.id}`} />
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </div>
    )
}
