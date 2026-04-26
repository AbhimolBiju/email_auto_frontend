import axios from "axios";
import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope } from "@/lib/apiEnvelope";
import type {
  DealDetail,
  DealEditDetail,
  DealSavePayload,
  DealsBoardStage,
} from "../types";

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : undefined;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

function unwrapMaybeEnvelope<T>(payload: ApiEnvelope<T> | T): T {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "success" in payload &&
    typeof payload.success === "boolean"
  ) {
    const envelope = payload as ApiEnvelope<T>;
    if (!envelope.success) throw new Error(envelope.message);
    return envelope.data;
  }

  return payload as T;
}

function normalizeDealDetail(row: Record<string, unknown>): DealDetail {
  const lead = asRecord(row.lead);
  const assignment = asRecord(row.assignment);
  const documents = Array.isArray(row.documents)
    ? (row.documents as DealDetail["documents"])
    : [];

  return {
    dealId: asNumber(row.deal_id ?? row.id),
    leadId: asNumber(lead?.id ?? row.lead_id ?? row.lead),
    leadName: asString(lead?.name ?? row.name ?? row.customer_name),
    email: asString(lead?.email ?? row.email),
    phone: asString(
      lead?.mobile_number ?? row.mobile_number ?? row.phone_number ?? row.mobile,
    ),
    createdAt: asString(
      row.created_at ?? row.createdAt ?? lead?.created_at ?? lead?.updated_at,
    ),
    updatedAt: asString(
      row.updated_at ?? row.modified_at ?? lead?.updated_at ?? lead?.modified_at,
    ),
    stageLabel: asString(
      row.stage_label ??
        assignment?.stage_label ??
        assignment?.label ??
        row.stage ??
        row.status,
    ),
    productType: asString(lead?.product_type ?? row.product_type),
    deliveryChannel: asString(lead?.delivery_channel ?? row.delivery_channel),
    responsibleName: asString(
      row.responsible_name ??
        assignment?.responsible_name ??
        assignment?.responsible ??
        row.responsible ??
        lead?.responsible,
    ),
    source: asString(row.source ?? lead?.status ?? row.status),
    status: asString(row.status ?? lead?.status),
    detailFields: row,
    documents,
  };
}

export const dealsApi = {
  getBoard: async (): Promise<DealsBoardStage[]> => {
    const { data } = await apiClient.get<DealsBoardStage[]>("/deals/board/");
    return data;
  },

  getDetail: async (dealId: string): Promise<DealDetail | null> => {
    try {
      const { data } = await apiClient.get<ApiEnvelope<Record<string, unknown>> | Record<string, unknown>>(
        `/deals/${dealId}/`,
      );
      return normalizeDealDetail(unwrapMaybeEnvelope(data));
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },

  getForEdit: async (dealId: string): Promise<DealEditDetail> => {
    const { data } = await apiClient.get<ApiEnvelope<DealEditDetail>>(
      `/deals/${dealId}/`,
    );
    if (!data.success) throw new Error(data.message);
    return data.data;
  },

  update: async (
    dealId: string,
    payload: DealSavePayload,
  ): Promise<DealEditDetail> => {
    const { data } = await apiClient.patch<ApiEnvelope<DealEditDetail>>(
      `/deals/${dealId}/`,
      payload,
    );
    if (!data.success) throw new Error(data.message);
    return data.data;
  },
};
