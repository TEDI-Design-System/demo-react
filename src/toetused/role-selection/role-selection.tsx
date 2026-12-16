import { useRouter } from '@tanstack/react-router';
import {
  Card,
  CardButton,
  Checkbox,
  Col,
  Heading,
  Icon,
  Row,
  Separator,
  StretchContent,
  Text,
  VerticalSpacing,
} from '@tedi-design-system/react/tedi';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useSession } from '../session/use-session';
import { useUserLabels } from '../session/use-user-labels';
import { ROLES, USER_IDS, type UserId, USERS } from '../session/users';
import styles from './role-selection.module.scss';

interface RoleSelectionProps {
  redirect?: string;
}

export const RoleSelection = ({ redirect }: Readonly<RoleSelectionProps>) => {
  const { t } = useTranslation();
  const { login } = useSession();
  const router = useRouter();
  const userLabels = useUserLabels();
  const [remember, setRemember] = useState(false);

  const selectUser = (userId: UserId) => {
    login(userId, remember);

    if (redirect) {
      void router.navigate({ href: redirect });
    } else {
      void router.navigate({ to: '/toetused/toolaud' });
    }
  };

  return (
    <Row justifyContent="center">
      <Col lg={8} xl={6}>
        <VerticalSpacing>
          <Heading element="h1">{t('toetused.roleSelection.title')}</Heading>
          <VerticalSpacing size={0.5}>
            {USER_IDS.map((userId) => {
              const { title, lead, details } = userLabels[userId];

              // Icon card layout from TEDI's CardButton stories, so CardButton's hover and active styles apply
              return (
                <CardButton key={userId} onClick={() => selectUser(userId)}>
                  <Card>
                    <Row gutter={0} className={styles['role-selection__row']}>
                      <Col width="auto" className={styles['role-selection__col']}>
                        <StretchContent>
                          <Card borderRadius={{ right: false }} borderless>
                            <Card.Content background="secondary">
                              <Icon name={ROLES[USERS[userId].roleId].icon} color="secondary" />
                            </Card.Content>
                          </Card>
                        </StretchContent>
                      </Col>
                      <Col width="auto" className={styles['role-selection__col']}>
                        <Separator axis="vertical" />
                      </Col>
                      <Col className={styles['role-selection__col']}>
                        <StretchContent>
                          <Card borderRadius={{ left: false }} borderless>
                            <Card.Content>
                              <span className={styles['role-selection__content']}>
                                <span className={styles['role-selection__text']}>
                                  <Text element="span" modifiers="bold">
                                    {title}
                                  </Text>
                                  <span className={styles['role-selection__details']}>
                                    <Text element="span" modifiers="small" color="tertiary">
                                      {lead}
                                    </Text>
                                    <Separator
                                      variant="dot-only"
                                      dotSize="small"
                                      color="secondary"
                                      spacing={{ left: 0.375, right: 0.375 }}
                                      element="span"
                                    />
                                    <Text element="span" modifiers="small" color="tertiary">
                                      {details}
                                    </Text>
                                  </span>
                                </span>
                                <span className={styles['role-selection__continue']}>
                                  {t('toetused.roleSelection.continue')}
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
            })}
          </VerticalSpacing>
          <Checkbox
            id="remember-role"
            value="remember"
            label={t('toetused.roleSelection.remember')}
            checked={remember}
            onChange={(_, checked) => setRemember(checked)}
          />
          <Text color="secondary">{t('toetused.roleSelection.hint')}</Text>
        </VerticalSpacing>
      </Col>
    </Row>
  );
};
