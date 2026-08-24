import { fetcher } from "../client";
import type { ApiFacility } from "../types";

export const facilitiesService = {
  getFacilities: async () => {
    const res = await fetcher<any>("/facilities");
    const data = res && typeof res === "object" && "data" in res ? res.data : res;
    const filtered = Array.isArray(data)
      ? data.filter((item: any) => item.id !== "leaderboard")
      : [];
    return { data: filtered };
  },
  getFacilityDetail: async (id: number) => {
    const res = await fetcher<any>(`/facilities/${id}`);
    return res && typeof res === "object" && "data" in res ? res : { data: res };
  },
};
