import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import { CatchBoundary } from '@tanstack/react-router';
import { type ReactNode, Suspense, useCallback } from 'react';

import { RetryAlert } from '../retry-alert';

const getResetKey = () => 'section';

interface DashboardSectionProps {
  fallback: ReactNode;
  errorTitle: string;
  children: ReactNode;
}

export const DashboardSection = ({ fallback, errorTitle, children }: Readonly<DashboardSectionProps>) => {
  // CatchBoundary renders errorComponent as a component: a new function would remount the Alert on every render
  const errorComponent = useCallback(
    ({ reset }: { reset: () => void }) => <SectionError title={errorTitle} reset={reset} />,
    [errorTitle],
  );

  return (
    <CatchBoundary getResetKey={getResetKey} errorComponent={errorComponent}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </CatchBoundary>
  );
};

interface SectionErrorProps {
  title: string;
  reset: () => void;
}

const SectionError = ({ title, reset }: Readonly<SectionErrorProps>) => {
  const { reset: resetQueryErrors } = useQueryErrorResetBoundary();

  const retry = () => {
    resetQueryErrors();
    reset();
  };

  return <RetryAlert title={title} onRetry={retry} />;
};
