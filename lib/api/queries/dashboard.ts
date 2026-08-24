import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "../services";

export const dashboardQueryKeys = {
  overview: ["overview"] as const,
  monthlyWasteGeneration: ["monthlyWasteGeneration"] as const,
  facilityContributors: ["facilityContributors"] as const,
  sludgeSummary: ["sludgeSummary"] as const,
  sludgeTrends: ["sludgeTrends"] as const,
  sludgeDistribution: ["sludgeDistribution"] as const,
  domesticSummary: ["domesticSummary"] as const,
  domesticTrends: ["domesticTrends"] as const,
  domesticBreakdown: ["domesticBreakdown"] as const,
};

export const useOverview = () => {
  return useQuery({
    queryKey: dashboardQueryKeys.overview,
    queryFn: () => dashboardService.getOverview(),
  });
};

export const useMonthlyWasteGeneration = () => {
  return useQuery({
    queryKey: dashboardQueryKeys.monthlyWasteGeneration,
    queryFn: () => dashboardService.getMonthlyWasteGeneration(),
  });
};

export const useFacilityContributors = () => {
  return useQuery({
    queryKey: dashboardQueryKeys.facilityContributors,
    queryFn: () => dashboardService.getFacilityContributors(),
  });
};

export const useSludgeSummary = () => {
  return useQuery({
    queryKey: dashboardQueryKeys.sludgeSummary,
    queryFn: () => dashboardService.getSludgeSummary(),
  });
};

export const useSludgeTrends = () => {
  return useQuery({
    queryKey: dashboardQueryKeys.sludgeTrends,
    queryFn: () => dashboardService.getSludgeTrends(),
  });
};

export const useSludgeDistribution = () => {
  return useQuery({
    queryKey: dashboardQueryKeys.sludgeDistribution,
    queryFn: () => dashboardService.getSludgeDistribution(),
  });
};

export const useDomesticSummary = () => {
  return useQuery({
    queryKey: dashboardQueryKeys.domesticSummary,
    queryFn: () => dashboardService.getDomesticSummary(),
  });
};

export const useDomesticTrends = () => {
  return useQuery({
    queryKey: dashboardQueryKeys.domesticTrends,
    queryFn: () => dashboardService.getDomesticTrends(),
  });
};

export const useDomesticBreakdown = () => {
  return useQuery({
    queryKey: dashboardQueryKeys.domesticBreakdown,
    queryFn: () => dashboardService.getDomesticBreakdown(),
  });
};
