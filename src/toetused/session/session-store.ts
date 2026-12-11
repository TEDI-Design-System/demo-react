import { isRoleId, type RoleId } from './roles';

const STORAGE_KEY = 'toetused.session';

export interface Session {
  roleId: RoleId;
}

export interface SessionStore {
  getSession: () => Session | null;
  subscribe: (listener: () => void) => () => void;
  login: (roleId: RoleId, remember: boolean) => void;
  switchRole: (roleId: RoleId) => void;
  logout: () => void;
}

const readSession = (storage: Storage): Session | null => {
  const roleId = storage.getItem(STORAGE_KEY);

  return isRoleId(roleId) ? { roleId } : null;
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
    login: (roleId, remember) => {
      clearStorage();
      storage = remember ? localStorage : sessionStorage;
      storage.setItem(STORAGE_KEY, roleId);
      setSession({ roleId });
    },
    switchRole: (roleId) => {
      if (!session) return;

      storage.setItem(STORAGE_KEY, roleId);
      setSession({ roleId });
    },
    logout: () => {
      clearStorage();
      setSession(null);
    },
  };
};
