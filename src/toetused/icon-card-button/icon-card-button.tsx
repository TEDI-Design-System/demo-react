import { Card, CardButton, Col, Icon, Row, Separator, StretchContent, Text } from '@tedi-design-system/react/tedi';
import type { ReactNode } from 'react';

import styles from './icon-card-button.module.scss';

interface IconCardButtonProps {
  icon: string;
  title: string;
  description: ReactNode;
  actionLabel?: string;
  onClick?: () => void;
}

export const IconCardButton = ({ icon, title, description, actionLabel, onClick }: Readonly<IconCardButtonProps>) => (
  <CardButton onClick={onClick}>
    <Card>
      <Row gutter={0} className={styles['icon-card-button__row']}>
        <Col width="auto" className={styles['icon-card-button__col']}>
          <StretchContent>
            <Card borderRadius={{ right: false }} borderless>
              <Card.Content background="secondary">
                <Icon name={icon} color="secondary" />
              </Card.Content>
            </Card>
          </StretchContent>
        </Col>
        <Col width="auto" className={styles['icon-card-button__col']}>
          <Separator axis="vertical" />
        </Col>
        <Col className={styles['icon-card-button__col']}>
          <StretchContent>
            <Card borderRadius={{ left: false }} borderless>
              <Card.Content>
                <span className={styles['icon-card-button__content']}>
                  <span className={styles['icon-card-button__text']}>
                    <Text element="span" modifiers="bold">
                      {title}
                    </Text>
                    <Text element="span" modifiers="small" color="tertiary">
                      {description}
                    </Text>
                  </span>
                  <span className={styles['icon-card-button__action']}>
                    {actionLabel}
                    <Icon name="arrow_forward" size={18} color="inherit" />
                  </span>
                </span>
              </Card.Content>
            </Card>
          </StretchContent>
        </Col>
      </Row>
    </Card>
  </CardButton>
);
