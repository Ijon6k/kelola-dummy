import { activityService } from "./services/activity";
import { authService } from "./services/auth";
import { dashboardService } from "./services/dashboard";
import { facilitiesService } from "./services/facilities";
import { notificationsService } from "./services/notifications";
import { historyService } from "./services/history";

export const apiServices = {
  ...activityService,
  ...authService,
  ...dashboardService,
  ...facilitiesService,
  ...notificationsService,
  ...historyService,
};

export { activityService } from "./services/activity";
export { authService } from "./services/auth";
export { dashboardService } from "./services/dashboard";
export { facilitiesService } from "./services/facilities";
export { notificationsService } from "./services/notifications";
export { historyService } from "./services/history";
