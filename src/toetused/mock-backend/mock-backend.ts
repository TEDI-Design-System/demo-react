import type { ApplicationRecord } from './application-record';
import { ACTIVITY } from './fixtures/activity';
import { APPLICATIONS } from './fixtures/applications';
import { CONTRACTS } from './fixtures/contracts';
import { DEADLINES } from './fixtures/deadlines';
import { NOTIFICATIONS } from './fixtures/notifications';
import { ORGANISATIONS } from './fixtures/organisations';
import { OTHER_APPLICATIONS } from './fixtures/other-applications';
import { PROFILES } from './fixtures/profiles';
import { QUEUE_APPLICATIONS } from './fixtures/queue-applications';
import { SERVICES } from './fixtures/services';

export const MOCK_DELAY_MS = 800;

export const PENDING_MS = 200;

const MOCK_ERROR_KEY = 'toetused.mockError';

const applications: ApplicationRecord[] = [...APPLICATIONS, ...OTHER_APPLICATIONS, ...QUEUE_APPLICATIONS];

export const store = {
  services: SERVICES,
  applications,
  contracts: CONTRACTS,
  organisations: ORGANISATIONS,
  profiles: PROFILES,
  activity: ACTIVITY,
  notifications: NOTIFICATIONS,
  deadlines: DEADLINES,
};

// '1' fails every call, a comma-separated list of resource names fails only those (e.g. 'services')
type Resource = keyof typeof store;

const shouldFail = (resource: Resource) => {
  const value = sessionStorage.getItem(MOCK_ERROR_KEY);

  return value === '1' || !!value?.split(',').includes(resource);
};

export const respond = <T>(resource: Resource, value: T, signal?: AbortSignal): Promise<T> =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }

    const onAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };

    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);

      if (shouldFail(resource)) {
        reject(new Error(`Mock api error: ${MOCK_ERROR_KEY} fails ${resource}`));
      } else {
        // A copy, like a parsed response: changing cached data must not change the store
        resolve(structuredClone(value));
      }
    }, MOCK_DELAY_MS);

    signal?.addEventListener('abort', onAbort, { once: true });
  });
