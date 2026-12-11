import type et from './locales/et.json';

import 'i18next';

// Types translation keys against the Estonian file, so `t('missing.key')` fails the type check
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: {
      translation: typeof et;
    };
  }
}
