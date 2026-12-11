import { Heading, Text, VerticalSpacing } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../../navigation/app-link/app-link';
import { useSession } from '../session/use-session';

// Placeholder until the Avaleht issue builds the real page
export const Home = () => {
  const { t } = useTranslation();
  const { session } = useSession();

  return (
    <VerticalSpacing>
      <Heading element="h1">{t('toetused.title')}</Heading>
      <Text>{t('toetused.intro')}</Text>
      <div>
        {session ? (
          <AppLink to="/toetused/toolaud" visualType="primary" underline={false}>
            {t('toetused.home.toDashboard')}
          </AppLink>
        ) : (
          <AppLink to="/toetused/login" visualType="primary" underline={false}>
            {t('toetused.home.login')}
          </AppLink>
        )}
      </div>
    </VerticalSpacing>
  );
};
