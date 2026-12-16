import { useNavigate } from '@tanstack/react-router';
import { Header, Separator, SideNav } from '@tedi-design-system/react/tedi';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import type { HeaderMenu } from '../app-header/app-header';
import { HeaderTop } from '../app-header/header-top';
import { LanguageMenu } from '../app-header/language-menu';
import { LogoLink } from '../app-header/logo-link';
import { useIsMobile } from '../app-shell/use-is-mobile';

interface PublicHeaderProps {
  menu: HeaderMenu;
  links: ReactNode;
}

export const PublicHeader = ({ menu, links }: Readonly<PublicHeaderProps>) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  return (
    <Header
      top={isMobile ? undefined : <HeaderTop />}
      toggle={isMobile ? <SideNav.Toggle menuOpen={menu.isOpen} toggleMenu={menu.onToggle} /> : undefined}
    >
      <Header.Logo logo={<LogoLink to="/toetused" />} logoDark={<LogoLink to="/toetused" inverted />} />
      {!isMobile && <Header.Center>{links}</Header.Center>}
      <Header.Actions>
        <LanguageMenu />
        {!isMobile && <Separator axis="vertical" />}
        <Header.Login
          md={{ label: t('toetused.session.login') }}
          onClick={() => void navigate({ to: '/toetused/login' })}
        />
      </Header.Actions>
    </Header>
  );
};
