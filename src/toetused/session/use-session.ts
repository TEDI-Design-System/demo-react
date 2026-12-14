import { useRouteContext } from '@tanstack/react-router';
import { useSyncExternalStore } from 'react';

export const useSession = () => {
  const store = useRouteContext({ from: '__root__', select: (context) => context.session });
  const session = useSyncExternalStore(store.subscribe, store.getSession);

  return { session, login: store.login, switchRole: store.switchRole, logout: store.logout };
};
