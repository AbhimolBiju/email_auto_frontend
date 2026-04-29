import { useContext, type Dispatch } from "react";
import type { UserAction, UserState } from "../types/types";
import { UserContext } from "../statemanagement/state";

export const useUserSelector = <T,>(selectorFn: (state: UserState) => T): T => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUserSelector must be used within a UserProvider");
  return selectorFn(context.state);
};

export const useUserDispatch = (): Dispatch<UserAction> => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUserDispatch must be used within a UserProvider");
  return context.dispatch;
};