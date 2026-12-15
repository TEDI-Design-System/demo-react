import { createLink, type LinkComponent } from '@tanstack/react-router';
import { Link, type LinkProps } from '@tedi-design-system/react/tedi';

type TediAnchorLinkProps = LinkProps<'a'>;

const TediAnchorLink = (props: TediAnchorLinkProps) => <Link {...props} />;

const CreatedLink = createLink(TediAnchorLink);

export const AppLink: LinkComponent<typeof TediAnchorLink> = (props) => (
  <CreatedLink resetScroll={props.hash ? false : undefined} {...props} />
);
