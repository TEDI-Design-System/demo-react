import { Button, Modal } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { formatDate } from '../format/format';
import { FieldList } from './field-list';
import type { Representative } from './organisation-api';

interface RepresentativeDetailsProps {
  representative: Representative;
}

export const RepresentativeDetails = ({ representative }: Readonly<RepresentativeDetailsProps>) => {
  const { t } = useTranslation();

  return (
    <Modal>
      <Modal.Trigger>
        <Button size="small" visualType="secondary">
          {t('toetused.organisationPage.representatives.open')}
          <span className="visually-hidden"> {representative.name}</span>
        </Button>
      </Modal.Trigger>
      <Modal.Content position="right" width="sm">
        <Modal.Header title={representative.name} />
        <Modal.Body>
          <RepresentativeFields representative={representative} />
        </Modal.Body>
        {representative.role === 'authorised' && (
          <Modal.Footer>
            <Button visualType="neutral" color="danger">
              {t('toetused.organisationPage.representatives.details.remove')}
            </Button>
            <Button visualType="secondary" iconLeft="edit">
              {t('toetused.organisationPage.representatives.details.edit')}
            </Button>
          </Modal.Footer>
        )}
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
