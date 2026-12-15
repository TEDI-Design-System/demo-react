import { Footer, Link, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../../navigation/app-link/app-link';
import { HOME_SECTION_IDS } from '../home/home-sections';
import shieldWhite from '../logo/shield-white.svg';

const PHONE = '+372 600 0000';
const EMAIL = 'toetused@naidisamet.ee';
const ADDRESS = 'Ametikoha tn 1, Tallinn';

type FooterItem =
  | { label: string; hash: string; href?: never }
  | { label: string; href: string; hash?: never }
  // Points to a page that doesn't exist yet: shown as plain text
  | { label: string; hash?: never; href?: never };

interface FooterSection {
  heading: string;
  items: FooterItem[];
}

const FooterItemLink = ({ label, hash, href }: Readonly<FooterItem>) => {
  if (hash) {
    return (
      <AppLink to="/toetused" hash={hash} color="inverted">
        {label}
      </AppLink>
    );
  }

  if (href) {
    return (
      <Link href={href} color="inverted">
        {label}
      </Link>
    );
  }

  return <Text color="white">{label}</Text>;
};

export const PublicFooter = () => {
  const { t } = useTranslation();

  const sections: FooterSection[] = [
    {
      heading: t('toetused.footer.contact.heading'),
      items: [
        { label: t('toetused.organisation') },
        { label: ADDRESS },
        { label: PHONE, href: `tel:${PHONE.replaceAll(' ', '')}` },
        { label: EMAIL, href: `mailto:${EMAIL}` },
        { label: t('toetused.footer.contact.openingHours') },
      ],
    },
    {
      heading: t('toetused.footer.services.heading'),
      items: [
        { label: t('toetused.footer.services.communityProject') },
        { label: t('toetused.footer.services.hobbyEducation') },
        { label: t('toetused.footer.services.culturalEvent') },
        { label: t('toetused.footer.services.publicEventPermit') },
        { label: t('toetused.footer.services.all') },
      ],
    },
    {
      heading: t('toetused.footer.help.heading'),
      items: [
        { label: t('toetused.footer.help.userGuide') },
        { label: t('toetused.footer.help.faq'), hash: HOME_SECTION_IDS.faq },
        { label: t('toetused.footer.help.accessibility') },
        { label: t('toetused.footer.help.dataProtection') },
        { label: t('toetused.footer.help.cookies') },
      ],
    },
  ];

  return (
    <Footer>
      <Footer.Body columns={3}>
        {sections.map(({ heading, items }) => (
          <Footer.Section key={heading} heading={heading}>
            {items.map((item) => (
              <FooterItemLink key={item.label} {...item} />
            ))}
          </Footer.Section>
        ))}
      </Footer.Body>
      <Footer.Side placement="end">
        <img src={shieldWhite} alt={t('toetused.organisation')} />
      </Footer.Side>
    </Footer>
  );
};
