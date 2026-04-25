import { createContext } from "react";

export interface OrchestratorState {
  isEditing: boolean;
}

export const initialState: OrchestratorState = {
  isEditing: false,
};

export const orchestratorReducer = (state: OrchestratorState, action: { type: 'TOGGLE_EDIT' }): OrchestratorState => {
  switch (action.type) {
    case 'TOGGLE_EDIT':
      return { ...state, isEditing: !state.isEditing };
    default:
      return state;
  }
};

export const StateContext = createContext<OrchestratorState>(initialState);
export const DispatchContext = createContext<React.Dispatch<{ type: 'TOGGLE_EDIT' }>>(() => {});