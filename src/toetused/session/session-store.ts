import { isUserId, type RoleId, ROLES, type UserId } from './users';

const STORAGE_KEY = 'toetused.session';

export interface Session {
  userId: UserId;
}

export interface SessionStore {
  getSession: () => Session | null;
  subscribe: (listener: () => void) => () => void;
  login: (userId: UserId, remember: boolean) => void;
  switchRole: (roleId: RoleId) => void;
  logout: () => void;
}

const readSession = (storage: Storage): Session | null => {
  const stored = storage.getItem(STORAGE_KEY);
  if (!stored) return null;

  try {
    const value: unknown = JSON.parse(stored);

    return typeof value === 'object' && value !== null && 'userId' in value && isUserId(value.userId)
      ? { userId: value.userId }
      : null;
  } catch {
    return null;
  }
};

// Fake session. A real application replaces this with a TARA login and a session held by its backend
export const createSessionStore = (): SessionStore => {
  const listeners = new Set<() => void>();
  const remembered = readSession(localStorage);
  // getSession must return the same object until the session changes, or useSyncExternalStore re-renders forever
  let session = remembered ?? readSession(sessionStorage);
  let storage = remembered ? localStorage : sessionStorage;

  const setSession = (next: Session | null) => {
    session = next;
    listeners.forEach((listener) => listener());
  };

  const storeSession = (next: Session) => {
    storage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSession(next);
  };

  const clearStorage = () => {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
  };

  return {
    getSession: () => session,
    subscribe: (listener) => {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
    login: (userId, remember) => {
      clearStorage();
      storage = remember ? localStorage : sessionStorage;
      storeSession({ userId });
    },
    switchRole: (roleId) => {
      if (!session) return;

      storeSession({ userId: ROLES[roleId].defaultUserId });
    },
    logout: () => {
      clearStorage();
      setSession(null);
    },
  };
};
