import { Button, Dropdown } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import styles from './queue-row-menu.module.scss';

const ACTIONS = ['reassign', 'requestInfo', 'addNote', 'exportPdf'] as const;

interface QueueRowMenuProps {
  applicationNumber: string;
}

export const QueueRowMenu = ({ applicationNumber }: Readonly<QueueRowMenuProps>) => {
  const { t } = useTranslation();

  return (
    <Dropdown placement="bottom-end" width={268} className={styles['queue-row-menu']}>
      <Dropdown.Trigger>
        <Button visualType="neutral" icon="more_vert">
          {t('toetused.processorDashboard.menu.label', { number: applicationNumber })}
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Content>
        {ACTIONS.map((action, index) => (
          <Dropdown.Item key={action} index={index}>
            {t(`toetused.processorDashboard.menu.${action}`)}
          </Dropdown.Item>
        ))}
      </Dropdown.Content>
    </Dropdown>
  );
};
