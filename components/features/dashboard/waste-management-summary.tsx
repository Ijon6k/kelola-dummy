import * as React from "react"
import { cn } from "@/lib/utils"
import { useOverview } from "@/lib/api/queries"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/ui/empty-state"

export function WasteManagementSummary({ className }: { className?: string }) {
  const { data: overview, isLoading } = useOverview();

  const hasData = !!(overview && overview.totalWaste > 0);

  return (
    <div className={cn("w-full border border-[var(--neutral-5)] rounded-lg p-6 bg-white  flex flex-col h-full", className)}>
      <h3 className="text-base font-medium text-black mb-6 pb-4 border-b border-gray-100">
        Waste Management Overview
      </h3>

      {isLoading ? (
        <div className="space-y-4 flex-1">
          <Skeleton className="h-[74px] w-full rounded-xl" />
          <Skeleton className="h-[74px] w-full rounded-xl" />
        </div>
      ) : !hasData ? (
        <EmptyState
          title="No Overview Data Available"
          description="Your total and breakdown managed waste will be displayed here."
          className="flex-1 min-h-[200px]"
        />
      ) : (
        <>
          <div className="space-y-4 flex-1">
        {/* Industrial Waste */}
        <div className="flex items-center justify-between px-4 py-6 border border-gray-100 rounded-xl">
          <div className="flex items-center gap-3">
            <span className="text-[var(--neutral-7)] text-sm font-normal">Industrial Waste</span>
            <div className="w-[1px] h-4 bg-gray-200"></div>
          </div>
          {isLoading ? (
            <Skeleton className="h-6 w-24" />
          ) : (
            <span className="text-base font-semibold text-black">
              {`${(overview?.industrialWaste ?? 0).toLocaleString()} Ton`}
            </span>
          )}
        </div>

        {/* Domestic Waste */}
        <div className="flex items-center justify-between px-4 py-6 border border-gray-100 rounded-xl">
          <div className="flex items-center gap-3">
            <span className="text-[var(--neutral-7)] text-sm font-normal">Domestic Waste</span>
            <div className="w-[1px] h-4 bg-gray-200"></div>
          </div>
          {isLoading ? (
            <Skeleton className="h-6 w-24" />
          ) : (
            <span className="text-base font-semibold text-black">
              {`${(overview?.domesticWaste ?? 0).toLocaleString()} Ton`}
            </span>
          )}
        </div>
      </div>

      {/* Total Section */}
      <div className="mt-8 flex items-center justify-between pt-4">
        <div className="flex items-center gap-2 text-[#E87B35] font-semibold">
          <i className="fi fi-rr-info text-lg"></i>
          <span>Total Managed Waste</span>
        </div>
        {isLoading ? (
          <Skeleton className="h-8 w-28" />
        ) : (
          <span className="text-2xl font-semibold text-black">
            {`${(overview?.totalWaste ?? 0).toLocaleString()} Ton`}
          </span>
        )}
      </div>
        </>
      )}
    </div>
  )
}
