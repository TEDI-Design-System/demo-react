import { Button, Header, SideNav } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { LANGUAGES } from '../../i18n/i18n';
import { useLanguage } from '../../i18n/use-language';
import { useIsMobile } from '../app-shell/use-is-mobile';
import { useSession } from '../session/use-session';
import styles from './app-header.module.scss';
import { HeaderTop } from './header-top';
import { LanguageMenu } from './language-menu';
import { LogoLink } from './logo-link';
import { UserMenu } from './user-menu';

export interface HeaderMenu {
  isOpen: boolean;
  onToggle: (isOpen: boolean) => void;
}

interface AppHeaderProps {
  menu: HeaderMenu;
}

export const AppHeader = ({ menu }: Readonly<AppHeaderProps>) => {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLanguage();
  const { session } = useSession();
  const isMobile = useIsMobile();

  const languageLinks = LANGUAGES.filter((other) => other !== language).map((other) => (
    <Button key={other} visualType="link" underline size="small" lang={other} onClick={() => changeLanguage(other)}>
      {t(`languages.${other}.name`)}
    </Button>
  ));

  return (
    <Header
      className={styles['app-header']}
      top={isMobile ? undefined : <HeaderTop start={languageLinks} />}
      toggle={isMobile ? <SideNav.Toggle menuOpen={menu.isOpen} toggleMenu={menu.onToggle} /> : undefined}
    >
      <Header.Logo logo={<LogoLink to="/toetused/toolaud" />} logoDark={<LogoLink to="/toetused/toolaud" inverted />} />
      <Header.Actions>
        {isMobile && <LanguageMenu />}
        {session && <UserMenu session={session} isMobile={isMobile} />}
      </Header.Actions>
    </Header>
  );
};
