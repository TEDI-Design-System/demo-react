import { respond, store } from '../../mock-backend/mock-backend';
import type { UserId } from '../../session/users';

export interface Service {
  id: 'communityProject' | 'hobbyEducation' | 'culturalEvent' | 'sportEvent' | 'publicEventPermit' | 'excavationPermit';
  icon: string;
  availability: 'open' | 'opens' | 'continuous';
  opensAt?: string;
  deadline?: string;
}

export type ApplicationStatus = 'draft' | 'in-review' | 'info-requested' | 'approved' | 'rejected';

export interface Application {
  id: string;
  number: string;
  userId: UserId;
  serviceId: Service['id'];
  title: string;
  // Euros. Permits have no amount
  amount?: number;
  status: ApplicationStatus;
  updatedAt: string;
  submittedAt?: string;
  draft?: { step: number; stepCount: number; expiresAt: string };
  infoRequest?: { deadline: string; askedBy: string };
  decisionExpectedAt?: string;
}

export interface ActivityEvent {
  id: string;
  userId: UserId;
  applicationId: string;
  applicationNumber: string;
  applicationTitle: string;
  type: 'info-answered' | 'review-started' | 'submitted' | 'draft-saved' | 'decision-approved' | 'decision-rejected';
  occurredAt: string;
  actor?: string;
}

export interface UserNotification {
  id: string;
  userId: UserId;
  applicationId: string;
  applicationNumber: string;
  type: 'review-started' | 'info-requested' | 'decision-approved' | 'decision-rejected';
  createdAt: string;
  actor?: string;
}

export type Deadline =
  | {
      id: string;
      userId: UserId;
      kind: 'answer' | 'draft-expires' | 'decision' | 'report';
      date: string;
      applicationTitle: string;
    }
  | { id: string; userId: UserId; kind: 'round-closes'; date: string; serviceId: Service['id'] };

export const getApplications = (userId: UserId, signal: AbortSignal): Promise<Application[]> =>
  respond(
    'applications',
    store.applications
      .filter((application) => application.userId === userId)
      .map((application) => ({
        id: application.id,
        number: application.number,
        userId,
        serviceId: application.serviceId,
        title: application.title,
        amount: application.amount,
        status: application.status,
        updatedAt: application.updatedAt,
        submittedAt: application.submittedAt,
        draft: application.draft,
        infoRequest: application.infoRequest,
        decisionExpectedAt: application.decisionExpectedAt,
      })),
    signal,
  );

export const getActivity = (userId: UserId, signal: AbortSignal): Promise<ActivityEvent[]> =>
  respond(
    'activity',
    store.activity.filter((event) => event.userId === userId),
    signal,
  );

export const getNotifications = (userId: UserId, signal: AbortSignal): Promise<UserNotification[]> =>
  respond(
    'notifications',
    store.notifications.filter((notification) => notification.userId === userId),
    signal,
  );

export const getServices = (signal: AbortSignal): Promise<Service[]> => respond('services', store.services, signal);

export const getDeadlines = (userId: UserId, signal: AbortSignal): Promise<Deadline[]> =>
  respond(
    'deadlines',
    store.deadlines.filter((deadline) => deadline.userId === userId),
    signal,
  );
