import { AppLink } from '../../navigation/app-link/app-link';
import { Logo } from '../logo/logo';

interface LogoLinkProps {
  to: '/toetused' | '/toetused/toolaud';
  inverted?: boolean;
}

// Header.Logo's own `href` renders a plain <a>, so the link is inside the logo instead
export const LogoLink = ({ to, inverted = false }: Readonly<LogoLinkProps>) => (
  <AppLink to={to} activeOptions={{ exact: true }} underline={false}>
    <Logo inverted={inverted} />
  </AppLink>
);
