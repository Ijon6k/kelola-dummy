"use client"

import * as React from "react"
import { FacilitiesTable } from "@/components/features/facilities/facilities-table"
import { ContentLayout } from "@/components/layout/dashboard/content-layout"
import { AddFacilityModal } from "@/components/features/facilities/add-facility-modal"

export default function FacilitiesPage() {
    const [isAddModalOpen, setIsAddModalOpen] = React.useState(false)

    return (
        <ContentLayout>
            <div className="flex flex-col w-full h-full">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-xl sm:text-2xl font-semibold mb-2">Your Waste Sources, All in One Place</h1>
                        <p className="text-gray-500 text-sm">Manage and monitor all your facilities location</p>
                    </div>
                    <button type="button" 
                        onClick={() => setIsAddModalOpen(true)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg text-sm font-medium transition-colors cursor-pointer self-start sm:self-auto"
                    >
                        <span>Add Facility</span>
                        <i className="fi fi-rr-building text-base flex items-center"></i>
                    </button>
                </div>

                <FacilitiesTable />
            </div>

            {isAddModalOpen && (
                <AddFacilityModal 
                    isOpen={isAddModalOpen} 
                    onClose={() => setIsAddModalOpen(false)} 
                />
            )}
        </ContentLayout>
    )
}
