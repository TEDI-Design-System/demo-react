import { useIsTwoColumn } from '../../app-shell/use-is-two-column';
import { DashboardActivity } from './activity/dashboard-activity';
import { DashboardApplications } from './applications/dashboard-applications';
import { DashboardAttention } from './attention/dashboard-attention';
import { DashboardGreeting } from './dashboard-greeting';
import styles from './dashboard-layout.module.scss';
import { DashboardDeadlines } from './deadlines/dashboard-deadlines';
import { DashboardDrafts } from './drafts/dashboard-drafts';
import { DashboardNewApplication } from './new-application/dashboard-new-application';
import { DashboardNotifications } from './notifications/dashboard-notifications';
import { DashboardSummary } from './summary/dashboard-summary';

export const DashboardActive = () => {
  const isTwoColumn = useIsTwoColumn();

  return (
    <div className={styles['dashboard-layout']}>
      <DashboardGreeting>
        <DashboardSummary />
      </DashboardGreeting>
      {isTwoColumn ? <TwoColumnLayout /> : <OneColumnLayout />}
    </div>
  );
};

const TwoColumnLayout = () => (
  <div className={styles['dashboard-layout__columns']}>
    <div className={styles['dashboard-layout__column']}>
      <DashboardDrafts />
      <DashboardApplications />
      <DashboardActivity />
    </div>
    <div className={styles['dashboard-layout__column']}>
      <DashboardAttention />
      <DashboardNewApplication />
      <DashboardNotifications />
      <DashboardDeadlines />
    </div>
  </div>
);

const OneColumnLayout = () => (
  <div className={styles['dashboard-layout__column']}>
    <DashboardAttention />
    <DashboardDrafts />
    <DashboardApplications />
    <DashboardNewApplication />
    <DashboardNotifications />
    <DashboardDeadlines />
    <DashboardActivity />
  </div>
);
