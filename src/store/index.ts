import { useSyncExternalStore } from 'react';
import type { AuthSession } from '@/types';
import { STORAGE_KEYS } from '@/utils/constants';
import { readStorage, writeStorage } from '@/utils/helpers';

type Listener = () => void;
type Updater<T> = T | ((previous: T) => T);

export interface Store<T> {
  getState: () => T;
  setState: (next: Updater<T>) => void;
  subscribe: (listener: Listener) => () => void;
}

interface StoreOptions {
  /** When set, state is loaded from and saved to localStorage under this key. */
  persistKey?: string;
}

/** Minimal external store (no dependencies) consumed through useStore(). */
export function createStore<T>(initialState: T, options: StoreOptions = {}): Store<T> {
  const { persistKey } = options;
  let state: T = persistKey ? readStorage<T>(persistKey, initialState) : initialState;
  const listeners = new Set<Listener>();

  return {
    getState: () => state,
    setState: (next) => {
      const value = typeof next === 'function' ? (next as (previous: T) => T)(state) : next;
      if (Object.is(value, state)) return;
      state = value;
      if (persistKey) writeStorage(persistKey, state);
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/** Subscribes a component to a store slice. The selector must return a stable reference. */
export function useStore<T, S>(store: Store<T>, selector: (state: T) => S): S {
  return useSyncExternalStore(
    store.subscribe,
    () => selector(store.getState()),
    () => selector(store.getState()),
  );
}

/* ------------------------------------------------------------------ */
/* App stores                                                          */
/* ------------------------------------------------------------------ */

export const EMPTY_SESSION: AuthSession = { token: null, user: null };

/** Signed-in session (token + user), persisted across reloads. */
export const sessionStore = createStore<AuthSession>(EMPTY_SESSION, {
  persistKey: STORAGE_KEYS.session,
});
