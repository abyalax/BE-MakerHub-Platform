import type { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import { E2E_LEARNING_CLASS_ID, STUDENT_ID } from '../const/shared-data';
import { mockStudentUsers } from './user.mock';
import { sharedOrderId } from './commerce.mock';

// Import entities type dynamically
import type { Entitlement } from '~/modules/entitlements/entities/entitlement.entity';
import type { Enrollment } from '~/modules/enrollments/entities/enrollment.entity';
import type { ProjectProgress } from '~/modules/projects/entities/project-progress.entity';
import type { RevenueShareRule } from '~/modules/revenue/entities/revenue-share-rule.entity';
import type { MentorPayout } from '~/modules/mentors/entities/mentor-payout.entity';
import type { Visitor } from '~/modules/users/entities/visitor.entity';
import type { TrafficEvent } from '~/modules/traffics/entities/traffic.entity';
import { EnrollmentStatus } from '~/modules/enrollments/enrollment.enums';
import { EntitlementType } from '~/modules/entitlements/entitlement.enums';
import { PayoutStatus } from '~/modules/payments/payment.enum';
import { ProgressStatus } from '~/modules/projects/project.enums';
import { RevenueRuleScope } from '~/modules/revenue/revenue.enums';
import { TrafficEventType } from '~/modules/traffics/traffics.enums';

export const mockEntitlements: QueryDeepPartialEntity<Entitlement>[] = [
  {
    id: '650e8400-e29b-41d4-a716-446655440001',
    userId: mockStudentUsers[0].id,
    classId: '550e8400-e29b-41d4-a716-446655440101', // Connects to: Mastering Modular Architecture in NestJS
    orderId: sharedOrderId,
    type: EntitlementType.SUBSCRIPTION,
    startsAt: new Date(),
  },
];

export const mockEnrollments: QueryDeepPartialEntity<Enrollment>[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440401',
    userId: mockStudentUsers[0].id,
    classId: '550e8400-e29b-41d4-a716-446655440101', // Connects to: Mastering Modular Architecture in NestJS
    status: EnrollmentStatus.ACTIVE,
    progressPercent: '0.00',
    enrolledAt: new Date(),
  },
  {
    id: '550e8400-e29b-41d4-a716-44665544e401',
    userId: STUDENT_ID,
    classId: E2E_LEARNING_CLASS_ID,
    status: EnrollmentStatus.ACTIVE,
    progressPercent: '0.00',
    enrolledAt: new Date(),
  },
];

// Highly coupled progress layer tracking laboratory execution status
export const mockProjectProgress: QueryDeepPartialEntity<ProjectProgress>[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440501',
    userId: mockStudentUsers[0].id,
    projectId: '550e8400-e29b-41d4-a716-446655440301', // Connects to: Build a Distributed Task Queue Engine
    enrollmentId: '550e8400-e29b-41d4-a716-446655440401',
    status: ProgressStatus.IN_PROGRESS,
    progressPercent: '0.00',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440502',
    userId: mockStudentUsers[0].id,
    projectId: '550e8400-e29b-41d4-a716-446655440312',
    enrollmentId: '550e8400-e29b-41d4-a716-446655440401',
    status: ProgressStatus.COMPLETED,
    progressPercent: '100.00',
  },
  // Student metrics tracking through the new structured Enterprise Architecture flow
  {
    id: '550e8400-e29b-41d4-a716-446655440626',
    userId: mockStudentUsers[0].id,
    projectId: '550e8400-e29b-41d4-a716-446655440326', // Item 26 (CQRS - Step 1)
    enrollmentId: '550e8400-e29b-41d4-a716-446655440401',
    status: ProgressStatus.COMPLETED,
    progressPercent: '100.00',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440627',
    userId: mockStudentUsers[0].id,
    projectId: '550e8400-e29b-41d4-a716-446655440327', // Item 27 (Saga - Step 2)
    enrollmentId: '550e8400-e29b-41d4-a716-446655440401',
    status: ProgressStatus.IN_PROGRESS,
    progressPercent: '45.00',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440628',
    userId: mockStudentUsers[0].id,
    projectId: '550e8400-e29b-41d4-a716-446655440328', // Item 28 (Migrations - Step 3)
    enrollmentId: '550e8400-e29b-41d4-a716-446655440401',
    status: ProgressStatus.NOT_STARTED,
    progressPercent: '0.00',
  },
];

export const mockRevenueShareRules: QueryDeepPartialEntity<RevenueShareRule>[] = [
  {
    id: '850e8400-e29b-41d4-a716-446655440001',
    scope: RevenueRuleScope.CLASS,
    mentorId: '950e8400-e29b-41d4-a716-446655440001', // Connects to Mentor Profile: Expert Fullstack Developer
    classId: '550e8400-e29b-41d4-a716-446655440101',
    mentorPercent: '70.00',
    platformPercent: '30.00',
    isActive: true,
  },
];

export const mockMentorPayouts: QueryDeepPartialEntity<MentorPayout>[] = [
  {
    id: '850e8400-e29b-41d4-a716-446655440101',
    mentorId: '950e8400-e29b-41d4-a716-446655440001', // Connects to Mentor Profile: Expert Fullstack Developer
    amount: '105000.00',
    currency: 'IDR',
    status: PayoutStatus.PENDING,
    periodStart: new Date(),
    periodEnd: new Date(),
  },
];

// Analytical tracking data structures
export const mockVisitors: QueryDeepPartialEntity<Visitor>[] = [
  {
    id: '450e8400-e29b-41d4-a716-446655440001',
    anonymousId: 'anon-visitor-fingerprint-uuid-123',
    userId: mockStudentUsers[0].id,
    firstSeenAt: new Date(),
    lastSeenAt: new Date(),
  },
];

export const mockTrafficEvents: QueryDeepPartialEntity<TrafficEvent>[] = [
  {
    id: '450e8400-e29b-41d4-a716-446655440101',
    visitorId: '450e8400-e29b-41d4-a716-446655440001',
    userId: mockStudentUsers[0].id,
    classId: '550e8400-e29b-41d4-a716-446655440101',
    eventType: TrafficEventType.PAGE_VIEW,
    path: '/classes/mastering-modular-architecture',
    occurredAt: new Date(),
  },
];
