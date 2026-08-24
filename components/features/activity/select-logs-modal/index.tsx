"use client"

import * as React from "react"
import { SelectLogsHeader } from "./header"
import { SelectLogsTable } from "./table"
import { SelectLogsFooter } from "./footer"
import { useActivityLogs } from "@/lib/api/queries"

export interface SelectedLog {
    id: string | number
    site: string
    date: string
    vendor: string
    wasteType: string
    volume: string
    status: string
}

interface SelectLogsModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: (selected: SelectedLog[]) => void
    initialSelectedIds?: (string | number)[]
}

export function SelectLogsModal({ isOpen, onClose, onConfirm, initialSelectedIds = [] }: SelectLogsModalProps) {
    const [wasteCategory, setWasteCategory] = React.useState<"sludge" | "domestic">("sludge")
    const [searchQuery, setSearchQuery] = React.useState("")
    const [selectedIds, setSelectedIds] = React.useState<(string | number)[]>(initialSelectedIds)

    const { data: activityLogs, isLoading } = useActivityLogs()

    // Sync selected IDs when modal opens
    React.useEffect(() => {
        if (isOpen) {
            setSelectedIds(initialSelectedIds)
        }
    }, [isOpen, initialSelectedIds])

    const mappedLogs: SelectedLog[] = React.useMemo(() => {
        if (!activityLogs) return []
        return activityLogs.map(log => ({
            id: log.id,
            site: log.site,
            date: log.date,
            vendor: log.vendor,
            wasteType: log.wasteType,
            volume: `${log.volume} ${log.unit}`,
            status: log.status.toLowerCase(),
        }))
    }, [activityLogs])

    const filteredLogs = React.useMemo(() => {
        // Only show completed logs
        let logs = mappedLogs.filter(log => log.status === "completed")

        if (searchQuery) {
            const query = searchQuery.toLowerCase()
            logs = logs.filter(item =>
                item.site.toLowerCase().includes(query) ||
                item.vendor.toLowerCase().includes(query) ||
                item.wasteType.toLowerCase().includes(query)
            )
        }
        
        return logs
    }, [mappedLogs, searchQuery])

    const toggleSelectRow = (id: string | number) => {
        if (selectedIds.includes(id)) {
            setSelectedIds(selectedIds.filter(item => item !== id))
        } else {
            setSelectedIds([...selectedIds, id])
        }
    }

    const handleConfirm = () => {
        const selectedLogs = mappedLogs.filter(log => selectedIds.includes(log.id))
        onConfirm(selectedLogs)
        onClose()
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-[12px] w-full max-w-[1000px] max-h-[85vh] overflow-hidden flex flex-col shadow-xl animate-in zoom-in-95 duration-200">
                <SelectLogsHeader 
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    wasteCategory={wasteCategory}
                    onFilterChange={(cat) => {
                        setWasteCategory(cat)
                        setSearchQuery("")
                    }}
                    onClose={onClose}
                />

                <SelectLogsTable 
                    logs={filteredLogs}
                    selectedIds={selectedIds}
                    onToggleSelect={toggleSelectRow}
                    isLoading={isLoading}
                />

                <SelectLogsFooter 
                    selectedCount={selectedIds.length}
                    onClose={onClose}
                    onConfirm={handleConfirm}
                />
            </div>
        </div>
    )
}

