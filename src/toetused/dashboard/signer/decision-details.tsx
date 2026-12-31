import { Attachment, Button, Label, Text, TextGroup } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../i18n/use-language';
import { formatAmount, formatFileSize } from '../../format/format';
import styles from './decision-details.module.scss';
import type { Decision } from './signer-api';

interface DecisionDetailsProps {
  decision: Decision;
}

export const DecisionDetails = ({ decision }: Readonly<DecisionDetailsProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { outcome, allocatedAmount, requestedAmount, applicant, projectTitle, reasoning, document } = decision;

  const fields = [
    { label: t('toetused.signerDashboard.fields.outcome'), value: t(`toetused.signerDashboard.outcome.${outcome}`) },
    {
      label: t('toetused.signerDashboard.fields.allocatedAmount'),
      value: t('toetused.signerDashboard.allocatedOfRequested', {
        allocated: formatAmount(allocatedAmount, language),
        requested: formatAmount(requestedAmount, language),
      }),
    },
    { label: t('toetused.signerDashboard.fields.applicant'), value: `${applicant.name} (${applicant.registryCode})` },
    { label: t('toetused.signerDashboard.fields.project'), value: projectTitle },
    { label: t('toetused.signerDashboard.fields.reasoning'), value: reasoning },
  ];

  return (
    <div className={styles['decision-details']}>
      <TextGroup.List
        type="horizontal"
        labelWidth="12.25rem"
        rowGap="var(--layout-grid-gutters-08)"
        items={fields.map(({ label, value }) => ({
          label: (
            <Label as="span" isSmall>
              {label}
            </Label>
          ),
          value: <Text modifiers="small">{value}</Text>,
        }))}
      />
      <Attachment
        className={styles['decision-details__attachment']}
        name={document.name}
        fileSize={formatFileSize(document.size, language)}
        icon="description"
        actions={
          <Button visualType="neutral" size="small" icon="download">
            {t('toetused.signerDashboard.download', { name: document.name })}
          </Button>
        }
      />
    </div>
  );
};
