import { Button, Modal, Sheet } from '@tedi-design-system/react/tedi';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../app-shell/use-is-mobile';
import { FieldList } from '../field-list/field-list';
import { formatDate } from '../format/format';
import type { Representative } from './organisation-api';
import { RemoveRepresentative } from './remove-representative';

interface RepresentativeDetailsProps {
  representative: Representative;
}

export const RepresentativeDetails = ({ representative }: Readonly<RepresentativeDetailsProps>) => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);

  const openButton = (
    <Button size="small" visualType="secondary">
      {t('toetused.organisationPage.representatives.open')}
      <span className="visually-hidden"> {representative.name}</span>
    </Button>
  );
  const actions = representative.role === 'authorised' && (
    <>
      <RemoveRepresentative name={representative.name} onConfirm={() => setIsOpen(false)} />
      <Button visualType="secondary" iconLeft="edit">
        {t('toetused.organisationPage.representatives.details.edit')}
      </Button>
    </>
  );

  if (isMobile) {
    return (
      <Sheet open={isOpen} onToggle={setIsOpen}>
        <Sheet.Trigger>{openButton}</Sheet.Trigger>
        <Sheet.Content>
          <Sheet.Header title={representative.name} closeButton />
          <Sheet.Body>
            <RepresentativeFields representative={representative} />
          </Sheet.Body>
          {actions && <Sheet.Footer align="right">{actions}</Sheet.Footer>}
        </Sheet.Content>
      </Sheet>
    );
  }

  return (
    <Modal open={isOpen} onToggle={setIsOpen}>
      <Modal.Trigger>{openButton}</Modal.Trigger>
      <Modal.Content position="right" width="sm">
        <Modal.Header title={representative.name} />
        <Modal.Body>
          <RepresentativeFields representative={representative} />
        </Modal.Body>
        {actions && <Modal.Footer>{actions}</Modal.Footer>}
      </Modal.Content>
    </Modal>
  );
};

const RepresentativeFields = ({ representative }: Readonly<RepresentativeDetailsProps>) => {
  const { t } = useTranslation();
  const { personalCode, role, email } = representative;

  const fields = [
    { label: t('toetused.organisationPage.representatives.details.personalCode'), value: personalCode },
    {
      label: t('toetused.organisationPage.representatives.fields.role'),
      value: t(`toetused.organisationPage.representatives.role.${role}`),
    },
    {
      label: t('toetused.organisationPage.representatives.fields.rights'),
      value: t(`toetused.organisationPage.representatives.details.rights.${role}`),
    },
  ];

  if (representative.role === 'authorised') {
    const { validFrom, validUntil, grantedBy, grantedAt } = representative.authorisation;

    fields.push(
      {
        label: t('toetused.organisationPage.representatives.details.validity'),
        value: `${formatDate(validFrom)} – ${formatDate(validUntil)}`,
      },
      {
        label: t('toetused.organisationPage.representatives.details.grantedBy'),
        value: `${grantedBy}, ${formatDate(grantedAt)}`,
      },
    );
  }

  if (email) {
    fields.push({ label: t('toetused.organisationPage.representatives.details.email'), value: email });
  }

  return <FieldList fields={fields} />;
};
