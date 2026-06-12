import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { SubscriptionPlan } from '~/modules/subscriptions/entities/subscription-plan.entity';
import type { Entitlement } from '~/modules/entitlements/entities/entitlement.entity';
import { PaymentProvider } from '~/modules/payments/payment.enum';
import { SubscriptionStatus } from '../subscriptions.enum';

@Entity('subscriptions')
@Index('idx_subscriptions_user_id', ['userId'])
@Index(['status'])
export class Subscription {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'subscription_plan_id', type: 'uuid' })
  subscriptionPlanId?: string;

  @Column({ type: 'enum', enum: PaymentProvider, default: PaymentProvider.XENDIT })
  provider: PaymentProvider;

  @Column({ name: 'provider_external_id', type: 'varchar', length: 120, nullable: true })
  providerExternalId?: string;

  @Column({ type: 'enum', enum: SubscriptionStatus, default: SubscriptionStatus.INCOMPLETE })
  status: SubscriptionStatus;

  @Column({ name: 'current_period_start', type: 'timestamp', nullable: true })
  currentPeriodStart?: Date;

  @Column({ name: 'current_period_end', type: 'timestamp', nullable: true })
  currentPeriodEnd?: Date;

  @Column({ name: 'canceled_at', type: 'timestamp', nullable: true })
  canceledAt?: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne('User', 'subscriptions')
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne('SubscriptionPlan', 'subscriptions')
  @JoinColumn({ name: 'subscription_plan_id' })
  subscriptionPlan: SubscriptionPlan;

  @OneToMany('Entitlement', 'subscription')
  entitlements: Entitlement[];
}
