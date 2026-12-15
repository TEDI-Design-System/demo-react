import {
  Accordion,
  Alert,
  Heading,
  isBreakpointBelow,
  List,
  TableOfContents,
  Text,
  useBreakpoint,
  VerticalSpacing,
} from '@tedi-design-system/react/tedi';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../../navigation/app-link/app-link';
import { FAQ_IDS, STEP_IDS } from './home-content';
import styles from './home-guide.module.scss';
import { HOME_SECTION_IDS } from './home-sections';

const TOC_SECTION_IDS = [HOME_SECTION_IDS.howToApply, HOME_SECTION_IDS.conditions, HOME_SECTION_IDS.faq];

type TocSectionId = (typeof TOC_SECTION_IDS)[number];

export const HomeGuide = () => {
  const { t } = useTranslation();
  const isMobile = isBreakpointBelow(useBreakpoint(), 'lg');
  const [activeId, setActiveId] = useState<TocSectionId>(TOC_SECTION_IDS[0]);

  // Scroll spy as in TEDI's TableOfContents "Sticky in layout" story: the first section in the upper part of the
  // viewport is active, the last one once the page is scrolled to the bottom
  useEffect(() => {
    const visibility = new Map<string, boolean>();
    const isAtBottom = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    const pickActive = () => {
      const active = isAtBottom() ? TOC_SECTION_IDS.at(-1) : TOC_SECTION_IDS.find((id) => visibility.get(id));

      if (active) {
        setActiveId(active);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visibility.set(entry.target.id, entry.isIntersecting));
        pickActive();
      },
      { rootMargin: '0px 0px -55% 0px' },
    );

    TOC_SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);

      if (element) {
        observer.observe(element);
      }
    });

    window.addEventListener('scroll', pickActive, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', pickActive);
    };
  }, []);

  const tocLabels: Record<TocSectionId, string> = {
    [HOME_SECTION_IDS.howToApply]: t('toetused.home.howToApply.title'),
    [HOME_SECTION_IDS.conditions]: t('toetused.home.conditions.title'),
    [HOME_SECTION_IDS.faq]: t('toetused.home.faq.title'),
  };

  const tocItems = TOC_SECTION_IDS.map((id) => (
    <TableOfContents.Item key={id} id={id}>
      <AppLink to="/toetused" hash={id} underline={false} onClick={() => setActiveId(id)}>
        {tocLabels[id]}
      </AppLink>
    </TableOfContents.Item>
  ));

  return (
    <section className={styles['home-guide']}>
      <div className={styles['home-guide__container']}>
        {!isMobile && (
          <div className={styles['home-guide__toc']}>
            <TableOfContents heading={null} variant="transparent" activeId={activeId}>
              {tocItems}
            </TableOfContents>
          </div>
        )}
        <div className={styles['home-guide__content']}>
          <section id={HOME_SECTION_IDS.howToApply}>
            <VerticalSpacing>
              <Heading element="h2">{t('toetused.home.howToApply.title')}</Heading>
              <List element="ol" style="styled">
                {STEP_IDS.map((id) => (
                  <List.Item key={id}>{t(`toetused.home.howToApply.steps.${id}`)}</List.Item>
                ))}
              </List>
            </VerticalSpacing>
          </section>
          <section id={HOME_SECTION_IDS.conditions}>
            <VerticalSpacing>
              <Heading element="h2" modifiers="h3">
                {t('toetused.home.conditions.title')}
              </Heading>
              <Text color="secondary">{t('toetused.home.conditions.text')}</Text>
              <Alert type="info" title={t('toetused.home.conditions.noticeTitle')} titleElement="h3" role="none">
                {t('toetused.home.conditions.notice')}
              </Alert>
            </VerticalSpacing>
          </section>
          <section id={HOME_SECTION_IDS.faq}>
            <VerticalSpacing>
              <Heading element="h2" modifiers="h3">
                {t('toetused.home.faq.title')}
              </Heading>
              <Accordion>
                {FAQ_IDS.map((id, index) => (
                  <Accordion.Item key={id} defaultExpanded={index === 0}>
                    <Accordion.Item.Header
                      title={t(`toetused.home.faq.${id}.question`)}
                      showExpandLabel={false}
                      headingLevel={3}
                    />
                    <Accordion.Item.Content>{t(`toetused.home.faq.${id}.answer`)}</Accordion.Item.Content>
                  </Accordion.Item>
                ))}
              </Accordion>
            </VerticalSpacing>
          </section>
        </div>
      </div>
      {isMobile && (
        <TableOfContents.Collapsible activeId={activeId} hideOnScroll>
          {tocItems}
        </TableOfContents.Collapsible>
      )}
    </section>
  );
};
