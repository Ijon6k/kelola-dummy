"use client"

import * as React from "react"
import { X } from "lucide-react"
import { GreetingBanner } from "@/components/features/dashboard/greeting-banner"
import SummaryCard from "@/components/features/dashboard/summary-card"
import dynamic from "next/dynamic"
import { Skeleton } from "@/components/ui/skeleton"
import { useFacilityDetail } from "@/lib/api/queries"

const SludgeTrendChart = dynamic(() => import("@/components/features/dashboard/sludge-trend-chart").then(mod => mod.SludgeTrendChart), {
    ssr: false,
    loading: () => <Skeleton className="h-[400px] w-full rounded-lg" />
});

interface FacilityDetailModalProps {
    isOpen: boolean
    onClose: () => void
    facilityId: number
    facilityName: string
}

export function FacilityDetailModal({ isOpen, onClose, facilityId, facilityName }: FacilityDetailModalProps) {
    const { data: facilityDetail, isLoading } = useFacilityDetail(facilityId, isOpen);

    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "unset"
        }
        return () => {
            document.body.style.overflow = "unset"
        }
    }, [isOpen])

    if (!isOpen) return null

    const summaryData = {
        totalSludgeB3: facilityDetail?.data?.totalSludgeB3 ?? 0,
        totalSludgeNonB3: facilityDetail?.data?.totalSludgeNonB3 ?? 0,
        landfillDiversion: facilityDetail?.data?.landfillDiversion ?? 0
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-md w-full max-w-[1156px] h-[819px] max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-900">{facilityName} Waste Management Analytic</h2>
                    </div>
                    <button type="button"
                        aria-label="Close detail modal"
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-50 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-md [&::-webkit-scrollbar-thumb:hover]:bg-gray-400">
                    {/* Banner Section */}
                    <section className="w-full">
                        <GreetingBanner illustrationPath="/illustration/ecoFactory.svg">
                            You&apos;re making a{" "}
                            <span className="font-bold">real impact by improving how waste is managed across your operations,</span>
                            {" "}helping increase efficiency, streamline processes, and reduce environmental impact at scale as your data continues to grow.
                        </GreetingBanner>
                    </section>

                    {/* Summary Cards Section */}
                    {isLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px] w-full">
                            <Skeleton className="h-[120px] w-full rounded-lg" />
                            <Skeleton className="h-[120px] w-full rounded-lg" />
                            <Skeleton className="h-[120px] w-full rounded-lg" />
                        </div>
                    ) : (
                        <section className="grid grid-cols-1 md:grid-cols-3 gap-[20px] w-full">
                            <SummaryCard
                                title="Total sludge B3 managed"
                                description="Converted into alternative fuel"
                                value={`${summaryData.totalSludgeB3} ton`}
                            />
                            <SummaryCard
                                title="Total sludge non B3 managed"
                                description="Converted into organic fertilizer"
                                value={`${summaryData.totalSludgeNonB3} ton`}
                            />
                            <SummaryCard
                                title="Landfill Diversion"
                                description="Percent of waste ended up to landfill"
                                value={`${summaryData.landfillDiversion}%`}
                            />
                        </section>
                    )}

                    {/* Chart Section */}
                    <section className="w-full">
                        {isLoading ? (
                            <Skeleton className="h-[400px] w-full rounded-lg" />
                        ) : (
                            <SludgeTrendChart customData={facilityDetail?.data?.trends} />
                        )}
                    </section>
                </div>
            </div>
        </div>
    )
}

