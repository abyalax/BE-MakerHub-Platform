import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { Order } from '~/modules/orders/entities/order.entity';
import type { Subscription } from '~/modules/subscriptions/entities/subscription.entity';
import { EntitlementType } from '../entitlement.enums';

@Entity('entitlements')
@Index('entitlements_user', ['userId'])
@Index('entitlements_class', ['classId'])
@Index('entitlements_project', ['projectId'])
export class Entitlement {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'class_id', type: 'uuid', nullable: true })
  classId?: string;

  @Column({ name: 'project_id', type: 'uuid', nullable: true })
  projectId?: string;

  @Column({ name: 'order_id', type: 'uuid', nullable: true })
  orderId?: string;

  @Column({ name: 'subscription_id', type: 'uuid', nullable: true })
  subscriptionId?: string;

  @Column({ type: 'enum', enum: EntitlementType })
  type: EntitlementType;

  @CreateDateColumn({ name: 'starts_at' })
  startsAt: Date;

  @Column({ name: 'expires_at', type: 'timestamp', nullable: true })
  expiresAt?: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne('User', 'entitlements')
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne('LearningClass', 'entitlements', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'class_id' })
  class?: LearningClass;

  @ManyToOne('Project', 'entitlements', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project?: Project;

  @ManyToOne('Order', 'entitlements', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'order_id' })
  order?: Order;

  @ManyToOne('Subscription', 'entitlements', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'subscription_id' })
  subscription?: Subscription;
}
