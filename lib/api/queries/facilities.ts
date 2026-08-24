import { useQuery } from "@tanstack/react-query";
import { facilitiesService } from "../services";

export const facilitiesQueryKeys = {
  list: ["facilities"] as const,
  detail: (id: number) => ["facilities", "detail", id] as const,
};

export const useFacilities = () => {
  return useQuery({
    queryKey: facilitiesQueryKeys.list,
    queryFn: () => facilitiesService.getFacilities(),
  });
};

export const useFacilityDetail = (id: number, enabled = true) => {
  return useQuery({
    queryKey: facilitiesQueryKeys.detail(id),
    queryFn: () => facilitiesService.getFacilityDetail(id),
    enabled: enabled && !!id,
  });
};
