import { Separator, TextGroup } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { formatDate } from '../format/format';
import { TitledCard } from '../titled-card/titled-card';
import type { Organisation } from './organisation-api';
import styles from './organisation-details.module.scss';

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

interface OrganisationDetailsProps {
  organisation: Organisation;
}

export const OrganisationDetails = ({ organisation }: Readonly<OrganisationDetailsProps>) => {
  const { t } = useTranslation();
  const { name, registryCode, legalForm, address, activityAreas, bankAccount, updatedAt, representatives } =
    organisation;

  const boardMembers = representatives.filter(({ role }) => role === 'board-member');

  return (
    <TitledCard title={name} subtitle={t('toetused.organisationPage.details.updated', { date: formatDate(updatedAt) })}>
      <div className={styles['organisation-details']}>
        <FieldList
          fields={[
            { label: t('toetused.organisationPage.fields.registryCode'), value: registryCode },
            {
              label: t('toetused.organisationPage.fields.legalForm'),
              value: t(`toetused.organisationPage.legalForm.${legalForm}`),
            },
            { label: t('toetused.organisationPage.fields.address'), value: address },
            {
              label: t('toetused.organisationPage.fields.activityAreas'),
              value: capitalise(
                activityAreas.map((area) => t(`toetused.organisationPage.activityArea.${area}`)).join(', '),
              ),
            },
          ]}
        />
        <Separator axis="vertical" className={styles['organisation-details__separator']} />
        <FieldList
          fields={[
            {
              label: t('toetused.organisationPage.fields.boardMembers'),
              value: boardMembers.map((member) => member.name).join(', '),
            },
            { label: t('toetused.organisationPage.fields.bankAccount'), value: bankAccount },
          ]}
        />
      </div>
    </TitledCard>
  );
};

interface FieldListProps {
  fields: { label: string; value: string }[];
}

const FieldList = ({ fields }: Readonly<FieldListProps>) => (
  <TextGroup.List
    type="vertical"
    sm={{ type: 'horizontal', labelWidth: '12.25rem' }}
    rowGap="var(--organisation-details-row-gap)"
    items={fields}
  />
);
