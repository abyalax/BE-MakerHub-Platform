import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { OrderStatus } from '~/common/constants/order-status.enum';
import type { Payment } from '~/modules/payments/entities/payment.entity';
import type { User } from '~/modules/users/entities/user.entity';
import type { OrderItem } from './order-item.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import type { SubscriptionPlan } from '~/modules/subscriptions/entities/subscription-plan.entity';
import type { Entitlement } from '~/modules/entitlements/entities/entitlement.entity';
import { PaymentProvider } from '~/modules/payments/payment.enum';

@Entity({ name: 'orders' })
@Index('idx_orders_user_id', ['userId'])
@Index('idx_orders_status', ['status'])
@Index('idx_orders_order_number', ['orderNumber'])
@Index('idx_orders_created_at', ['createdAt'])
@Index('idx_orders_class_id', ['classId'])
@Index('idx_orders_subscription_plan_id', ['subscriptionPlanId'])
@Index('idx_orders_expired_at', ['expiredAt'])
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid', nullable: false })
  userId: string;

  @Column({
    name: 'total_amount',
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
  })
  totalAmount?: number;

  @Column({
    name: 'status',
    type: 'enum',
    enum: OrderStatus,
    nullable: false,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @Column({ name: 'class_id', type: 'uuid', nullable: true })
  classId?: string;

  @Column({ name: 'subscription_plan_id', type: 'uuid', nullable: true })
  subscriptionPlanId?: string;

  @Column({ name: 'order_number', type: 'varchar', length: 80, unique: true, nullable: true })
  orderNumber?: string;

  @Column({
    name: 'amount',
    type: 'decimal',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  amount?: string;

  @Column({ type: 'varchar', length: 3, default: 'IDR' })
  currency: string;

  @Column({
    type: 'enum',
    enum: PaymentProvider,
    nullable: true,
    default: PaymentProvider.XENDIT,
  })
  provider?: PaymentProvider;

  @Column({ name: 'provider_invoice_id', type: 'varchar', length: 120, nullable: true })
  providerInvoiceId?: string;

  @Column({ name: 'checkout_url', type: 'varchar', length: 500, nullable: true })
  checkoutUrl?: string;

  @Column({
    name: 'expired_at',
    type: 'timestamp with time zone',
    nullable: true,
  })
  expiredAt?: Date | null;

  @CreateDateColumn({ type: 'timestamp with time zone', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp with time zone', name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp with time zone', name: 'deleted_at' })
  deletedAt?: Date;

  @ManyToOne('User', 'orders', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: User;

  @ManyToOne('LearningClass', 'orders', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'class_id' })
  class?: LearningClass;

  @ManyToOne('SubscriptionPlan', 'orders', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'subscription_plan_id' })
  subscriptionPlan?: SubscriptionPlan;

  @OneToMany('OrderItem', 'order')
  orderItems?: OrderItem[];

  @OneToMany('Payment', 'order')
  payments?: Payment[];

  @OneToMany('Entitlement', 'order')
  entitlements?: Entitlement[];
}
