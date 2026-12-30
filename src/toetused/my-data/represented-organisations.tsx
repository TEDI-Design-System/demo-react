import { Accordion } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { FieldList } from '../field-list/field-list';
import { formatDate, formatTime } from '../format/format';
import { TitledCard } from '../titled-card/titled-card';
import type { RepresentedOrganisation } from './my-data-api';

interface RepresentedOrganisationsProps {
  organisations: RepresentedOrganisation[];
  checkedAt: string;
}

export const RepresentedOrganisations = ({ organisations, checkedAt }: Readonly<RepresentedOrganisationsProps>) => {
  const { t } = useTranslation();

  return (
    <TitledCard
      title={t('toetused.myDataPage.organisations.title')}
      subtitle={t('toetused.myDataPage.organisations.subtitle', {
        date: formatDate(checkedAt),
        time: formatTime(checkedAt),
      })}
    >
      <Accordion itemGap={1}>
        {organisations.map(({ name, registryCode, role, representation, validFrom }, index) => (
          <Accordion.Item key={registryCode} defaultExpanded={index === 0}>
            <Accordion.Item.Header title={`${name}, ${registryCode}`} showExpandLabel={false} headingLevel={3} />
            <Accordion.Item.Content>
              <FieldList
                fields={[
                  {
                    label: t('toetused.myDataPage.organisations.fields.role'),
                    value: t(`toetused.myDataPage.organisations.role.${role}`),
                  },
                  {
                    label: t('toetused.myDataPage.organisations.fields.representation'),
                    value: t(`toetused.myDataPage.organisations.representation.${representation}`),
                  },
                  { label: t('toetused.myDataPage.organisations.fields.validFrom'), value: formatDate(validFrom) },
                ]}
              />
            </Accordion.Item.Content>
          </Accordion.Item>
        ))}
      </Accordion>
    </TitledCard>
  );
};
