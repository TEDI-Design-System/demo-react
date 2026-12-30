import { useTranslation } from 'react-i18next';

import { FieldList } from '../field-list/field-list';
import { formatDate } from '../format/format';
import { USERS } from '../session/users';
import { TitledCard } from '../titled-card/titled-card';
import type { Profile } from './profile-api';

interface PersonalDetailsProps {
  profile: Profile;
}

export const PersonalDetails = ({ profile }: Readonly<PersonalDetailsProps>) => {
  const { t } = useTranslation();
  const { userId, personalCode, birthDate, residence, citizenship } = profile;

  return (
    <TitledCard title={t('toetused.profilePage.personal.title')} subtitle={t('toetused.profilePage.personal.subtitle')}>
      <FieldList
        fields={[
          { label: t('toetused.profilePage.personal.name'), value: USERS[userId].name },
          { label: t('toetused.profilePage.personal.personalCode'), value: personalCode },
          { label: t('toetused.profilePage.personal.birthDate'), value: formatDate(birthDate) },
          { label: t('toetused.profilePage.personal.residence'), value: residence },
          {
            label: t('toetused.profilePage.personal.citizenship'),
            value: t(`toetused.profilePage.citizenship.${citizenship}`),
          },
        ]}
      />
    </TitledCard>
  );
};
