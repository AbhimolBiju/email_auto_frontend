import { apiClient } from "@/lib/apiClient";
import type { CreateLeadDto, Lead, Stage, UpdateLeadDto } from "../types/types";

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

export const leadsApi = {
  getAll: (params?: LeadsQueryParams): Promise<Lead[]> =>
    apiClient.get("/leads", { params }).then((r) => r.data),

  getById: (id: string): Promise<Lead> =>
    apiClient.get(`/leads/${id}`).then((r) => r.data),

  getByStage: (stage: Stage): Promise<Lead[]> =>
    apiClient.get("/leads", { params: { stage } }).then((r) => r.data),

  create: (dto: CreateLeadDto): Promise<Lead> =>
    apiClient
      .post("/leads", {
        ...dto,
        created_at: new Date().toISOString(),
        modified_at: new Date().toISOString(),
      })
      .then((r) => r.data),

  update: (id: string, dto: UpdateLeadDto): Promise<Lead> =>
    apiClient
      .patch(`/leads/${id}`, {
        ...dto,
        modified_at: new Date().toISOString(),
      })
      .then((r) => r.data),

  updateStage: (id: string, stage: Stage): Promise<Lead> =>
    apiClient
      .patch(`/leads/${id}`, {
        stage,
        modified_at: new Date().toISOString(),
      })
      .then((r) => r.data),

  remove: (id: string): Promise<void> => apiClient.delete(`/leads/${id}`),
};
