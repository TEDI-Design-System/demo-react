import {
  Card,
  Carousel,
  Heading,
  HideAt,
  Separator,
  ShowAt,
  StatusBadge,
  Text,
  VerticalSpacing,
} from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { formatAmount, formatNumber } from '../format/format';
import { SUCCESS_STORIES } from './home-content';
import { HOME_SECTION_IDS } from './home-sections';
import styles from './home-success-stories.module.scss';
import pattern from './pattern.svg';

const TITLE_ID = 'success-stories-title';

export const HomeSuccessStories = () => {
  const { t, i18n } = useTranslation();
  const { language } = i18n;

  return (
    <section id={HOME_SECTION_IDS.successStories} className={styles['home-success-stories']}>
      <div className={styles['home-success-stories__container']}>
        <Carousel ariaLabelledBy={TITLE_ID}>
          <Carousel.Header>
            <VerticalSpacing size={0}>
              <Heading element="h2" modifiers={['h1']} id={TITLE_ID}>
                {t('toetused.home.successStories.title')}
              </Heading>
              <Text color="secondary">{t('toetused.home.successStories.description')}</Text>
            </VerticalSpacing>
          </Carousel.Header>
          <Carousel.Content slidesPerView={{ xs: 1, md: 2.5, lg: 3.5, xl: 4.5 }} loop={false}>
            {SUCCESS_STORIES.map(({ id, category, result, resultCount, amount, pattern: crop }) => (
              <Card key={id} className={styles['home-success-stories__card']}>
                <Card.Content>
                  <VerticalSpacing size={0.5}>
                    <div
                      className={`${styles['home-success-stories__picture']} ${styles[`home-success-stories__picture--${crop}`]}`}
                    >
                      <img src={pattern} alt="" width={654} height={654} />
                    </div>
                    <div className={styles['home-success-stories__text']}>
                      <StatusBadge color="brand">
                        {t(`toetused.home.successStories.categories.${category}`)}
                      </StatusBadge>
                      <Heading element="h3" modifiers="h4">
                        {t(`toetused.home.successStories.stories.${id}`)}
                      </Heading>
                      <div className={styles['home-success-stories__result']}>
                        <Text element="span" modifiers="small" color="secondary">
                          {t(`toetused.home.successStories.results.${result}`, {
                            count: resultCount,
                            value: formatNumber(resultCount, language),
                          })}
                        </Text>
                        <Separator
                          variant="dot-only"
                          dotSize="small"
                          color="secondary"
                          spacing={{ left: 0.5, right: 0.5 }}
                          element="span"
                        />
                        <Text element="span" modifiers="small" color="secondary">
                          {formatAmount(amount, language)}
                        </Text>
                      </div>
                    </div>
                  </VerticalSpacing>
                </Card.Content>
              </Card>
            ))}
          </Carousel.Content>
          <HideAt lg>
            <Carousel.Footer className={styles['home-success-stories__footer']}>
              <Carousel.Indicators withArrows />
            </Carousel.Footer>
          </HideAt>
          <ShowAt lg>
            <Carousel.Footer>
              <Carousel.Indicators />
              <Carousel.Navigation />
            </Carousel.Footer>
          </ShowAt>
        </Carousel>
      </div>
    </section>
  );
};
