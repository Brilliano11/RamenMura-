"use client";

import { create } from "zustand";

import type { AuthRole, AuthSession } from "@/types/auth.types";

const STORAGE_KEY = "ramenmura.session";

type AuthStore = {
  hydrated: boolean;
  session: AuthSession | null;
  hydrate: () => void;
  login: (role: AuthRole) => AuthSession;
  logout: () => void;
};

const roleProfile: Record<AuthRole, Pick<AuthSession, "name" | "email">> = {
  STAFF: {
    name: "Kasir RamenMura",
    email: "staff@ramenmura.test",
  },
  ADMIN: {
    name: "Admin RamenMura",
    email: "admin@ramenmura.test",
  },
};

export const useAuthStore = create<AuthStore>((set) => ({
  hydrated: false,
  session: null,
  hydrate: () => {
    if (typeof window === "undefined") {
      return;
    }

    const raw = window.localStorage.getItem(STORAGE_KEY);
    const session = raw ? (JSON.parse(raw) as AuthSession) : null;
    set({ hydrated: true, session });
  },
  login: (role) => {
    const session: AuthSession = {
      role,
      ...roleProfile[role],
      signedInAt: new Date().toISOString(),
    };

    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    }

    set({ hydrated: true, session });
    return session;
  },
  logout: () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }

    set({ hydrated: true, session: null });
  },
}));
