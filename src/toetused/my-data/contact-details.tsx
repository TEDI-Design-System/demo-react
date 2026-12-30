import { Button } from '@tedi-design-system/react/tedi';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useTranslation } from 'react-i18next';

import { FieldList } from '../field-list/field-list';
import { TitledCard } from '../titled-card/titled-card';
import { ContactForm } from './contact-form';
import type { MyData } from './my-data-api';

interface ContactDetailsProps {
  myData: MyData;
}

export const ContactDetails = ({ myData }: Readonly<ContactDetailsProps>) => {
  const { t } = useTranslation();
  const { email, phone, address, isRegisterAddress } = myData.contact;
  const [isEditing, setIsEditing] = useState(false);
  const editButtonRef = useRef<HTMLButtonElement>(null);

  const closeForm = () => {
    flushSync(() => setIsEditing(false));
    editButtonRef.current?.focus();
  };

  return (
    <TitledCard
      title={t('toetused.myDataPage.contact.title')}
      subtitle={t('toetused.myDataPage.contact.subtitle')}
      action={
        !isEditing && (
          <Button ref={editButtonRef} visualType="secondary" iconLeft="edit" onClick={() => setIsEditing(true)}>
            {t('toetused.myDataPage.contact.edit')}
          </Button>
        )
      }
    >
      {isEditing ? (
        <ContactForm myData={myData} onClose={closeForm} />
      ) : (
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
      )}
    </TitledCard>
  );
};
