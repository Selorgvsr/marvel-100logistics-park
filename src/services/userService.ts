import { sessionStore } from '@/store';
import type { User } from '@/types';
import { USE_MOCK_API } from '@/utils/constants';
import { wait } from '@/utils/helpers';
import { api, ApiError } from './api';
import { mockUserRegistry } from './authService';

export type ProfileChanges = Partial<Pick<User, 'name'>>;

function requireSessionUser(): User {
  const { user } = sessionStore.getState();
  if (!user) throw new ApiError('You are not signed in.', 401);
  return user;
}

export const userService = {
  async getProfile(): Promise<User> {
    if (USE_MOCK_API) {
      await wait(250);
      return requireSessionUser();
    }
    return api.get<User>('/users/me');
  },

  async updateProfile(changes: ProfileChanges): Promise<User> {
    if (USE_MOCK_API) {
      await wait(250);
      const updated: User = { ...requireSessionUser(), ...changes };
      mockUserRegistry.save(updated);
      return updated;
    }
    return api.patch<User>('/users/me', changes);
  },
};
