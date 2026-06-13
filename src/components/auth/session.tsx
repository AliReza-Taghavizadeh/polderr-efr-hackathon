"use client";

import { createContext, useContext, useEffect, useState } from "react";

import type { UserRole } from "@/types";

export type ClientSession = { name: string; role: UserRole } | null;

type SessionState = {
  session: ClientSession;
  loading: boolean;
};

const SessionContext = createContext<SessionState>({
  session: null,
  loading: true,
});

/**
 * Fetches the current session from /api/me on the client. Kept out of the
 * server layout so public pages can be statically generated (SSG); the auth
 * UI hydrates in afterwards.
 */
export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SessionState>({
    session: null,
    loading: true,
  });

  useEffect(() => {
    let active = true;
    fetch("/api/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((data: ClientSession) => {
        if (active) setState({ session: data, loading: false });
      })
      .catch(() => {
        if (active) setState({ session: null, loading: false });
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SessionContext.Provider value={state}>{children}</SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}

/** Render children only when the current role is one of `roles`. */
export function RoleOnly({
  roles,
  children,
}: {
  roles: UserRole[];
  children: React.ReactNode;
}) {
  const { session } = useSession();
  if (!session || !roles.includes(session.role)) return null;
  return <>{children}</>;
}

/** Render children only when there is NO signed-in user (e.g. guests). */
export function GuestOnly({ children }: { children: React.ReactNode }) {
  const { session, loading } = useSession();
  if (loading || session) return null;
  return <>{children}</>;
}
