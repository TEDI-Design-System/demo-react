import { Separator, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../app-shell/use-is-mobile';
import { TitledCard } from '../titled-card/titled-card';
import styles from './report-steps.module.scss';

const STEP_IDS = ['overview', 'costs', 'documents', 'submission'] as const;

export const ReportSteps = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <TitledCard title={t('toetused.reports.steps.title')}>
      <ol className={styles['report-steps']}>
        {STEP_IDS.map((id, index) => (
          <li key={id} className={styles['report-steps__item']}>
            {index > 0 && !isMobile && <Separator />}
            <div className={styles['report-steps__text']}>
              <Text modifiers="bold">
                {index + 1}. {t(`toetused.reports.steps.${id}.title`)}
              </Text>
              <Text color="secondary">{t(`toetused.reports.steps.${id}.text`)}</Text>
            </div>
          </li>
        ))}
      </ol>
    </TitledCard>
  );
};
