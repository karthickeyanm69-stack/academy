import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { COHORT_DATA } from '../data/takshilaData';
import { api } from '../lib/api';
import type { AuthUser, CohortDataset, CohortId } from '../types/takshila';

interface TakshilaContextValue {
  user: AuthUser | null;
  authLoading: boolean;
  supabaseConfigured: boolean;
  aiConfigured: boolean;
  cohorts: Record<CohortId, CohortDataset>;
  refreshAuth: () => Promise<void>;
  refreshCohorts: () => Promise<void>;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (payload: {
    academyName: string;
    directorName: string;
    email: string;
    password: string;
    city?: string;
    plan?: string;
  }) => Promise<AuthUser>;
  logout: () => Promise<void>;
}

const TakshilaContext = createContext<TakshilaContextValue | null>(null);

export const TakshilaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [supabaseConfigured, setSupabaseConfigured] = useState(false);
  const [aiConfigured, setAiConfigured] = useState(false);
  const [cohorts, setCohorts] = useState<Record<CohortId, CohortDataset>>(COHORT_DATA);

  const refreshAuth = useCallback(async () => {
    try {
      const res = await api.getMe();
      setUser(res.user);
      setSupabaseConfigured(res.supabaseConfigured);
      setAiConfigured(res.aiConfigured);
    } catch {
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const refreshCohorts = useCallback(async () => {
    try {
      const res = await api.getCohorts();
      if (res.cohorts && res.cohorts.neet) {
        setCohorts(res.cohorts);
      }
    } catch {
      // Keep fallback data if backend is unavailable
    }
  }, []);

  useEffect(() => {
    void refreshAuth();
    void refreshCohorts();
  }, [refreshAuth, refreshCohorts]);

  const login = useCallback(async (email: string, password: string) => {
    const res = await api.login({ email, password });
    setUser(res.user);
    return res.user;
  }, []);

  const register = useCallback(
    async (payload: {
      academyName: string;
      directorName: string;
      email: string;
      password: string;
      city?: string;
      plan?: string;
    }) => {
      const res = await api.register(payload);
      setUser(res.user);
      return res.user;
    },
    [],
  );

  const logout = useCallback(async () => {
    await api.logout();
    setUser(null);
  }, []);

  return (
    <TakshilaContext.Provider
      value={{
        user,
        authLoading,
        supabaseConfigured,
        aiConfigured,
        cohorts,
        refreshAuth,
        refreshCohorts,
        login,
        register,
        logout,
      }}
    >
      {children}
    </TakshilaContext.Provider>
  );
};

export function useTakshila(): TakshilaContextValue {
  const ctx = useContext(TakshilaContext);
  if (!ctx) {
    throw new Error('useTakshila must be used within a TakshilaProvider');
  }
  return ctx;
}

