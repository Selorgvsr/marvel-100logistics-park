import type { AuthResponse, LoginPayload, RegisterPayload, User } from '@/types';
import { STORAGE_KEYS, USE_MOCK_API } from '@/utils/constants';
import { createId, readStorage, wait, writeStorage } from '@/utils/helpers';
import { api, ApiError } from './api';

/* ------------------------------------------------------------------ */
/* Mock implementation (VITE_USE_MOCK_API=true)                        */
/* Lets the UI run without a backend. It never stores passwords: any   */
/* password is accepted for a known or new email.                      */
/* ------------------------------------------------------------------ */

function readMockUsers(): User[] {
  return readStorage<User[]>(STORAGE_KEYS.mockUsers, []);
}

function saveMockUser(user: User): void {
  const others = readMockUsers().filter((u) => u.email !== user.email);
  writeStorage(STORAGE_KEYS.mockUsers, [...others, user]);
}

function nameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? email;
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

const mockAuth = {
  async login({ email }: LoginPayload): Promise<AuthResponse> {
    await wait(400);
    const normalized = email.trim().toLowerCase();
    const existing = readMockUsers().find((u) => u.email === normalized);
    const user: User = existing ?? {
      id: createId(),
      name: nameFromEmail(normalized),
      email: normalized,
      createdAt: new Date().toISOString(),
    };
    if (!existing) saveMockUser(user);
    return { token: `mock.${createId()}`, user };
  },

  async register({ name, email }: RegisterPayload): Promise<AuthResponse> {
    await wait(400);
    const normalized = email.trim().toLowerCase();
    if (readMockUsers().some((u) => u.email === normalized)) {
      throw new ApiError('An account with this email already exists.', 409);
    }
    const user: User = {
      id: createId(),
      name: name.trim(),
      email: normalized,
      createdAt: new Date().toISOString(),
    };
    saveMockUser(user);
    return { token: `mock.${createId()}`, user };
  },
};

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

export const authService = {
  login(payload: LoginPayload): Promise<AuthResponse> {
    return USE_MOCK_API
      ? mockAuth.login(payload)
      : api.post<AuthResponse>('/auth/login', payload, { auth: false });
  },

  register(payload: RegisterPayload): Promise<AuthResponse> {
    return USE_MOCK_API
      ? mockAuth.register(payload)
      : api.post<AuthResponse>('/auth/register', payload, { auth: false });
  },

  async logout(): Promise<void> {
    if (USE_MOCK_API) return;
    try {
      await api.post<void>('/auth/logout');
    } catch {
      /* the local session is cleared regardless */
    }
  },
};

/** Exposed for userService so profile edits stay in sync in mock mode. */
export const mockUserRegistry = { read: readMockUsers, save: saveMockUser };
