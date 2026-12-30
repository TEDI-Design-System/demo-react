import { useNavigate } from '@tanstack/react-router';
import { Button, Header, Separator } from '@tedi-design-system/react/tedi';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../i18n/use-language';
import { AppLink } from '../../navigation/app-link/app-link';
import type { Session } from '../session/session-store';
import { useLogout } from '../session/use-logout';
import { useSession } from '../session/use-session';
import { useUserLabels } from '../session/use-user-labels';
import { isRoleId, ROLE_IDS, type RoleId, ROLES, USERS } from '../session/users';
import { DarkModeToggle } from './dark-mode-toggle';
import { RoleSwitch } from './role-switch';

interface UserMenuProps {
  session: Session;
  isMobile: boolean;
}

export const UserMenu = ({ session, isMobile }: Readonly<UserMenuProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { switchRole } = useSession();
  const logout = useLogout();
  const navigate = useNavigate();
  const userLabels = useUserLabels();
  // Header.Profile can't be closed from code: a new key remounts it closed
  const [menuKey, setMenuKey] = useState(0);
  const { name: userName, roleId } = USERS[session.userId];

  // Switching to a role logs in its default user, so that user describes the role
  const toRepresentative = (id: RoleId) => ({
    id,
    icon: ROLES[id].icon,
    name: t(`toetused.session.roles.${id}.name`),
    description: userLabels[ROLES[id].defaultUserId].description,
  });

  const changeRole = (nextRoleId: RoleId) => {
    if (nextRoleId === roleId) return;

    switchRole(nextRoleId);
    void navigate({ to: '/toetused/toolaud' });
  };

  const pageItems = (
    <>
      <AppLink to="/toetused/minu-andmed" underline={false} onClick={() => setMenuKey((key) => key + 1)}>
        {t('toetused.profileMenu.profile')}
      </AppLink>
      <Button visualType="link" underline={false}>
        {t('toetused.profileMenu.notificationSettings')}
      </Button>
    </>
  );

  if (isMobile) {
    return (
      <Header.Profile key={menuKey}>
        {/* Header.Role has no value prop: it keeps its own selection and starts from the first item.
            So the current role goes first, and the key remounts it when the role or the translated names change */}
        <Header.Role
          key={`${roleId}-${language}`}
          label={t('toetused.session.roleLabel')}
          showDescription={false}
          representatives={[roleId, ...ROLE_IDS.filter((id) => id !== roleId)].map(toRepresentative)}
          onRepresentativeChange={({ id }) => {
            if (isRoleId(id)) changeRole(id);
          }}
        />
        {pageItems}
        <DarkModeToggle id="dark-mode-mobile" />
        <Header.Logout size="default" onClick={logout} />
      </Header.Profile>
    );
  }

  return (
    <>
      <RoleSwitch roleId={roleId} onChange={changeRole} />
      <Separator axis="vertical" />
      <Header.Profile key={menuKey} showLabel label={userName}>
        {pageItems}
        <Separator />
        <Header.Logout onClick={logout} />
      </Header.Profile>
    </>
  );
};
