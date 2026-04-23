import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import {
  DollarSign,
  Users,
  UserCheck,
  Clock,
  Briefcase,
  FileText,
} from "lucide-react";
import { leadsApi, type LeadsQueryParams } from "../api/leadsApi";
import type {
  CreateLeadDto,
  Lead,
  Stage,
  StatData,
  UpdateLeadDto,
} from "../types/types";

// ── Query keys ────────────────────────────────
export const leadKeys = {
  all: () => ["leads"] as const,
  lists: () => [...leadKeys.all(), "list"] as const,
  list: (p: LeadsQueryParams) => [...leadKeys.lists(), p] as const,
  details: () => [...leadKeys.all(), "detail"] as const,
  detail: (id: string) => [...leadKeys.details(), id] as const,
};

// ── Queries ───────────────────────────────────
export const useLeads = (params?: LeadsQueryParams) =>
  useQuery({
    queryKey: leadKeys.list(params ?? {}),
    queryFn: () => leadsApi.getAll(params),
    staleTime: 1000 * 60 * 2,
  });

export const useLead = (id: string) =>
  useQuery({
    queryKey: leadKeys.detail(id),
    queryFn: () => leadsApi.getById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 2, // ← added
  });

// ── Mutations ─────────────────────────────────
export const useCreateLead = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateLeadDto) => leadsApi.create(dto),
    onSuccess: () => qc.invalidateQueries({ queryKey: leadKeys.lists() }),
  });
};

export const useUpdateLead = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateLeadDto }) =>
      leadsApi.update(id, dto),
    onSuccess: (updated: Lead) => {
      qc.invalidateQueries({ queryKey: leadKeys.lists() });
      qc.invalidateQueries({ queryKey: leadKeys.detail(updated.id) });
    },
  });
};

export const useUpdateLeadStage = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, stage }: { id: string; stage: Stage }) =>
      leadsApi.updateStage(id, stage),
    onSuccess: (updated: Lead) => {
      qc.invalidateQueries({ queryKey: leadKeys.lists() });
      qc.invalidateQueries({ queryKey: leadKeys.detail(updated.id) });
    },
  });
};

export const useDeleteLead = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => leadsApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: leadKeys.lists() }),
  });
};

export const useToggleFavorite = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => leadsApi.toggleFavorite(id),
    onMutate: async (id: string) => {
      await qc.cancelQueries({ queryKey: leadKeys.lists() });
      await qc.cancelQueries({ queryKey: leadKeys.detail(id) });

      const prevLists = qc.getQueriesData<Lead[]>({ queryKey: leadKeys.lists() });
      const prevDetail = qc.getQueryData<Lead>(leadKeys.detail(id));

      // Optimistically toggle in all list caches
      qc.setQueriesData<Lead[]>({ queryKey: leadKeys.lists() }, (old) => {
        if (!old) return old;
        return old.map((l) =>
          l.id === id ? { ...l, is_favorite: !l.is_favorite } : l,
        );
      });

      // Optimistically toggle in detail cache
      qc.setQueryData<Lead>(leadKeys.detail(id), (old) => {
        if (!old) return old;
        return { ...old, is_favorite: !old.is_favorite };
      });

      return { prevLists, prevDetail };
    },
    onError: (_err, id, ctx) => {
      if (ctx?.prevLists) {
        for (const [key, data] of ctx.prevLists) {
          qc.setQueryData(key, data);
        }
      }
      if (ctx?.prevDetail) {
        qc.setQueryData(leadKeys.detail(id), ctx.prevDetail);
      }
    },
    onSuccess: (result) => {
      // Ensure caches match server truth
      qc.setQueriesData<Lead[]>({ queryKey: leadKeys.lists() }, (old) => {
        if (!old) return old;
        return old.map((l) =>
          l.id === result.id ? { ...l, is_favorite: result.is_favorite } : l,
        );
      });
      qc.setQueryData<Lead>(leadKeys.detail(result.id), (old) => {
        if (!old) return old;
        return { ...old, is_favorite: result.is_favorite };
      });
    },
    onSettled: (_data, _err, id) => {
      qc.invalidateQueries({ queryKey: leadKeys.lists() });
      qc.invalidateQueries({ queryKey: leadKeys.detail(id) });
    },
  });
};

// ── Stats (static until you have a /stats endpoint) ──
export const useLeadStats = (): StatData[] =>
  useMemo(
    () => [
      {
        id: "1",
        title: "Revenue",
        value: "AED 3.2k",
        trend: 9,
        label: "vs last week",
        icon: DollarSign,
      },
      {
        id: "2",
        title: "Total Leads",
        value: "3.2k",
        trend: 12,
        label: "vs last week",
        icon: Users,
      },
      {
        id: "3",
        title: "Qualified Leads",
        value: "1.2k",
        trend: 18,
        label: "vs last week",
        icon: UserCheck,
      },
      {
        id: "4",
        title: "Pending Deals",
        value: "845",
        trend: -8,
        label: "vs last week",
        icon: Clock,
      },
      {
        id: "5",
        title: "Total Deals",
        value: "12.5k",
        trend: 10,
        label: "vs last week",
        icon: Briefcase,
      },
      {
        id: "6",
        title: "Policies Issued",
        value: "24k",
        trend: 10,
        label: "vs last week",
        icon: FileText,
      },
    ],
    [],
  );
