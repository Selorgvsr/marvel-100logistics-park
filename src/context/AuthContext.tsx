import { createContext, useCallback, useMemo, type ReactNode } from 'react';
import { authService } from '@/services/authService';
import { EMPTY_SESSION, sessionStore, useStore } from '@/store';
import type { AuthSession, LoginPayload, RegisterPayload, User } from '@/types';

export interface AuthContextValue {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<User>;
  register: (payload: RegisterPayload) => Promise<User>;
  logout: () => Promise<void>;
  /** Replaces the cached user after a profile update. */
  setUser: (user: User) => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

const selectSession = (session: AuthSession) => session;

export function AuthProvider({ children }: { children: ReactNode }) {
  const session = useStore(sessionStore, selectSession);

  const login = useCallback(async (payload: LoginPayload) => {
    const { token, user } = await authService.login(payload);
    sessionStore.setState({ token, user });
    return user;
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const { token, user } = await authService.register(payload);
    sessionStore.setState({ token, user });
    return user;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    sessionStore.setState(EMPTY_SESSION);
  }, []);

  const setUser = useCallback((user: User) => {
    sessionStore.setState((previous) => ({ ...previous, user }));
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session.user,
      token: session.token,
      isAuthenticated: Boolean(session.token && session.user),
      login,
      register,
      logout,
      setUser,
    }),
    [session, login, register, logout, setUser],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}
