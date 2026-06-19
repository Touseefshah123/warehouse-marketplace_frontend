import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getAdminVerificationsApi,
  getVerificationDetailApi,
  verifyUserApi,
  type AdminVerificationResponse,
  type AdminVerificationParams,
  type VerificationDetailData,
  type VerifyUserPayload,
} from "@/api/admin/verification.api";
import type { ApiError } from "@/api/api-error";

export const adminVerificationKeys = {
  all: ["admin-verification"] as const,
  lists: () => [...adminVerificationKeys.all, "list"] as const,
  list: (params: AdminVerificationParams) =>
    [...adminVerificationKeys.lists(), params] as const,
  details: () => [...adminVerificationKeys.all, "detail"] as const,
  detail: (id: string) => [...adminVerificationKeys.details(), id] as const,
};

export const useAdminVerifications = (params: AdminVerificationParams = {}) =>
  useQuery<AdminVerificationResponse, ApiError>({
    queryKey: adminVerificationKeys.list(params),
    queryFn: () => getAdminVerificationsApi(params),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });

export const useVerificationDetail = (id: string) =>
  useQuery<VerificationDetailData, ApiError>({
    queryKey: adminVerificationKeys.detail(id),
    queryFn: () => getVerificationDetailApi(id),
    enabled: Boolean(id),
  });

export const useVerifyUser = () => {
  const queryClient = useQueryClient();
  return useMutation<void, ApiError, VerifyUserPayload>({
    mutationFn: verifyUserApi,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: adminVerificationKeys.lists(),
      });
      queryClient.invalidateQueries({
        queryKey: adminVerificationKeys.detail(variables.userId),
      });
    },
    onError: (error) => {
      toast.error(error.message ?? "Failed to process verification");
    },
  });
};
