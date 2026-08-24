import { useQuery } from "@tanstack/react-query";
import { notificationsService } from "../services";

export const notificationsQueryKeys = {
  inbox: ["inbox"] as const,
  mobileNotifications: (role: string, isInbox?: boolean) => ["mobileNotifications", role, isInbox] as const,
};

export const useInboxData = () => {
  return useQuery({
    queryKey: notificationsQueryKeys.inbox,
    queryFn: () => notificationsService.getInboxData(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useMobileNotifications = (role: string, isInbox?: boolean) => {
  return useQuery({
    queryKey: notificationsQueryKeys.mobileNotifications(role, isInbox),
    queryFn: () => notificationsService.getMobileNotifications(role, isInbox),
    staleTime: 5 * 60 * 1000,
  });
};
