import { Button, Header, SideNav, Toggle, useTheme } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { LANGUAGES } from '../../i18n/i18n';
import { useLanguage } from '../../i18n/use-language';
import { AppLink } from '../../navigation/app-link/app-link';
import styles from './app-header.module.scss';
import shield from './shield.svg';
import shieldWhite from './shield-white.svg';

interface AppHeaderProps {
  isMobile: boolean;
  isMenuOpen: boolean;
  onMenuToggle: (isOpen: boolean) => void;
}

export const AppHeader = ({ isMobile, isMenuOpen, onMenuToggle }: Readonly<AppHeaderProps>) => {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();

  // Header.Logo's own `href` renders a plain <a>, so the link is inside the logo instead
  const logo = (shieldSrc: string) => (
    <AppLink to="/toetused" activeOptions={{ exact: true }} underline={false}>
      <span className={styles['app-header__logo']}>
        <img src={shieldSrc} alt="logo" />
        <span>
          <span className={styles['app-header__logo-name']}>{t('toetused.title')}</span>
          <span className={styles['app-header__logo-organisation']}>{t('toetused.organisation')}</span>
        </span>
      </span>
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
      <Toggle
        id="dark-mode"
        label={t('shell.darkMode')}
        labelPosition="left"
        checked={theme === 'dark'}
        onChange={(checked) => setTheme(checked ? 'dark' : 'default')}
      />
    </>
  );

  return (
    <Header
      top={isMobile ? undefined : top}
      toggle={isMobile ? <SideNav.Toggle menuOpen={isMenuOpen} toggleMenu={onMenuToggle} /> : undefined}
    >
      <Header.Logo logo={logo(shield)} logoDark={logo(shieldWhite)} />
      {isMobile && (
        <Header.Actions>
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
        </Header.Actions>
      )}
    </Header>
  );
};
