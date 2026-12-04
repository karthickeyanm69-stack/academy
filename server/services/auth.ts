import type { NextFunction, Request, Response } from 'express';
import type { User } from '@supabase/supabase-js';
import type { AuthUser } from '../../src/types/takshila';
import { getSupabaseAdmin, getSupabaseAnon, isSupabaseConfigured } from '../lib/supabase';

export const ACCESS_COOKIE_NAME = 'takshila_access_token';
export const REFRESH_COOKIE_NAME = 'takshila_refresh_token';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export interface AuthenticatedRequest extends Request {
  user?: AuthUser;
  accessToken?: string;
}

export function parseCookies(cookieHeader?: string): Record<string, string> {
  if (!cookieHeader) return {};
  const result: Record<string, string> = {};
  for (const part of cookieHeader.split(';')) {
    const eqIndex = part.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = part.slice(0, eqIndex).trim();
    const val = part.slice(eqIndex + 1).trim();
    if (key) {
      result[key] = decodeURIComponent(val);
    }
  }
  return result;
}

export function extractAccessToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const bearer = authHeader.slice(7).trim();
    if (bearer) return bearer;
  }
  const cookies = parseCookies(req.headers.cookie);
  return cookies[ACCESS_COOKIE_NAME] || null;
}

export function setAuthCookies(res: Response, accessToken: string, refreshToken?: string): void {
  const isHttps =
    process.env.NODE_ENV === 'production' &&
    Boolean(process.env.APP_URL?.startsWith('https://'));

  res.cookie(ACCESS_COOKIE_NAME, accessToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    path: '/',
    maxAge: SESSION_TTL_MS,
  });

  if (refreshToken) {
    res.cookie(REFRESH_COOKIE_NAME, refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttps,
      path: '/',
      maxAge: SESSION_TTL_MS * 4,
    });
  }
}

export function clearAuthCookies(res: Response): void {
  res.clearCookie(ACCESS_COOKIE_NAME, { httpOnly: true, sameSite: 'lax', path: '/' });
  res.clearCookie(REFRESH_COOKIE_NAME, { httpOnly: true, sameSite: 'lax', path: '/' });
}

async function resolveProfile(supaUser: User): Promise<AuthUser> {
  const admin = getSupabaseAdmin();
  const meta = (supaUser.user_metadata ?? {}) as Record<string, unknown>;
  const fallbackAcademy = String(meta.academy_name ?? 'Partner Coaching Center');
  const fallbackDirector = String(meta.director_name ?? supaUser.email?.split('@')[0] ?? 'Director');
  const fallbackRole = String(meta.role ?? 'Academic Director');
  const fallbackPlan = String(meta.plan ?? 'Growth Academy');
  const fallbackCity = String(meta.city ?? 'Kota');

  const { data: existing } = await admin
    .from('profiles')
    .select('id, academy_name, director_name, email, role, plan, city')
    .eq('id', supaUser.id)
    .maybeSingle();

  if (existing) {
    return {
      id: String(existing.id),
      academyName: String(existing.academy_name),
      directorName: String(existing.director_name),
      email: String(existing.email),
      role: String(existing.role),
      plan: String(existing.plan),
      city: String(existing.city),
    };
  }

  // Upsert profile row if user signed up directly via Supabase Auth
  const email = supaUser.email ?? '';
  await admin.from('profiles').upsert({
    id: supaUser.id,
    academy_name: fallbackAcademy,
    director_name: fallbackDirector,
    email,
    role: fallbackRole,
    plan: fallbackPlan,
    city: fallbackCity,
  });

  return {
    id: supaUser.id,
    academyName: fallbackAcademy,
    directorName: fallbackDirector,
    email,
    role: fallbackRole,
    plan: fallbackPlan,
    city: fallbackCity,
  };
}

export async function getOptionalUser(req: Request, res?: Response): Promise<AuthUser | null> {
  if (!isSupabaseConfigured()) return null;

  const admin = getSupabaseAdmin();
  const cookies = parseCookies(req.headers.cookie);
  const accessToken = extractAccessToken(req);

  if (accessToken) {
    const { data, error } = await admin.auth.getUser(accessToken);
    if (!error && data.user) {
      return resolveProfile(data.user);
    }
  }

  const refreshToken = cookies[REFRESH_COOKIE_NAME];
  if (refreshToken) {
    const anon = getSupabaseAnon();
    const { data, error } = await anon.auth.refreshSession({ refresh_token: refreshToken });
    if (!error && data.session && data.user) {
      if (res) {
        setAuthCookies(res, data.session.access_token, data.session.refresh_token);
      }
      return resolveProfile(data.user);
    }
  }

  return null;
}

export async function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  if (!isSupabaseConfigured()) {
    res.status(503).json({
      error:
        'Supabase is not configured. Add SUPABASE_URL, SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY in .env.',
    });
    return;
  }

  try {
    const user = await getOptionalUser(req, res);
    if (!user) {
      res.status(401).json({
        error: 'Authentication required. Please sign in to the Director Console.',
      });
      return;
    }
    req.user = user;
    req.accessToken = extractAccessToken(req) ?? undefined;
    next();
  } catch (err) {
    res.status(401).json({ error: (err as Error).message || 'Authentication failed.' });
  }
}

export async function loginDirector(
  email: string,
  password: string,
): Promise<{ user: AuthUser; accessToken: string; refreshToken: string }> {
  const anon = getSupabaseAnon();
  const { data, error } = await anon.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });

  if (error || !data.session || !data.user) {
    throw new Error(error?.message || 'Invalid institute email or passcode.');
  }

  const user = await resolveProfile(data.user);
  return {
    user,
    accessToken: data.session.access_token,
    refreshToken: data.session.refresh_token,
  };
}

export async function registerDirector(input: {
  academyName: string;
  directorName: string;
  email: string;
  password: string;
  city: string;
  plan?: string;
}): Promise<{ user: AuthUser; accessToken: string; refreshToken: string }> {
  const admin = getSupabaseAdmin();
  const cleanEmail = input.email.trim().toLowerCase();
  const plan = input.plan?.trim() || 'Growth Academy';

  const { data: created, error: createError } = await admin.auth.admin.createUser({
    email: cleanEmail,
    password: input.password,
    email_confirm: true,
    user_metadata: {
      academy_name: input.academyName.trim(),
      director_name: input.directorName.trim(),
      city: input.city.trim() || 'Kota',
      role: 'Academic Director',
      plan,
    },
  });

  if (createError || !created.user) {
    throw new Error(createError?.message || 'Could not create institute account.');
  }

  const { error: profileError } = await admin.from('profiles').upsert({
    id: created.user.id,
    academy_name: input.academyName.trim(),
    director_name: input.directorName.trim(),
    email: cleanEmail,
    role: 'Academic Director',
    plan,
    city: input.city.trim() || 'Kota',
  });

  if (profileError) {
    throw new Error(`Account created, but profile setup failed: ${profileError.message}`);
  }

  return loginDirector(cleanEmail, input.password);
}
