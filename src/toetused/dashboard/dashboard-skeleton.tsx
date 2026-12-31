import type { ReactNode } from 'react';

import { useUserId } from '../session/use-user-id';
import { type RoleId, USERS } from '../session/users';
import { ApplicantSkeleton } from './applicant/applicant-skeleton';
import { ProcessorSkeleton } from './processor/processor-skeleton';
import { SignerSkeleton } from './signer/signer-skeleton';

const SKELETONS: Record<RoleId, () => ReactNode> = {
  applicant: ApplicantSkeleton,
  processor: ProcessorSkeleton,
  signer: SignerSkeleton,
};

export const DashboardSkeleton = () => {
  const userId = useUserId();
  const RoleSkeleton = SKELETONS[USERS[userId].roleId];

  return <RoleSkeleton />;
};
