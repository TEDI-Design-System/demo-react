import { useTranslation } from 'react-i18next';

import { type UserId, USERS } from './users';

interface UserLabels {
  title: string;
  lead: string;
  details: string;
  description: string;
}

export const useUserLabels = (): Record<UserId, UserLabels> => {
  const { t } = useTranslation();

  const labels = (userId: UserId): UserLabels => {
    const { name, roleId } = USERS[userId];
    // The role decides what leads: an applicant's own name, an official's organisation
    const lead = t(`toetused.session.roles.${roleId}.lead`, {
      userName: name,
      organisation: t('toetused.organisation'),
    });
    const details = t(`toetused.session.users.${userId}.details`);

    return { title: t(`toetused.session.users.${userId}.title`), lead, details, description: `${lead} • ${details}` };
  };

  return { mari: labels('mari'), 'mari-new': labels('mari-new'), kaarel: labels('kaarel'), kati: labels('kati') };
};
