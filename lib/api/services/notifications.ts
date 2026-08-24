import { fetcher } from "../client";
import type { InboxItem, MobileNotificationItem } from "../types";

export const notificationsService = {
  getInboxData: () => fetcher<InboxItem[]>("/inboxData"),
  getMobileNotifications: (role: string, isInbox?: boolean) => {
    const params = new URLSearchParams();
    params.append("role", role);
    if (isInbox !== undefined) {
      params.append("isInbox", String(isInbox));
    }
    const query = params.toString() ? `?${params.toString()}` : "";
    return fetcher<MobileNotificationItem[]>(`/mobileNotifications${query}`);
  },
};
