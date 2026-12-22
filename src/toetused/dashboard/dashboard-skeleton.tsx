import { useUserId } from '../session/use-user-id';
import { USERS } from '../session/users';
import { ApplicantSkeleton } from './applicant/applicant-skeleton';
import { SignerSkeleton } from './signer/signer-skeleton';

export const DashboardSkeleton = () => {
  const userId = useUserId();

  return USERS[userId].roleId === 'signer' ? <SignerSkeleton /> : <ApplicantSkeleton />;
};
