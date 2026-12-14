import { Toggle, useTheme } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

interface DarkModeToggleProps {
  id: string;
}

export const DarkModeToggle = ({ id }: Readonly<DarkModeToggleProps>) => {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();

  return (
    <Toggle
      id={id}
      label={t('shell.darkMode')}
      labelPosition="left"
      checked={theme === 'dark'}
      onChange={(checked) => setTheme(checked ? 'dark' : 'default')}
    />
  );
};
