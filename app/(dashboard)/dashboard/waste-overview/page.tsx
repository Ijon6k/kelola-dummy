"use client"

import { ContentLayout } from "@/components/layout/dashboard/content-layout"
import { GreetingBanner } from "@/components/features/dashboard/greeting-banner"
import { CustomDatePicker } from "@/components/ui/custom-date-picker"
import dynamic from "next/dynamic"
import { Skeleton } from "@/components/ui/skeleton"
import { useOverview, useMonthlyWasteGeneration, useFacilityContributors } from "@/lib/api/queries"
import { EmptyState } from "@/components/ui/empty-state"

const WasteStackedBarChart = dynamic(() => import("@/components/features/dashboard/waste-stacked-bar-chart").then(mod => mod.WasteStackedBarChart), {
  ssr: false,
  loading: () => <Skeleton className="h-[280px] w-full rounded-lg" />
})

const FacilityContributorsChart = dynamic(() => import("@/components/features/dashboard/facility-contributors-chart").then(mod => mod.FacilityContributorsChart), {
  ssr: false,
  loading: () => <Skeleton className="h-[280px] w-full rounded-lg" />
})
import { WasteManagementSummary } from "@/components/features/dashboard/waste-management-summary"

export default function WasteOverviewPage() {
  const currentUser = "Faiz";
  const { data: overview, isLoading: overviewLoading } = useOverview();
  const { data: monthlyData, isLoading: monthlyLoading } = useMonthlyWasteGeneration();
  const { data: contributorsData, isLoading: contributorsLoading } = useFacilityContributors();

  const isLoading = overviewLoading || monthlyLoading || contributorsLoading;

  const hasOverviewData = !!(overview && overview.totalWaste > 0);
  const hasMonthlyData = !!(monthlyData && monthlyData.length > 0 && monthlyData.some(d => d.domestic > 0 || d.industrial > 0));
  const hasContributorsData = !!(contributorsData && contributorsData.data && contributorsData.data.length > 0);

  const hasNoData = !isLoading && !hasOverviewData && !hasMonthlyData && !hasContributorsData;

  return (
    <ContentLayout>
      <div className="flex flex-col gap-6 w-full">
        {hasNoData ? (
          <div className="flex flex-col items-center justify-center min-h-[70vh] w-full">
            <EmptyState
              icon={<img src="/illustration/empty-dashboard.svg" alt="Empty Dashboard" className="w-64 h-64 object-contain" />}
              title="No Waste Data Available Yet"
              description="Your company's waste management metrics and facility contributions will appear here once the system starts collecting data."
            />
          </div>
        ) : (
          <>
            {/* Header Section */}
            <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
              <div><h1 className="text-xl font-semibold text-black">Great to see you, {currentUser}.</h1>
                <h2 className="text-xl font-regular text-black">Let’s track your company impact!</h2></div>
              <CustomDatePicker />
            </section>

            {/* Greeting Banner */}
            <section className="w-full">
              <GreetingBanner illustrationPath="/banner/vendor.svg">
                <span className="font-bold">Drive Smarter Decisions, {currentUser}!</span>{" "}
                Analyzing your waste data helps you discover <span className="font-bold">smarter strategies</span> to decrease output and ensures your systems are always running at peak efficiency.
              </GreetingBanner>
            </section>

            {/* Chart and Overview Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
              <div className="lg:col-span-2">
                <WasteStackedBarChart />
              </div>
              <div className="flex flex-col gap-4">
                <WasteManagementSummary />
              </div>
            </section>

            {/* Top Facility Contributors Section */}
            <section className="w-full">
              <FacilityContributorsChart />
            </section>
          </>
        )}
      </div>
    </ContentLayout>
  )
}
