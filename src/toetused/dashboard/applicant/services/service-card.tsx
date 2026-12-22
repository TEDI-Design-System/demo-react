import { Button, Card, HeadingWithIcon, Separator, StatusBadge, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../../../i18n/use-language';
import { formatDate, formatTime } from '../../../format/format';
import type { Service } from '../dashboard-api';
import { AVAILABILITY_COLORS, useServiceAvailability } from './service-availability';
import styles from './service-card.module.scss';

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard = ({ service }: Readonly<ServiceCardProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { status } = useServiceAvailability();
  const { id, icon, availability, deadline } = service;

  return (
    <Card className={styles['service-card']}>
      <Card.Content className={styles['service-card__content']}>
        <div className={styles['service-card__body']}>
          <HeadingWithIcon name={icon} element="h3" modifiers="h4" headingColor="brand" iconColor="brand">
            {t(`toetused.services.${id}.name`)}
          </HeadingWithIcon>
          <StatusBadge color={AVAILABILITY_COLORS[availability]}>{status(service)}</StatusBadge>
          <Text color="secondary">{t(`toetused.services.${id}.description`)}</Text>
          <Button visualType={availability === 'opens' ? 'secondary' : 'primary'}>
            {t(availability === 'opens' ? 'toetused.dashboard.readMore' : 'toetused.dashboard.startApplying')}
          </Button>
        </div>
        {availability === 'open' && deadline && (
          <div className={styles['service-card__footer']}>
            <Separator />
            <Text modifiers="small" color="secondary">
              {t('toetused.dashboard.deadline', {
                date: formatDate(deadline, language),
                time: formatTime(deadline, language),
              })}
            </Text>
          </div>
        )}
      </Card.Content>
    </Card>
  );
};
