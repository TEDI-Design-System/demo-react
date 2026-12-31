export const ROLE_IDS = ['applicant', 'processor', 'signer'] as const;

export type RoleId = (typeof ROLE_IDS)[number];

export const isRoleId = (value: unknown): value is RoleId => ROLE_IDS.some((id) => id === value);

export const USER_IDS = ['mari', 'mari-new', 'kaarel', 'kati'] as const;

export type UserId = (typeof USER_IDS)[number];

export const isUserId = (value: unknown): value is UserId => USER_IDS.some((id) => id === value);

interface User {
  name: string;
  roleId: RoleId;
}

// Fake identity provider: the header needs the name synchronously, so users are not mock api data
export const USERS: Record<UserId, User> = {
  mari: { name: 'Mari Maasikas', roleId: 'applicant' },
  'mari-new': { name: 'Mari Maasikas', roleId: 'applicant' },
  kaarel: { name: 'Kaarel Kask', roleId: 'processor' },
  kati: { name: 'Kati Kask', roleId: 'signer' },
};

interface Role {
  icon: string;
  defaultUserId: UserId;
}

export const ROLES: Record<RoleId, Role> = {
  applicant: { icon: 'person', defaultUserId: 'mari' },
  processor: { icon: 'dashboard', defaultUserId: 'kaarel' },
  signer: { icon: 'signature', defaultUserId: 'kati' },
};
