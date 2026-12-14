import { useNavigate } from '@tanstack/react-router';
import { Button, Header, isBreakpointBelow, Separator, SideNav, useBreakpoint } from '@tedi-design-system/react/tedi';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { LANGUAGES } from '../../i18n/i18n';
import { useLanguage } from '../../i18n/use-language';
import { AppLink } from '../../navigation/app-link/app-link';
import { Logo } from '../logo/logo';
import { useSession } from '../session/use-session';
import styles from './app-header.module.scss';
import { ApplicationSwitch } from './application-switch';
import { DarkModeToggle } from './dark-mode-toggle';
import { UserMenu } from './user-menu';

interface AppHeaderProps {
  // `public` is the header of pages outside the application shell: section links and a language menu
  variant?: 'app' | 'public';
  menu?: {
    isOpen: boolean;
    onToggle: (isOpen: boolean) => void;
  };
  links?: ReactNode;
}

export const AppHeader = ({ variant = 'app', menu, links }: Readonly<AppHeaderProps>) => {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLanguage();
  const { session } = useSession();
  const navigate = useNavigate();
  const isMobile = isBreakpointBelow(useBreakpoint(), 'lg');
  const isPublic = variant === 'public';

  // Header.Logo's own `href` renders a plain <a>, so the link is inside the logo instead
  const logo = (inverted: boolean) => (
    <AppLink to="/toetused" activeOptions={{ exact: true }} underline={false}>
      <Logo inverted={inverted} />
    </AppLink>
  );

  const top = (
    <div className={styles['app-header__top']}>
      <div className={styles['app-header__languages']}>
        {!isPublic &&
          LANGUAGES.filter((other) => other !== language).map((other) => (
            <Button
              key={other}
              visualType="link"
              underline
              size="small"
              lang={other}
              onClick={() => changeLanguage(other)}
            >
              {t(`languages.${other}.name`)}
            </Button>
          ))}
      </div>
      <ApplicationSwitch />
      <div className={styles['app-header__dark-mode']}>
        <DarkModeToggle id="dark-mode" />
      </div>
    </div>
  );

  const languageMenu = (
    <Header.Language
      currentLanguage={t(`languages.${language}.short`)}
      languages={LANGUAGES.map((option) => ({
        label: t(`languages.${option}.short`),
        'aria-label': t(`languages.${option}.name`),
        isSelected: option === language,
        onClick: ({ onToggle }) => {
          onToggle(false);
          changeLanguage(option);
        },
      }))}
    />
  );

  return (
    <Header
      className={styles['app-header']}
      top={isMobile ? undefined : top}
      toggle={isMobile && menu ? <SideNav.Toggle menuOpen={menu.isOpen} toggleMenu={menu.onToggle} /> : undefined}
    >
      <Header.Logo logo={logo(false)} logoDark={logo(true)} />
      {!isMobile && links && <Header.Center>{links}</Header.Center>}
      <Header.Actions>
        {(isMobile || isPublic) && languageMenu}
        {isPublic && !isMobile && <Separator axis="vertical" />}
        {session ? (
          <UserMenu session={session} isMobile={isMobile} />
        ) : (
          <Header.Login
            md={{ label: t('toetused.session.login') }}
            onClick={() => void navigate({ to: '/toetused/login' })}
          />
        )}
      </Header.Actions>
    </Header>
  );
};
