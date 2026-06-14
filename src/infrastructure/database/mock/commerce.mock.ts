import type { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import { OrderStatus } from '~/common/constants/order-status.enum';
import { randomUUID } from 'node:crypto';
import { mockStudentUsers } from './user.mock';

// Import entities type dynamically
import type { SubscriptionPlan } from '~/modules/subscriptions/entities/subscription-plan.entity';
import type { Order } from '~/modules/orders/entities/order.entity';
import type { Payment } from '~/modules/payments/entities/payment.entity';
import type { Subscription } from '~/modules/subscriptions/entities/subscription.entity';
import { BillingInterval, PaymentProvider } from '~/modules/payments/payment.enum';
import { SubscriptionStatus } from '~/modules/subscriptions/subscriptions.enum';

// Persistent shared runtime transactional pointer used to maintain absolute relation integrity
export const sharedOrderId = randomUUID();
export const subscriptionPlanId = randomUUID();
export const subscriptionId = randomUUID();

export const mockSubscriptionPlans: QueryDeepPartialEntity<SubscriptionPlan>[] = [
  {
    id: subscriptionPlanId,
    name: 'Premium Monthly Access Pass',
    slug: 'premium-monthly',
    description: 'Unrestricted catalog pass to all standard class workspaces',
    price: '200000.00',
    currency: 'IDR',
    billingInterval: BillingInterval.MONTHLY,
    isActive: true,
  },
];

export const mockOrders: QueryDeepPartialEntity<Order>[] = [
  {
    id: sharedOrderId,
    userId: mockStudentUsers[0].id,
    status: OrderStatus.PAID,
    classId: '550e8400-e29b-41d4-a716-446655440101', // Connects to: Mastering Modular Architecture in NestJS
    orderNumber: 'INV-2026-001',
    amount: '150000.00',
    currency: 'IDR',
    provider: PaymentProvider.XENDIT,
  },
  {
    id: '250e8400-e29b-41d4-a716-446655440002',
    userId: mockStudentUsers[0].id,
    status: OrderStatus.PAID,
    classId: '550e8400-e29b-41d4-a716-446655440102',
    orderNumber: 'INV-2026-002',
    amount: '175000.00',
    currency: 'IDR',
    provider: PaymentProvider.XENDIT,
  },
  {
    id: '250e8400-e29b-41d4-a716-446655440003',
    userId: mockStudentUsers[0].id,
    status: OrderStatus.PAID,
    classId: '550e8400-e29b-41d4-a716-446655440103',
    orderNumber: 'INV-2026-003',
    amount: '220000.00',
    currency: 'IDR',
    provider: PaymentProvider.XENDIT,
  },
];

export const mockPayments: QueryDeepPartialEntity<Payment>[] = [
  { id: randomUUID(), orderId: sharedOrderId, externalId: 'xendit-pay-001', amount: 150000.0, status: 'SUCCESS', paidAt: new Date() },
];

export const mockSubscriptions: QueryDeepPartialEntity<Subscription>[] = [
  {
    id: subscriptionId,
    userId: mockStudentUsers[0].id,
    subscriptionPlanId: subscriptionPlanId, // Adjusted to use the UUID runtime pointer
    provider: PaymentProvider.XENDIT,
    status: SubscriptionStatus.ACTIVE,
    currentPeriodStart: new Date(),
    currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  },
];
