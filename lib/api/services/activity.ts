import { fetcher } from "../client";
import type { ActivityLog, ActivityLogVerification } from "../types";

type ActivityCategory = ActivityLog["category"];

export const activityService = {
  getActivityLogs: (category?: ActivityCategory, wasteType?: string) => {
    const params = new URLSearchParams();

    if (category) params.append("category", category);
    if (wasteType) params.append("wasteType", wasteType);

    const query = params.toString() ? `?${params.toString()}` : "";
    return fetcher<ActivityLog[]>(`/activityLogs${query}`);
  },

  getActivityLogById: (id: string) => fetcher<ActivityLog>(`/activityLogs/${id}`),

  getVerificationByLogId: async (logId: string) => {
    // json-server query parameters are strict about types (string vs number),
    // but since we made verification.id === activityLogId, we can just fetch by id
    try {
        return await fetcher<ActivityLogVerification>(`/verifications/${logId}`);
    } catch (e) {
        return null;
    }
  },
};
