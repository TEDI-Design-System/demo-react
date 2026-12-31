import { getRouteApi } from '@tanstack/react-router';

const appRoute = getRouteApi('/toetused/_app');

// The user the page was loaded for, not the live session: on logout or role switch the session changes before the page leaves
export const useUserId = () => appRoute.useRouteContext({ select: ({ userId }) => userId });
