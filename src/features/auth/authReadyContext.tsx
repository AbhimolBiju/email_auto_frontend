import { createContext, useContext, type ReactNode } from "react";

const AuthReadyContext = createContext(false);

export function AuthReadyProvider({
  ready,
  children,
}: {
  ready: boolean;
  children: ReactNode;
}) {
  return (
    <AuthReadyContext.Provider value={ready}>
      {children}
    </AuthReadyContext.Provider>
  );
}

export function useAuthReady(): boolean {
  return useContext(AuthReadyContext);
}
