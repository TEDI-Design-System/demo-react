import { useTranslation } from 'react-i18next';

import { FieldList } from '../field-list/field-list';
import { formatDate } from '../format/format';
import { USERS } from '../session/users';
import { TitledCard } from '../titled-card/titled-card';
import type { MyData } from './my-data-api';

interface PersonalDetailsProps {
  myData: MyData;
}

export const PersonalDetails = ({ myData }: Readonly<PersonalDetailsProps>) => {
  const { t } = useTranslation();
  const { userId, personalCode, birthDate, residence, citizenship } = myData;

  return (
    <TitledCard title={t('toetused.myDataPage.personal.title')} subtitle={t('toetused.myDataPage.personal.subtitle')}>
      <FieldList
        fields={[
          { label: t('toetused.myDataPage.personal.name'), value: USERS[userId].name },
          { label: t('toetused.myDataPage.personal.personalCode'), value: personalCode },
          { label: t('toetused.myDataPage.personal.birthDate'), value: formatDate(birthDate) },
          { label: t('toetused.myDataPage.personal.residence'), value: residence },
          {
            label: t('toetused.myDataPage.personal.citizenship'),
            value: t(`toetused.myDataPage.citizenship.${citizenship}`),
          },
        ]}
      />
    </TitledCard>
  );
};
