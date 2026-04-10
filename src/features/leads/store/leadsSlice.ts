import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Stage } from "../types/types";
import type { RootState } from "@/app/store";

interface LeadsUIState {
  activeStageFilter: Stage | "all";
  activeResponsibleFilter: string | "all";
  searchQuery: string;
  selectedLeadId: string | null;
  viewMode: "kanban" | "table";
}

const initialState: LeadsUIState = {
  activeStageFilter: "all",
  activeResponsibleFilter: "all",
  searchQuery: "",
  selectedLeadId: null,
  viewMode: "kanban",
};

export const leadsSlice = createSlice({
  name: "leads",
  initialState,
  reducers: {
    setStageFilter: (
      s,
      a: PayloadAction<LeadsUIState["activeStageFilter"]>,
    ) => {
      s.activeStageFilter = a.payload;
    },
    setResponsibleFilter: (s, a: PayloadAction<string>) => {
      s.activeResponsibleFilter = a.payload;
    },
    setSearchQuery: (s, a: PayloadAction<string>) => {
      s.searchQuery = a.payload;
    },
    setSelectedLead: (s, a: PayloadAction<string | null>) => {
      s.selectedLeadId = a.payload;
    },
    setViewMode: (s, a: PayloadAction<LeadsUIState["viewMode"]>) => {
      s.viewMode = a.payload;
    },
    resetFilters: (s) => {
      s.activeStageFilter = "all";
      s.activeResponsibleFilter = "all";
      s.searchQuery = "";
    },
  },
});

export const {
  setStageFilter,
  setResponsibleFilter,
  setSearchQuery,
  setSelectedLead,
  setViewMode,
  resetFilters,
} = leadsSlice.actions;

// ── Selectors ────────────────────────────────
export const selectLeadsUI = (state: RootState) => state.leads;
export const selectStageFilter = (state: RootState) =>
  state.leads.activeStageFilter;
export const selectResponsibleFilter = (state: RootState) =>
  state.leads.activeResponsibleFilter;
export const selectSearchQuery = (state: RootState) => state.leads.searchQuery;
export const selectViewMode = (state: RootState) => state.leads.viewMode;
export const selectSelectedLeadId = (state: RootState) =>
  state.leads.selectedLeadId;
