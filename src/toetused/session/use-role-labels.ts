import { useTranslation } from 'react-i18next';

import { type RoleId, ROLES } from './roles';

export const useRoleLabels = () => {
  const { t } = useTranslation();

  return (roleId: RoleId) => {
    const lead = t(`toetused.session.roles.${roleId}.lead`, {
      userName: ROLES[roleId].userName,
      organisation: t('toetused.organisation'),
    });
    const details = t(`toetused.session.roles.${roleId}.details`);

    return { name: t(`toetused.session.roles.${roleId}.name`), lead, details, description: `${lead} • ${details}` };
  };
};
