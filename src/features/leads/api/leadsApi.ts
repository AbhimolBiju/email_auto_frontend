import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope } from "@/lib/apiEnvelope";
import type {
  CreateLeadDto,
  Lead,
  PepStatus,
  ProductType,
  DeliveryChannel,
  Stage,
  UpdateLeadDto,
  InsuranceType,
  SubType,
  LeadSource,
} from "../types/types";

export interface LeadsQueryParams {
  stage?: Stage;
  responsible?: string;
  product_type?: string;
  _sort?: keyof Lead;
  _order?: "asc" | "desc";
  _page?: number;
  _per_page?: number;
  q?: string;
}

function iso(val: unknown): string {
  if (val == null) return "";
  if (typeof val === "string") return val;
  try {
    return new Date(val as string | number).toISOString();
  } catch {
    return "";
  }
}

function mapRecordToLead(row: Record<string, unknown>): Lead {
  const idVal = row.lead_id ?? row.id;
  const assignment = row.assignment as Record<string, unknown> | undefined;
  const responsible = assignment?.responsible ?? row.responsible;
  const responsibleStr =
    typeof responsible === "number" || typeof responsible === "string"
      ? String(responsible)
      : "";

  const pepRaw = row.is_pep ?? row.pep ?? "no";
  const pep: PepStatus =
    pepRaw === "yes" || pepRaw === "no" || pepRaw === "pending"
      ? pepRaw
      : "no";

  const stageStr = String(assignment?.stage ?? row.stage ?? "new_lead");
  const stage = stageStr as Stage;

  const sourceInfo = row.source_info as Record<string, unknown> | undefined;
  const contact = row.contact as Record<string, unknown> | undefined;
  const timestamps = row.timestamps as Record<string, unknown> | undefined;

  const product =
    (sourceInfo?.product_type as ProductType | undefined) ??
    (row.product_type as ProductType | undefined) ??
    "motor";
  const delivery =
    (sourceInfo?.source as DeliveryChannel | undefined) ??
    (row.delivery_channel as DeliveryChannel | undefined) ??
    "agent";

  const isFavoriteRaw = row.is_favorite;
  const is_favorite =
    typeof isFavoriteRaw === "boolean" ? isFavoriteRaw : undefined;

  return {
    id: String(idVal ?? ""),
    name: String(row.name ?? row.full_name ?? contact?.full_name ?? ""),
    address: row.address != null ? String(row.address) : "",
    occupation: row.occupation != null ? String(row.occupation) : "",
    mobile: String(
      row.mobile_number ?? row.mobile ?? contact?.phone ?? row.phone_number ?? "",
    ),
    email: String(row.email ?? ""),
    product_type: product,
    delivery_channel: delivery,
    insurance_type: row.insurance_type as InsuranceType | undefined,
    sub_type: row.sub_type as SubType | undefined,
    source: row.source as LeadSource | undefined,
    pep,
    responsible: responsibleStr,
    stage,
    is_favorite,
    created_at: iso(timestamps?.created_at ?? row.created_at),
    modified_at: iso(timestamps?.updated_at ?? row.updated_at ?? row.modified_at),
  };
}

export const leadsApi = {
  getAll: async (params?: LeadsQueryParams): Promise<Lead[]> => {
    const { data } = await apiClient.get<ApiEnvelope<Record<string, unknown>[]>>(
      "/leads/",
      { params },
    );
    if (!data.success) throw new Error(data.message);
    return data.data.map((row) => mapRecordToLead(row));
  },

  getById: async (id: string): Promise<Lead> => {
    const { data } = await apiClient.get<ApiEnvelope<Record<string, unknown>>>(
      `/leads/${id}/`,
    );
    if (!data.success) throw new Error(data.message);
    return mapRecordToLead(data.data);
  },

  getByStage: async (stage: Stage): Promise<Lead[]> => {
    const { data } = await apiClient.get<ApiEnvelope<Record<string, unknown>[]>>(
      "/leads/",
      { params: { stage } },
    );
    if (!data.success) throw new Error(data.message);
    return data.data.map((row) => mapRecordToLead(row));
  },

  create: async (dto: CreateLeadDto): Promise<Lead> => {
    const { data } = await apiClient.post<ApiEnvelope<{ id: number }>>(
      "/leads/create/",
      {
        name: dto.name,
        address: dto.address || null,
        occupation: dto.occupation || null,
        mobile_number: dto.mobile || null,
        phone_number: dto.mobile || null,
        email: dto.email,
        product_type: dto.product_type,
        insurance_type: dto.insurance_type ?? null,
        sub_type: dto.sub_type ?? null,
        delivery_channel: dto.delivery_channel,
        is_pep: dto.pep,
        responsible:
          dto.responsible && !Number.isNaN(Number(dto.responsible))
            ? Number(dto.responsible)
            : null,
        stage: dto.stage,
        status: "QUALIFIED",
        progress_score: 0,
        is_favorite: false,
        source: dto.source ?? null,
        notes: "",
      },
    );
    if (!data.success) throw new Error(data.message);
    if (typeof data.data?.id === "number") {
      return leadsApi.getById(String(data.data.id));
    }
    throw new Error("Create lead did not return id");
  },

  update: (id: string, dto: UpdateLeadDto): Promise<Lead> =>
    apiClient
      .patch(`/leads/${id}/`, {
        ...dto,
        modified_at: new Date().toISOString(),
      })
      .then((r) => {
        const env = r.data as ApiEnvelope<Record<string, unknown>>;
        if (!env.success) throw new Error(env.message);
        return mapRecordToLead(env.data);
      }),

  updateStage: (id: string, stage: Stage): Promise<Lead> =>
    apiClient
      .patch(`/leads/${id}/`, {
        stage,
        modified_at: new Date().toISOString(),
      })
      .then((r) => {
        const env = r.data as ApiEnvelope<Record<string, unknown>>;
        if (!env.success) throw new Error(env.message);
        return mapRecordToLead(env.data);
      }),

  remove: (id: string): Promise<void> => apiClient.delete(`/leads/${id}/`),

  toggleFavorite: async (
    id: string,
  ): Promise<{ id: string; is_favorite: boolean }> => {
    const { data } = await apiClient.post<
      ApiEnvelope<{ id: number | string; is_favorite: boolean }>
    >(`/leads/${id}/favorite/`);
    if (!data.success) throw new Error(data.message);
    return { id: String(data.data.id), is_favorite: data.data.is_favorite };
  },
};
