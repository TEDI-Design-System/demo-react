export const ROLE_IDS = ['applicant', 'processor', 'signer'] as const;

export type RoleId = (typeof ROLE_IDS)[number];

export const isRoleId = (value: unknown): value is RoleId => ROLE_IDS.some((id) => id === value);

interface Role {
  icon: string;
  userName: string;
}

export const ROLES: Record<RoleId, Role> = {
  applicant: { icon: 'person', userName: 'Mari Maasikas' },
  processor: { icon: 'dashboard', userName: 'Kaarel Kask' },
  signer: { icon: 'signature', userName: 'Kati Kask' },
};
