import { ACTIVITY } from './fixtures/activity';
import { APPLICATIONS } from './fixtures/applications';
import { NOTIFICATIONS } from './fixtures/notifications';
import { SERVICES } from './fixtures/services';

export const MOCK_DELAY_MS = 800;

export const PENDING_MS = 200;

const MOCK_ERROR_KEY = 'toetused.mockError';

export const store = {
  services: SERVICES,
  applications: APPLICATIONS,
  activity: ACTIVITY,
  notifications: NOTIFICATIONS,
};

export const respond = <T>(value: T, signal: AbortSignal): Promise<T> =>
  new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(signal.reason);
      return;
    }

    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };

    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort);

      if (sessionStorage.getItem(MOCK_ERROR_KEY) === '1') {
        reject(new Error(`Mock api error: ${MOCK_ERROR_KEY} is on`));
      } else {
        // A copy, like a parsed response: changing cached data must not change the store
        resolve(structuredClone(value));
      }
    }, MOCK_DELAY_MS);

    signal.addEventListener('abort', onAbort, { once: true });
  });
