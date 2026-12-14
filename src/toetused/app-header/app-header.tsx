import { Button, Header, isBreakpointBelow, SideNav, useBreakpoint } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { LANGUAGES } from '../../i18n/i18n';
import { useLanguage } from '../../i18n/use-language';
import { AppLink } from '../../navigation/app-link/app-link';
import { Logo } from '../logo/logo';
import { useSession } from '../session/use-session';
import styles from './app-header.module.scss';
import { DarkModeToggle } from './dark-mode-toggle';
import { UserMenu } from './user-menu';

interface AppHeaderProps {
  menu?: {
    isOpen: boolean;
    onToggle: (isOpen: boolean) => void;
  };
}

export const AppHeader = ({ menu }: Readonly<AppHeaderProps>) => {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLanguage();
  const { session } = useSession();
  const isMobile = isBreakpointBelow(useBreakpoint(), 'lg');

  // Header.Logo's own `href` renders a plain <a>, so the link is inside the logo instead
  const logo = (inverted: boolean) => (
    <AppLink to="/toetused" activeOptions={{ exact: true }} underline={false}>
      <Logo inverted={inverted} />
    </AppLink>
  );

  const top = (
    <>
      <div className={styles['app-header__languages']}>
        {LANGUAGES.filter((other) => other !== language).map((other) => (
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
      <DarkModeToggle id="dark-mode" />
    </>
  );

  return (
    <Header
      className={styles['app-header']}
      top={isMobile ? undefined : top}
      toggle={isMobile && menu ? <SideNav.Toggle menuOpen={menu.isOpen} toggleMenu={menu.onToggle} /> : undefined}
    >
      <Header.Logo logo={logo(false)} logoDark={logo(true)} />
      {(isMobile || session) && (
        <Header.Actions>
          {isMobile && (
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
          )}
          {session && <UserMenu session={session} isMobile={isMobile} />}
        </Header.Actions>
      )}
    </Header>
  );
};
