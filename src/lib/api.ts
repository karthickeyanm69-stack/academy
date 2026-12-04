import type { PageRoute } from '../router';
import type {
  AuthUser,
  CohortDataset,
  CohortId,
  ConsoleDashboardData,
  LeadKind,
  LeadRecord,
  LeadStatus,
  OmrBatchRecord,
  RemedialDrillRecord,
  WhatsappDispatchRecord,
} from '../types/takshila';

export interface SearchResultItem {
  id: string;
  label: string;
  category: string;
  route: PageRoute;
  cohortId?: CohortId;
  moduleId?: string;
  linkedKpiIndex?: number;
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const message =
      typeof data.error === 'string' && data.error
        ? data.error
        : `Request failed with status ${res.status}`;
    throw new Error(message);
  }
  return data as T;
}

export const api = {
  getHealth: () =>
    request<{
      ok: boolean;
      database: string;
      supabaseConfigured: boolean;
      supabaseConnected: boolean;
      schemaReady: boolean;
      message?: string;
      aiConfigured: boolean;
      timestamp: string;
    }>('/api/health'),

  getMe: () =>
    request<{ user: AuthUser | null; supabaseConfigured: boolean; aiConfigured: boolean }>(
      '/api/auth/me',
    ),

  login: (payload: { email: string; password: string }) =>
    request<{ user: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  register: (payload: {
    academyName: string;
    directorName: string;
    email: string;
    password: string;
    city?: string;
    plan?: string;
  }) =>
    request<{ user: AuthUser }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  logout: () => request<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }),

  getCohorts: () =>
    request<{ cohorts: Record<CohortId, CohortDataset> }>('/api/cohorts'),

  search: (query: string) =>
    request<{ results: SearchResultItem[] }>(`/api/search?q=${encodeURIComponent(query)}`),

  listOmrBatches: (cohortId?: CohortId) =>
    request<{ batches: OmrBatchRecord[] }>(
      cohortId ? `/api/omr/batches?cohortId=${encodeURIComponent(cohortId)}` : '/api/omr/batches',
    ),

  uploadOmrCsv: (payload: {
    csvText: string;
    cohortId: CohortId;
    testName?: string;
    batchName?: string;
    filename?: string;
  }) =>
    request<{ batch: OmrBatchRecord }>('/api/omr/upload', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  listDrills: (cohortId?: CohortId) =>
    request<{ drills: RemedialDrillRecord[] }>(
      cohortId ? `/api/drills?cohortId=${encodeURIComponent(cohortId)}` : '/api/drills',
    ),

  generateDrill: (payload: {
    cohortId: CohortId;
    subject: string;
    chapter: string;
    classLevel: 'XI' | 'XII';
    batchName: string;
  }) =>
    request<{ drill: RemedialDrillRecord }>('/api/drills/generate', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  listDispatches: (cohortId?: CohortId) =>
    request<{ dispatches: WhatsappDispatchRecord[] }>(
      cohortId
        ? `/api/whatsapp/dispatches?cohortId=${encodeURIComponent(cohortId)}`
        : '/api/whatsapp/dispatches',
    ),

  dispatchWhatsapp: (payload: {
    cohortId: CohortId;
    studentName: string;
    parentName: string;
    rawScore: number;
    maxScore: number;
    negativeLoss: number;
    predictedAir: string;
    weakUnit: string;
    language: string;
    recipientCount?: number;
  }) =>
    request<{ dispatch: WhatsappDispatchRecord }>('/api/whatsapp/dispatch', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  submitLead: (payload: {
    kind: LeadKind;
    source: string;
    academyName?: string;
    email: string;
    phone?: string;
    studentCount?: number;
    branchCount?: number;
    recommendedPlan?: string;
    notes?: string;
  }) =>
    request<{ lead: LeadRecord }>('/api/leads', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getConsoleDashboard: () => request<ConsoleDashboardData>('/api/console/dashboard'),

  updateLeadStatus: (id: string, status: LeadStatus) =>
    request<{ lead: LeadRecord }>(`/api/console/leads/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  deleteOmrBatch: (id: string) =>
    request<{ deleted: boolean; id: string }>(`/api/console/omr/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
};

