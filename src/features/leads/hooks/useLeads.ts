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
import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope } from "@/lib/apiEnvelope";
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

type LeadStatsRow = { label: string; value: string | number; trend: string };

const statsIconByLabel: Record<string, React.ElementType> = {
  Revenue: DollarSign,
  "Total Leads": Users,
  "Qualified Leads": UserCheck,
  "Pending Deals": Clock,
  "Total Deals": Briefcase,
  "Policies Issued": FileText,
};

function parseTrendPercent(trend: string): number {
  // "+12%" / "-3%" / "0%" / "+100%"
  const n = Number(String(trend).replace("%", ""));
  return Number.isFinite(n) ? n : 0;
}

// ── Stats (from backend /leads/status_view/) ──
export const useLeadStats = (): StatData[] => {
  const baseStats = useMemo<StatData[]>(
    () => [
      {
        id: "1",
        title: "Revenue",
        value: "AED 0.0k",
        trend: 0,
        label: "vs last 7 days",
        icon: DollarSign,
      },
      {
        id: "2",
        title: "Total Leads",
        value: "0.0k",
        trend: 0,
        label: "vs last 7 days",
        icon: Users,
      },
      {
        id: "3",
        title: "Qualified Leads",
        value: "0.0k",
        trend: 0,
        label: "vs last 7 days",
        icon: UserCheck,
      },
      {
        id: "4",
        title: "Pending Deals",
        value: "0",
        trend: 0,
        label: "vs last 7 days",
        icon: Clock,
      },
      {
        id: "5",
        title: "Total Deals",
        value: "0.0k",
        trend: 0,
        label: "vs last 7 days",
        icon: Briefcase,
      },
      {
        id: "6",
        title: "Policies Issued",
        value: "0.0k",
        trend: 0,
        label: "vs last 7 days",
        icon: FileText,
      },
    ],
    [],
  );

  const q = useQuery({
    queryKey: ["leads", "stats", { days: 7 }],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiEnvelope<LeadStatsRow[]>>(
        "/leads/status_view/",
        { params: { days: 7 } },
      );
      if (!data.success) throw new Error(data.message);
      return data.data;
    },
    staleTime: 1000 * 60,
  });

  return useMemo(() => {
    const rows = q.data;
    if (!rows?.length) return baseStats;
    const label = "vs last 7 days";
    return rows.map((r, idx) => ({
      id: String(idx + 1),
      title: r.label,
      value: String(r.value),
      trend: parseTrendPercent(r.trend),
      label,
      icon: statsIconByLabel[r.label] ?? Users,
    }));
  }, [baseStats, q.data]);
};
