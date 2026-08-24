import { fetcher } from "../client";
import type { MobileHistoryItem, MobileHistoryDetail } from "../types";

export const historyService = {
  getMobileHistories: (role: string) => {
    const params = new URLSearchParams();
    params.append("role", role);
    const query = params.toString() ? `?${params.toString()}` : "";
    return fetcher<MobileHistoryItem[]>(`/mobileHistories${query}`);
  },
  getMobileHistoryDetail: (id: string) => fetcher<MobileHistoryDetail>(`/mobileHistoryDetails/${id}`),
};
