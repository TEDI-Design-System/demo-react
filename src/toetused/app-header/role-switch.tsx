import { Button, Dropdown, Text } from '@tedi-design-system/react/tedi';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { ROLE_IDS, type RoleId } from '../session/roles';
import styles from './role-switch.module.scss';

interface RoleSwitchProps {
  roleId: RoleId;
  onChange: (roleId: RoleId) => void;
}

export const RoleSwitch = ({ roleId, onChange }: Readonly<RoleSwitchProps>) => {
  const { t } = useTranslation();
  const labelId = useId();
  const buttonId = useId();

  return (
    <div className={styles['role-switch']}>
      <Text id={labelId} modifiers={['small', 'bold']}>
        {t('toetused.session.roleLabel')}
      </Text>
      <Dropdown placement="bottom-end">
        <Dropdown.Trigger>
          <Button
            id={buttonId}
            aria-labelledby={`${labelId} ${buttonId}`}
            visualType="link"
            underline={false}
            iconRight="expand_more"
          >
            {t(`toetused.session.roles.${roleId}.name`)}
          </Button>
        </Dropdown.Trigger>
        <Dropdown.Content>
          {ROLE_IDS.map((id, index) => (
            <Dropdown.Item key={id} index={index} active={id === roleId} onClick={() => onChange(id)}>
              {t(`toetused.session.roles.${id}.name`)}
            </Dropdown.Item>
          ))}
        </Dropdown.Content>
      </Dropdown>
    </div>
  );
};
