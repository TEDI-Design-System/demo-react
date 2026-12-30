import { Button } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { FieldList } from '../field-list/field-list';
import { TitledCard } from '../titled-card/titled-card';
import type { Contact } from './my-data-api';

interface ContactDetailsProps {
  contact: Contact;
}

export const ContactDetails = ({ contact }: Readonly<ContactDetailsProps>) => {
  const { t } = useTranslation();
  const { email, phone, address, isRegisterAddress } = contact;

  return (
    <TitledCard
      title={t('toetused.myDataPage.contact.title')}
      subtitle={t('toetused.myDataPage.contact.subtitle')}
      action={
        <Button visualType="secondary" iconLeft="edit">
          {t('toetused.myDataPage.contact.edit')}
        </Button>
      }
    >
      <FieldList
        fields={[
          { label: t('toetused.myDataPage.contact.email'), value: email },
          { label: t('toetused.myDataPage.contact.phone'), value: phone },
          {
            label: t('toetused.myDataPage.contact.address'),
            value: isRegisterAddress ? t('toetused.myDataPage.contact.registerAddress', { address }) : address,
          },
        ]}
      />
    </TitledCard>
  );
};
