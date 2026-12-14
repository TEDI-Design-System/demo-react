import { AccessibilityProvider, LabelProvider, PrintingProvider, ThemeProvider } from '@tedi-design-system/react/tedi';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { DEFAULT_LANGUAGE, isLanguage } from '../i18n/i18n';

interface AppProvidersProps {
  children: ReactNode;
}

// PrintingProvider and LabelProvider are required by TEDI components. ThemeProvider persists the theme itself.
export const AppProviders = ({ children }: Readonly<AppProvidersProps>) => {
  const { i18n } = useTranslation();
  const locale = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : DEFAULT_LANGUAGE;

  return (
    <ThemeProvider>
      <PrintingProvider>
        <LabelProvider locale={locale}>
          <AccessibilityProvider>{children}</AccessibilityProvider>
        </LabelProvider>
      </PrintingProvider>
    </ThemeProvider>
  );
};
