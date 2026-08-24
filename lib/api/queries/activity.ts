import { useQuery } from "@tanstack/react-query";
import { activityService } from "../services";
import type { ActivityLog } from "../types";

type ActivityCategory = ActivityLog["category"];

export const activityQueryKeys = {
  list: (category?: ActivityCategory, wasteType?: string | null) =>
    ["activityLogs", category, wasteType] as const,
  detail: (id: string) => ["activityLog", id] as const,
  verification: (logId: string) => ["verification", logId] as const,
};

export const useActivityLogs = (
  category?: ActivityCategory,
  wasteType?: string | null,
) => {
  return useQuery({
    queryKey: activityQueryKeys.list(category, wasteType),
    queryFn: () => activityService.getActivityLogs(category, wasteType || undefined),
    staleTime: 5 * 60 * 1000,
  });
};

export const useActivityLogDetail = (id: string) => {
  return useQuery({
    queryKey: activityQueryKeys.detail(id),
    queryFn: () => activityService.getActivityLogById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useVerificationDetail = (logId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: activityQueryKeys.verification(logId),
    queryFn: () => activityService.getVerificationByLogId(logId),
    enabled: !!logId && enabled,
    staleTime: 5 * 60 * 1000,
  });
};
