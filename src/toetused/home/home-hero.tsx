import { Heading, StatusBadge, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../../navigation/app-link/app-link';
import { formatAmount, formatDate, formatNumber } from '../format/format';
import { COMMUNITY_ROUND_END } from '../mock-backend/fixtures/services';
import { useSession } from '../session/use-session';
import { KEY_FIGURES } from './home-content';
import styles from './home-hero.module.scss';
import { HOME_SECTION_IDS } from './home-sections';
import pattern from './pattern.svg';

export const HomeHero = () => {
  const { t, i18n } = useTranslation();
  const { session } = useSession();
  const { language } = i18n;

  const figureValues: Record<(typeof KEY_FIGURES)[number]['id'], (value: number) => string> = {
    projects: (value) => formatNumber(value, language),
    amount: (value) => formatAmount(value, language),
    processingTime: (value) => t('toetused.home.figures.days', { count: value, value: formatNumber(value, language) }),
  };

  return (
    <section className={styles['home-hero']}>
      <div className={styles['home-hero__container']}>
        <div className={styles['home-hero__text']}>
          <StatusBadge color="success" variant="filled-bordered">
            {t('toetused.home.deadline', { date: formatDate(COMMUNITY_ROUND_END) })}
          </StatusBadge>
          <Heading element="h1">{t('toetused.home.title')}</Heading>
          <Text>{t('toetused.home.intro')}</Text>
          <div className={styles['home-hero__actions']}>
            {session ? (
              <AppLink to="/toetused/toolaud" visualType="primary" underline={false}>
                {t('toetused.home.toDashboard')}
              </AppLink>
            ) : (
              <AppLink to="/toetused/login" visualType="primary" underline={false}>
                {t('toetused.home.loginAndApply')}
              </AppLink>
            )}
            <AppLink to="/toetused" hash={HOME_SECTION_IDS.successStories} visualType="secondary" underline={false}>
              {t('toetused.home.viewGrants')}
            </AppLink>
          </div>
          <dl className={styles['home-hero__figures']}>
            {KEY_FIGURES.map(({ id, value }) => (
              <div key={id} className={styles['home-hero__figure']}>
                <dt>
                  <Text element="span" modifiers="small" color="secondary">
                    {t(`toetused.home.figures.${id}`)}
                  </Text>
                </dt>
                <dd>
                  <Text element="span" modifiers="h3" color="brand">
                    {figureValues[id](value)}
                  </Text>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles['home-hero__pattern']}>
          <img src={pattern} alt="" width={654} height={654} />
        </div>
      </div>
    </section>
  );
};
