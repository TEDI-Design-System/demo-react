import { isBreakpointBelow, useBreakpoint } from '@tedi-design-system/react/tedi';

// Below xxl the side column is too narrow for the calendar and alerts, so sections stack in one column
export const useIsTwoColumn = () => !isBreakpointBelow(useBreakpoint(), 'xxl');
