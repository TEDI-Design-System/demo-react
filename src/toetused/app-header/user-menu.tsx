import { useNavigate } from '@tanstack/react-router';
import { Header, Separator } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../i18n/use-language';
import { isRoleId, ROLE_IDS, type RoleId, ROLES } from '../session/roles';
import type { Session } from '../session/session-store';
import { useRoleLabels } from '../session/use-role-labels';
import { useSession } from '../session/use-session';
import { DarkModeToggle } from './dark-mode-toggle';
import { RoleSwitch } from './role-switch';

interface UserMenuProps {
  session: Session;
  isMobile: boolean;
}

export const UserMenu = ({ session, isMobile }: Readonly<UserMenuProps>) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { switchRole, logout } = useSession();
  const navigate = useNavigate();
  const roleLabels = useRoleLabels();

  const toRepresentative = (roleId: RoleId) => {
    const { name, description } = roleLabels(roleId);

    return { id: roleId, icon: ROLES[roleId].icon, name, description };
  };

  const changeRole = (roleId: RoleId) => {
    if (roleId === session.roleId) return;

    switchRole(roleId);
    void navigate({ to: '/toetused/toolaud' });
  };

  const handleLogout = () => {
    logout();
    void navigate({ to: '/toetused' });
  };

  if (isMobile) {
    return (
      <Header.Profile>
        {/* Header.Role has no value prop: it keeps its own selection and starts from the first item.
            So the current role goes first, and the key remounts it when the role or the translated names change */}
        <Header.Role
          key={`${session.roleId}-${language}`}
          label={t('toetused.session.roleLabel')}
          showDescription={false}
          representatives={[session.roleId, ...ROLE_IDS.filter((id) => id !== session.roleId)].map(toRepresentative)}
          onRepresentativeChange={({ id }) => {
            if (isRoleId(id)) changeRole(id);
          }}
        />
        <DarkModeToggle id="dark-mode-mobile" />
        <Header.Logout size="default" onClick={handleLogout} />
      </Header.Profile>
    );
  }

  return (
    <>
      <RoleSwitch roleId={session.roleId} onChange={changeRole} />
      <Separator axis="vertical" />
      <Header.Profile showLabel label={ROLES[session.roleId].userName}>
        <Header.Logout onClick={handleLogout} />
      </Header.Profile>
    </>
  );
};
