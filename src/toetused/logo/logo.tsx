import { useTranslation } from 'react-i18next';

import { useSession } from '../session/use-session';
import { USERS } from '../session/users';
import styles from './logo.module.scss';
import shield from './shield.svg';
import shieldWhite from './shield-white.svg';

interface LogoProps {
  inverted?: boolean;
}

export const Logo = ({ inverted = false }: Readonly<LogoProps>) => {
  const { t } = useTranslation();
  const { session } = useSession();
  const isApplicant = !session || USERS[session.userId].roleId === 'applicant';

  return (
    <span className={styles['logo']}>
      <img src={inverted ? shieldWhite : shield} alt="logo" />
      <span>
        <span className={styles['logo__name']}>{t(isApplicant ? 'toetused.applicantTitle' : 'toetused.title')}</span>
        <span className={styles['logo__organisation']}>{t('toetused.organisation')}</span>
      </span>
    </span>
  );
};
