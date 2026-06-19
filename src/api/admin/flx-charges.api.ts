import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";

export interface FlxCharges {
  id: string;
  buyerCommissionRate: string;
  warehouseCommissionRate: string;
  lateFeePerCycle: string;
  graceDays: number;
  autoCancelAfterMissed: number;
  paymentDueDays: number;
  updatedBy: string | null;
  updatedAt: string;
}

export interface UpdateFlxChargesPayload {
  buyerCommissionRate: number;
  warehouseCommissionRate: number;
  lateFeePerCycle: number;
  graceDays: number;
  autoCancelAfterMissed: number;
  paymentDueDays: number;
}

export const getFlxChargesApi = async (): Promise<FlxCharges | null> => {
  try {
    const { data } = await apiClient.get<FlxCharges>("/admin/flx-charges");
    return data ?? null;
  } catch (error) {
    return handleApiError(error, "Failed to fetch platform charges");
  }
};

export const updateFlxChargesApi = async (
  payload: UpdateFlxChargesPayload,
): Promise<FlxCharges> => {
  try {
    const { data } = await apiClient.put<FlxCharges>(
      "/admin/flx-charges",
      payload,
    );
    return data;
  } catch (error) {
    return handleApiError(error, "Failed to update platform charges");
  }
};
