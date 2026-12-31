import { useRouter } from '@tanstack/react-router';
import { Button, Modal, Text } from '@tedi-design-system/react/tedi';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useLogout } from '../session/use-logout';

const SESSION_MS = 10 * 60_000;
const WARNING_MS = 2 * 60_000;
const CHECK_INTERVAL_MS = 1000;

export const SessionExpiry = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { logout, expireSession } = useLogout();
  const bodyId = useId();
  const deadlineRef = useRef(0);
  const [isWarningOpen, setIsWarningOpen] = useState(false);

  const restart = useCallback(() => {
    deadlineRef.current = Date.now() + SESSION_MS;
    setIsWarningOpen(false);
  }, []);

  useEffect(() => {
    deadlineRef.current = Date.now() + SESSION_MS;

    const interval = setInterval(() => {
      const remaining = deadlineRef.current - Date.now();

      if (remaining <= 0) expireSession();
      else if (remaining <= WARNING_MS) setIsWarningOpen(true);
    }, CHECK_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [expireSession]);

  useEffect(() => router.subscribe('onResolved', restart), [router, restart]);

  return (
    <Modal
      open={isWarningOpen}
      onToggle={(open) => {
        if (!open) restart();
      }}
    >
      <Modal.Content width="sm" aria-describedby={bodyId}>
        <Modal.Header title={t('toetused.sessionExpiry.title')} />
        <Modal.Body>
          <Text id={bodyId}>{t('toetused.sessionExpiry.text')}</Text>
        </Modal.Body>
        <Modal.Footer>
          <Button visualType="secondary" onClick={logout}>
            {t('toetused.sessionExpiry.logout')}
          </Button>
          <Button onClick={restart}>{t('toetused.sessionExpiry.continue')}</Button>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
};
