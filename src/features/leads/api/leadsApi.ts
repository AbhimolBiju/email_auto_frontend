import { apiClient } from "@/lib/apiClient";
import type {
  CreateLeadDto,
  Lead,
  PepStatus,
  ProductType,
  DeliveryChannel,
  Stage,
  UpdateLeadDto,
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

/** Django returns `{ total_count, results }`; json-server used a bare array. */
function parseListPayload(data: unknown): Lead[] {
  if (!data) return [];
  if (Array.isArray(data)) {
    return data.map((row) => mapRecordToLead(row as Record<string, unknown>));
  }
  if (typeof data === "object" && data !== null && "results" in data) {
    const results = (data as { results: unknown }).results;
    if (Array.isArray(results)) {
      return results.map((row) =>
        mapRecordToLead(row as Record<string, unknown>),
      );
    }
  }
  return [];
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
  const responsible = row.responsible;
  const responsibleStr =
    typeof responsible === "number" || typeof responsible === "string"
      ? String(responsible)
      : "";

  const pepRaw = row.is_pep ?? row.pep ?? "no";
  const pep: PepStatus =
    pepRaw === "yes" || pepRaw === "no" || pepRaw === "pending"
      ? pepRaw
      : "no";

  const stageStr = String(row.stage ?? "new_lead");
  const stage = stageStr as Stage;

  const product = (row.product_type as ProductType | undefined) ?? "motor";
  const delivery =
    (row.delivery_channel as DeliveryChannel | undefined) ?? "agent";

  return {
    id: String(idVal ?? ""),
    name: String(row.name ?? row.full_name ?? ""),
    address: row.address != null ? String(row.address) : "",
    occupation: row.occupation != null ? String(row.occupation) : "",
    mobile: String(row.mobile_number ?? row.mobile ?? ""),
    email: String(row.email ?? ""),
    product_type: product,
    delivery_channel: delivery,
    pep,
    responsible: responsibleStr,
    stage,
    created_at: iso(row.created_at),
    modified_at: iso(row.modified_at ?? row.updated_at),
  };
}

export const leadsApi = {
  getAll: (params?: LeadsQueryParams): Promise<Lead[]> =>
    apiClient.get("/leads/", { params }).then((r) => parseListPayload(r.data)),

  getById: (id: string): Promise<Lead> =>
    apiClient
      .get(`/leads/${id}/`)
      .then((r) => mapRecordToLead(r.data as Record<string, unknown>)),

  getByStage: (stage: Stage): Promise<Lead[]> =>
    apiClient
      .get("/leads/", { params: { stage } })
      .then((r) => parseListPayload(r.data)),

  create: async (dto: CreateLeadDto): Promise<Lead> => {
    const { data } = await apiClient.post<{ lead_id?: number }>(
      "/leads/create/",
      {
        name: dto.name,
        address: dto.address || null,
        occupation: dto.occupation || null,
        mobile_number: dto.mobile || null,
        phone_number: dto.mobile || null,
        email: dto.email,
        product_type: dto.product_type,
        delivery_channel: dto.delivery_channel,
        is_pep: dto.pep,
        responsible:
          dto.responsible && !Number.isNaN(Number(dto.responsible))
            ? Number(dto.responsible)
            : null,
        stage: dto.stage,
        status: "NEW",
        progress_score: 0,
        is_favorite: false,
        notes: "",
      },
    );
    if (typeof data?.lead_id === "number") {
      return leadsApi.getById(String(data.lead_id));
    }
    throw new Error("Create lead did not return lead_id");
  },

  update: (id: string, dto: UpdateLeadDto): Promise<Lead> =>
    apiClient
      .patch(`/leads/${id}/`, {
        ...dto,
        modified_at: new Date().toISOString(),
      })
      .then((r) => mapRecordToLead(r.data as Record<string, unknown>)),

  updateStage: (id: string, stage: Stage): Promise<Lead> =>
    apiClient
      .patch(`/leads/${id}/`, {
        stage,
        modified_at: new Date().toISOString(),
      })
      .then((r) => mapRecordToLead(r.data as Record<string, unknown>)),

  remove: (id: string): Promise<void> => apiClient.delete(`/leads/${id}/`),
};
