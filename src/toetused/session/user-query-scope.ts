import type { UserId } from './users';

// Keys of a user's data start with this, so logout can drop all of it at once
export const userQueryScope = (userId: UserId) => ['user', userId] as const;
