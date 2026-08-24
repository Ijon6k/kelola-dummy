import { useQuery } from "@tanstack/react-query";
import { historyService } from "../services";

export const historyQueryKeys = {
  mobileHistories: (role: string) => ["mobileHistories", role] as const,
  mobileHistoryDetail: (id: string) => ["mobileHistoryDetail", id] as const,
};

export const useMobileHistories = (role: string) => {
  return useQuery({
    queryKey: historyQueryKeys.mobileHistories(role),
    queryFn: () => historyService.getMobileHistories(role),
    staleTime: 5 * 60 * 1000,
  });
};

export const useMobileHistoryDetail = (id: string) => {
  return useQuery({
    queryKey: historyQueryKeys.mobileHistoryDetail(id),
    queryFn: () => historyService.getMobileHistoryDetail(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};
