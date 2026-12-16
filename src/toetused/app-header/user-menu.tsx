import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { Header, Separator } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '../../i18n/use-language';
import { dashboardQueries } from '../dashboard/dashboard-queries';
import type { Session } from '../session/session-store';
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
  const { switchRole, logout } = useSession();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const userLabels = useUserLabels();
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

  const handleLogout = () => {
    const { userId } = session;
    logout();
    // Removed only after the pages using the data have unmounted, or their queries would fetch it again
    void navigate({ to: '/toetused' }).then(() =>
      queryClient.removeQueries({ queryKey: dashboardQueries.user(userId) }),
    );
  };

  if (isMobile) {
    return (
      <Header.Profile>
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
        <DarkModeToggle id="dark-mode-mobile" />
        <Header.Logout size="default" onClick={handleLogout} />
      </Header.Profile>
    );
  }

  return (
    <>
      <RoleSwitch roleId={roleId} onChange={changeRole} />
      <Separator axis="vertical" />
      <Header.Profile showLabel label={userName}>
        <Header.Logout onClick={handleLogout} />
      </Header.Profile>
    </>
  );
};
