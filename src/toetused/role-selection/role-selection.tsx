import { useRouter } from '@tanstack/react-router';
import { Alert, Checkbox, Col, Heading, Row, Separator, Text } from '@tedi-design-system/react/tedi';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { IconCardButton } from '../icon-card-button/icon-card-button';
import { useSession } from '../session/use-session';
import { useUserLabels } from '../session/use-user-labels';
import { ROLES, USER_IDS, type UserId, USERS } from '../session/users';
import styles from './role-selection.module.scss';

interface RoleSelectionProps {
  redirect?: string;
  isSessionExpired: boolean;
}

export const RoleSelection = ({ redirect, isSessionExpired }: Readonly<RoleSelectionProps>) => {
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
        <div className={styles['role-selection']}>
          {isSessionExpired && (
            <Alert type="info" role="alert" title={t('toetused.roleSelection.expired.title')} titleElement="h2">
              {t('toetused.roleSelection.expired.text')}
            </Alert>
          )}
          <Heading element="h1">{t('toetused.roleSelection.title')}</Heading>
          <div className={styles['role-selection__users']}>
            {USER_IDS.map((userId) => {
              const { title, lead, details } = userLabels[userId];

              return (
                <IconCardButton
                  key={userId}
                  icon={ROLES[USERS[userId].roleId].icon}
                  title={title}
                  description={
                    <span className={styles['role-selection__details']}>
                      {lead}
                      <Separator
                        variant="dot-only"
                        dotSize="small"
                        color="secondary"
                        spacing={{ left: 0.375, right: 0.375 }}
                        element="span"
                      />
                      {details}
                    </span>
                  }
                  actionLabel={t('toetused.roleSelection.continue')}
                  onClick={() => selectUser(userId)}
                />
              );
            })}
          </div>
          <Checkbox
            id="remember-role"
            value="remember"
            label={t('toetused.roleSelection.remember')}
            checked={remember}
            onChange={(_, checked) => setRemember(checked)}
          />
          <Text color="secondary">{t('toetused.roleSelection.hint')}</Text>
        </div>
      </Col>
    </Row>
  );
};
