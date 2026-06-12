import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { Order } from '~/modules/orders/entities/order.entity';
import { BillingInterval } from '~/modules/payments/payment.enum';
import type { Subscription } from '~/modules/subscriptions/entities/subscription.entity';

@Entity('subscription_plans')
export class SubscriptionPlan {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 120 })
  name: string;

  @Column({ type: 'varchar', length: 140, unique: true })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  price: string;

  @Column({ type: 'varchar', length: 3, default: 'IDR' })
  currency: string;

  @Column({ name: 'billing_interval', type: 'enum', enum: BillingInterval })
  billingInterval: BillingInterval;

  @Column({ name: 'xendit_plan_id', type: 'varchar', length: 120, nullable: true })
  xenditPlanId?: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany('Order', 'subscriptionPlan')
  orders: Order[];

  @OneToMany('Subscription', 'subscriptionPlan')
  subscriptions: Subscription[];
}
