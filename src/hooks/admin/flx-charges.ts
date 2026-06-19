import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getFlxChargesApi,
  updateFlxChargesApi,
  type FlxCharges,
  type UpdateFlxChargesPayload,
} from "@/api/admin/flx-charges.api";
import type { ApiError } from "@/api/api-error";

export const flxChargesKeys = {
  all: ["admin-flx-charges"] as const,
  detail: () => [...flxChargesKeys.all, "detail"] as const,
};

export const useFlxCharges = () =>
  useQuery<FlxCharges | null, ApiError>({
    queryKey: flxChargesKeys.detail(),
    queryFn: getFlxChargesApi,
    staleTime: 60_000,
  });

export const useUpdateFlxCharges = () => {
  const queryClient = useQueryClient();
  return useMutation<FlxCharges, ApiError, UpdateFlxChargesPayload>({
    mutationFn: updateFlxChargesApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: flxChargesKeys.all });
      toast.success("Platform charges updated successfully");
    },
    onError: (error: ApiError) => {
      toast.error(error.message ?? "Failed to update platform charges");
    },
  });
};
