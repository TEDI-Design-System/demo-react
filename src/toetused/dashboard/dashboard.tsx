import type { ReactNode } from 'react';

import { useUserId } from '../session/use-user-id';
import { type RoleId, USERS } from '../session/users';
import { ApplicantDashboard } from './applicant/applicant-dashboard';
import { ProcessorDashboard } from './processor/processor-dashboard';
import { SignerDashboard } from './signer/signer-dashboard';

const DASHBOARDS: Record<RoleId, () => ReactNode> = {
  applicant: ApplicantDashboard,
  processor: ProcessorDashboard,
  signer: SignerDashboard,
};

export const Dashboard = () => {
  const userId = useUserId();
  const RoleDashboard = DASHBOARDS[USERS[userId].roleId];

  return <RoleDashboard />;
};
