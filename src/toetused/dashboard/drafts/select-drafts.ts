import type { Application } from '../dashboard-api';

export const selectDrafts = (applications: Application[]) =>
  applications.flatMap(({ draft, ...application }) =>
    application.status === 'draft' && draft ? [{ ...application, draft }] : [],
  );

export type Draft = ReturnType<typeof selectDrafts>[number];

export const draftProgress = ({ step, stepCount }: { step: number; stepCount: number }) =>
  stepCount > 0 ? Math.round((step / stepCount) * 100) : 0;
