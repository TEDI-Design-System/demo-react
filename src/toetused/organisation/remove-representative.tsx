import { Button, Modal, Sheet, Text } from '@tedi-design-system/react/tedi';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../app-shell/use-is-mobile';
import styles from './remove-representative.module.scss';

interface RemoveRepresentativeProps {
  name: string;
  onConfirm: () => void;
}

export const RemoveRepresentative = ({ name, onConfirm }: Readonly<RemoveRepresentativeProps>) => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const bodyId = useId();

  const title = t('toetused.organisationPage.representatives.removal.title');
  const text = <Text id={bodyId}>{t('toetused.organisationPage.representatives.removal.text', { name })}</Text>;
  const openButton = (
    <Button visualType="neutral" color="danger">
      {t('toetused.organisationPage.representatives.removal.remove')}
    </Button>
  );
  const cancelButton = (
    <Button visualType="secondary">{t('toetused.organisationPage.representatives.removal.cancel')}</Button>
  );
  const confirmButton = (
    <Button color="danger" onClick={onConfirm}>
      {t('toetused.organisationPage.representatives.removal.remove')}
    </Button>
  );

  if (isMobile) {
    return (
      <Sheet>
        <Sheet.Trigger>{openButton}</Sheet.Trigger>
        <Sheet.Content>
          <Sheet.Header title={title} closeButton />
          <Sheet.Body>{text}</Sheet.Body>
          <Sheet.Footer fullWidth>
            <div className={styles['remove-representative__actions']}>
              <Sheet.Closer>{cancelButton}</Sheet.Closer>
              <Sheet.Closer>{confirmButton}</Sheet.Closer>
            </div>
          </Sheet.Footer>
        </Sheet.Content>
      </Sheet>
    );
  }

  return (
    <Modal>
      <Modal.Trigger>{openButton}</Modal.Trigger>
      <Modal.Content width="sm" aria-describedby={bodyId}>
        <Modal.Header title={title} />
        <Modal.Body>{text}</Modal.Body>
        <Modal.Footer>
          <Modal.Closer>{cancelButton}</Modal.Closer>
          <Modal.Closer>{confirmButton}</Modal.Closer>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
};
