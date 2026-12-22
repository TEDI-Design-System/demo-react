import { useSuspenseQuery } from '@tanstack/react-query';
import { Heading, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../app-shell/use-is-mobile';
import { useUserId } from '../../session/use-user-id';
import { USERS } from '../../session/users';
import type { Decision } from './signer-api';
import { SignerDecisions } from './signer-decisions';
import layout from './signer-layout.module.scss';
import { signerQueries } from './signer-queries';
import { SignerSummary } from './signer-summary';

const countPending = (decisions: Decision[]) => decisions.filter(({ status }) => status === 'pending').length;

export const SignerDashboard = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const userId = useUserId();
  const { data: count } = useSuspenseQuery({ ...signerQueries.decisions(userId), select: countPending });
  const [firstName] = USERS[userId].name.split(' ');

  return (
    <div className={layout['signer-layout']}>
      <div className={layout['signer-layout__heading']}>
        <Heading element="h1">{t('toetused.signerDashboard.title')}</Heading>
        <Text color="secondary" lg={{ modifiers: 'small' }}>
          {isMobile
            ? t('toetused.signerDashboard.pendingShort', { count })
            : t('toetused.signerDashboard.pending', { count, firstName })}
        </Text>
      </div>
      <SignerSummary />
      <SignerDecisions />
    </div>
  );
};
