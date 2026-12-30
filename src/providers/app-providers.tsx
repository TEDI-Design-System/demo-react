import {
  AccessibilityProvider,
  LabelProvider,
  PrintingProvider,
  ThemeProvider,
  ToastContainer,
} from '@tedi-design-system/react/tedi';
import type { ReactNode } from 'react';

import { useLanguage } from '../i18n/use-language';

interface AppProvidersProps {
  children: ReactNode;
}

const prefersDarkTheme = window.matchMedia('(prefers-color-scheme: dark)').matches;

// PrintingProvider and LabelProvider are required by TEDI components. ThemeProvider persists the theme itself.
export const AppProviders = ({ children }: Readonly<AppProvidersProps>) => {
  const { language } = useLanguage();

  return (
    // Used only when no theme is saved yet, so the OS preference applies on the first visit
    <ThemeProvider theme={prefersDarkTheme ? 'dark' : 'default'}>
      <PrintingProvider>
        <LabelProvider locale={language}>
          <AccessibilityProvider>
            {children}
            <ToastContainer />
          </AccessibilityProvider>
        </LabelProvider>
      </PrintingProvider>
    </ThemeProvider>
  );
};
