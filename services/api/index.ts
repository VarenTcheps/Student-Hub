import {
  MockJobsService, JobsService,
  MockStudentsService, StudentsService,
  MockCompaniesService, CompaniesService,
  MockMessagingService, MessagingService,
  MockAuthService, AuthService,
  MockPaymentsService, PaymentsService,
  MockNotificationsService, NotificationsService,
  MockReviewsService, ReviewsService,
  MockGeolocationService, GeolocationService,
} from './abstractions';

export interface Services {
  auth: AuthService;
  jobs: JobsService;
  students: StudentsService;
  companies: CompaniesService;
  messaging: MessagingService;
  payments: PaymentsService;
  notifications: NotificationsService;
  reviews: ReviewsService;
  geolocation: GeolocationService;
}

function createMockServices(): Services {
  return {
    auth: new MockAuthService(),
    jobs: new MockJobsService(),
    students: new MockStudentsService(),
    companies: new MockCompaniesService(),
    messaging: new MockMessagingService(),
    payments: new MockPaymentsService(),
    notifications: new MockNotificationsService(),
    reviews: new MockReviewsService(),
    geolocation: new MockGeolocationService(),
  };
}

export const services: Services = createMockServices();
