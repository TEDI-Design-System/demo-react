import { Button } from '@tedi-design-system/react/tedi';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useTranslation } from 'react-i18next';

import { FieldList } from '../field-list/field-list';
import { TitledCard } from '../titled-card/titled-card';
import { ContactForm } from './contact-form';
import type { Profile } from './profile-api';

interface ContactDetailsProps {
  profile: Profile;
}

export const ContactDetails = ({ profile }: Readonly<ContactDetailsProps>) => {
  const { t } = useTranslation();
  const { email, phone, address, isRegisterAddress } = profile.contact;
  const [isEditing, setIsEditing] = useState(false);
  const editButtonRef = useRef<HTMLButtonElement>(null);

  const closeForm = () => {
    flushSync(() => setIsEditing(false));
    editButtonRef.current?.focus();
  };

  return (
    <TitledCard
      title={t('toetused.profilePage.contact.title')}
      subtitle={t('toetused.profilePage.contact.subtitle')}
      action={
        !isEditing && (
          <Button ref={editButtonRef} visualType="secondary" iconLeft="edit" onClick={() => setIsEditing(true)}>
            {t('toetused.profilePage.contact.edit')}
          </Button>
        )
      }
    >
      {isEditing ? (
        <ContactForm profile={profile} onClose={closeForm} />
      ) : (
        <FieldList
          fields={[
            { label: t('toetused.profilePage.contact.email'), value: email },
            { label: t('toetused.profilePage.contact.phone'), value: phone },
            {
              label: t('toetused.profilePage.contact.address'),
              value: isRegisterAddress ? t('toetused.profilePage.contact.registerAddress', { address }) : address,
            },
          ]}
        />
      )}
    </TitledCard>
  );
};
