import { isBreakpointBelow, useBreakpoint } from '@tedi-design-system/react/tedi';

export const useIsMobile = () => isBreakpointBelow(useBreakpoint(), 'lg');
