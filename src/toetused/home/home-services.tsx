import { Card, Col, Heading, HeadingWithIcon, Row, Text, VerticalSpacing } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { HOME_FEATURES } from './home-content';
import { HOME_SECTION_IDS } from './home-sections';
import styles from './home-services.module.scss';

export const HomeServices = () => {
  const { t } = useTranslation();

  return (
    <section id={HOME_SECTION_IDS.services} className={styles['home-services']}>
      <VerticalSpacing size={1.5} className={styles['home-services__container']}>
        <Heading element="h2">{t('toetused.home.services.title')}</Heading>
        <div>
          <Row gutterX={4} gutterY={3}>
            {HOME_FEATURES.map(({ id, icon }) => (
              <Col key={id} xs={12} md={6} xl={3}>
                <Card className={styles['home-services__card']}>
                  <Card.Content>
                    <VerticalSpacing>
                      <HeadingWithIcon name={icon} element="h3" modifiers="h4" headingColor="brand" iconColor="brand">
                        {t(`toetused.home.services.${id}.title`)}
                      </HeadingWithIcon>
                      <Text color="secondary">{t(`toetused.home.services.${id}.text`)}</Text>
                    </VerticalSpacing>
                  </Card.Content>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </VerticalSpacing>
    </section>
  );
};
