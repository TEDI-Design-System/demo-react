import { createFileRoute } from '@tanstack/react-router';
import { Heading, Text, VerticalSpacing } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

const Dashboard = () => {
  const { t } = useTranslation();

  return (
    <VerticalSpacing>
      <Heading element="h1">{t('toetused.title')}</Heading>
      <Text>{t('toetused.intro')}</Text>
    </VerticalSpacing>
  );
};

export const Route = createFileRoute('/toetused/_app/toolaud')({
  component: Dashboard,
});
