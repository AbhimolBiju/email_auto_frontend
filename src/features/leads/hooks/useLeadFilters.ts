import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  setSearchQuery,
  setStageFilter,
  setViewMode,
  resetFilters,
  selectSearchQuery,
  selectStageFilter,
  selectViewMode,
} from "../store/leadsSlice";
import type { Stage } from "../types/types";

export const useLeadFilters = () => {
  const dispatch = useAppDispatch();

  return {
    searchQuery: useAppSelector(selectSearchQuery),
    stageFilter: useAppSelector(selectStageFilter),
    viewMode: useAppSelector(selectViewMode),

    setSearch: (q: string) => dispatch(setSearchQuery(q)),
    setStage: (s: Stage | "all") => dispatch(setStageFilter(s)),
    setView: (v: "kanban" | "table") => dispatch(setViewMode(v)),
    resetFilters: () => dispatch(resetFilters()),
  };
};
