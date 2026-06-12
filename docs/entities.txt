```ts
// D:\typescript\makerhub\be\src\infrastructure\storage\entitiy\media-objects.entity.ts

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import type { ProjectLesson } from '~/modules/projects/entities/project-lesson';
import type { ProjectAssignment } from '~/modules/projects/entities/project-assignment';
import { AssetKind, AssetVisibility } from '~/modules/projects/project.enums';
@Entity('media_objects')
@Index('idx_media_objects_owner', ['ownerId'])
@Index('idx_media_objects_project', ['projectId'])
@Index('idx_media_objects_class', ['classId'])
@Index('idx_media_objects_asset_kind', ['assetKind'])
export class MediaObject {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'owner_id', type: 'uuid' })
  ownerId: string;
  @Column({ name: 'project_id', type: 'uuid', nullable: true })
  projectId?: string;
  @Column({ name: 'class_id', type: 'uuid', nullable: true })
  classId?: string;
  @Column({ name: 'lesson_id', type: 'uuid', nullable: true })
  lessonId?: string;
  @Column({ name: 'assignment_id', type: 'uuid', nullable: true })
  assignmentId?: string;
  @Column({ type: 'varchar', length: 120 })
  bucket: string;
  @Column({ name: 'object_key', type: 'varchar', length: 500, unique: true })
  objectKey: string;
  @Column({ name: 'original_file_name', type: 'varchar', length: 255 })
  originalFileName: string;
  @Column({ name: 'mime_type', type: 'varchar', length: 120 })
  mimeType: string;
  @Column({ name: 'original_name', type: 'varchar', length: 120 })
  originalName: string;
  @Column({ name: 'size_bytes', type: 'int' })
  size: number;
  @Column({ name: 'asset_kind', type: 'enum', enum: AssetKind })
  assetKind: AssetKind;
  @Column({ type: 'enum', enum: AssetVisibility, default: AssetVisibility.PRIVATE })
  visibility: AssetVisibility;
  @Column({ type: 'varchar', length: 128, nullable: true })
  checksum?: string;
  @Column({ name: 'public_url', type: 'varchar', length: 500, nullable: true })
  publicUrl?: string;
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
  @ManyToOne('User', 'mediaObjects')
  @JoinColumn({ name: 'owner_id' })
  owner: User;
  @ManyToOne('Project', 'assets', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'project_id' })
  project?: Project;
  @ManyToOne('LearningClass', 'assets', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'class_id' })
  class?: LearningClass;
  @ManyToOne('ProjectLesson', 'assets', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'lesson_id' })
  lesson?: ProjectLesson;
  @ManyToOne('ProjectAssignment', 'assets', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'assignment_id' })
  assignment?: ProjectAssignment;
  @OneToMany('Project', 'coverAsset')
  projectCoverUsages?: Project[];
  @OneToMany('LearningClass', 'coverAsset')
  classCoverUsages?: LearningClass[];
  @OneToMany('ProjectLesson', 'videoAsset')
  lessonVideoUsages?: ProjectLesson[];
}

// D:\typescript\makerhub\be\src\modules\attachment\entities\attachment.entity.ts

import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from 'typeorm';
@Entity('attachments')
@Index('attachments_owner_unique', ['ownerType', 'ownerId'])
@Unique('attachments_object_key_unique', ['objectKey'])
export class Attachment {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'owner_type', type: 'varchar', length: 100 })
  ownerType: string;
  @Column({ name: 'owner_id', type: 'uuid' })
  ownerId: string;
  @Column({ name: 'object_key', type: 'varchar', length: 500 })
  objectKey: string;
  @Column({ type: 'varchar', length: 100 })
  bucket: string;
  @Column({ name: 'original_file_name', type: 'varchar', length: 255 })
  originalFileName: string;
  @Column({ name: 'content_type', type: 'varchar', length: 255 })
  contentType: string;
  @Column({ type: 'int' })
  size: number;
  @Column({ name: 'file_category', type: 'varchar', length: 50 })
  fileCategory: string;
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

// D:\typescript\makerhub\be\src\modules\auth\entities\permission.entity.ts

import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { RolePermission } from '~/modules/role-permissions/entities/role-permissions.entity';
@Entity('permissions')
export class Permission {
  @PrimaryGeneratedColumn('increment')
  id: number;
  @Column({ name: 'key', type: 'varchar', length: 80, unique: true })
  key: string;
  @Column({ name: 'name', type: 'varchar', length: 80, unique: true })
  name: string;
  @OneToMany('RolePermission', 'permission')
  rolePermissions: RolePermission[];
  @CreateDateColumn({ type: 'timestamp with time zone', name: 'created_at' })
  createdAt?: string;
  @UpdateDateColumn({ type: 'timestamp with time zone', name: 'updated_at' })
  updatedAt?: string;
  @DeleteDateColumn({ type: 'timestamp with time zone', name: 'deleted_at' })
  deletedAt?: Date;
}

// D:\typescript\makerhub\be\src\modules\enrollments\entities\enrollment.entity.ts

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import type { ProjectProgress } from '~/modules/projects/entities/project-progress.entity';
import { EnrollmentStatus } from '../enrollment.enums';
@Entity('enrollments')
@Unique(['userId', 'classId'])
@Index(['status'])
export class Enrollment {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;
  @Column({ name: 'class_id', type: 'uuid' })
  classId: string;
  @Column({ type: 'enum', enum: EnrollmentStatus, default: EnrollmentStatus.ACTIVE })
  status: EnrollmentStatus;
  @Column({ name: 'progress_percent', type: 'decimal', precision: 5, scale: 2, default: 0 })
  progressPercent: string;
  @CreateDateColumn({ name: 'enrolled_at' })
  enrolledAt: Date;
  @Column({ name: 'completed_at', type: 'timestamp', nullable: true })
  completedAt?: Date;
  @ManyToOne('User', 'enrollments')
  @JoinColumn({ name: 'user_id' })
  user: User;
  @ManyToOne('LearningClass', 'enrollments', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'class_id' })
  class: LearningClass;
  @OneToMany('ProjectProgress', 'enrollment')
  projectProgress: ProjectProgress[];
}

// D:\typescript\makerhub\be\src\modules\entitlements\entities\entitlement.entity.ts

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
  @Column({ name: 'subscription_id', type: 'int', nullable: true })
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

// D:\typescript\makerhub\be\src\modules\learning\entities\bookmark.entity.ts

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
@Entity('bookmarks')
@Index('idx_bookmarks_user_id', ['userId'])
@Index('idx_bookmarks_project_id', ['projectId'])
@Index('idx_bookmarks_class_id', ['classId'])
export class Bookmark {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;
  @Column({ name: 'project_id', type: 'int', nullable: true })
  projectId?: string;
  @Column({ name: 'class_id', type: 'int', nullable: true })
  classId?: string;
  @Column({ name: 'is_favorite', type: 'boolean', default: false })
  isFavorite: boolean;
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
  @ManyToOne('User', 'bookmarks')
  @JoinColumn({ name: 'user_id' })
  user: User;
  @ManyToOne('Project', 'bookmarks', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project?: Project;
  @ManyToOne('LearningClass', 'bookmarks', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'class_id' })
  class?: LearningClass;
}

// D:\typescript\makerhub\be\src\modules\learning\entities\class-project.entity.ts

import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import type { Project } from '~/modules/projects/entities/project.entity';
@Entity('class_projects')
export class ClassProject {
  @PrimaryColumn({ name: 'class_id', type: 'uuid' })
  classId: string;
  @PrimaryColumn({ name: 'project_id', type: 'uuid' })
  projectId: string;
  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder: number;
  @ManyToOne('LearningClass', 'projects', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'class_id' })
  class: LearningClass;
  @ManyToOne('Project', 'classProjects', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project: Project;
}

// D:\typescript\makerhub\be\src\modules\learning\entities\completion-criteria.entity.ts

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { ProjectLesson } from '~/modules/projects/entities/project-lesson';
import type { ProjectAssignment } from '~/modules/projects/entities/project-assignment';
@Entity('completion_criteria')
@Index('idx_completion_criteria_project_id', ['projectId'])
@Index('idx_completion_criteria_lesson_id', ['lessonId'])
@Index('idx_completion_criteria_assignment_id', ['assignmentId'])
export class CompletionCriteria {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'project_id', type: 'uuid', nullable: true })
  projectId?: string;
  @Column({ name: 'lesson_id', type: 'int', nullable: true })
  lessonId?: string;
  @Column({ name: 'assignment_id', type: 'int', nullable: true })
  assignmentId?: string;
  @Column({ type: 'varchar', length: 255 })
  title: string;
  @Column({ type: 'text', nullable: true })
  description?: string;
  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder: number;
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
  @ManyToOne('Project', 'completionCriteria', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project?: Project;
  @ManyToOne('ProjectLesson', 'completionCriteria', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'lesson_id' })
  lesson?: ProjectLesson;
  @ManyToOne('ProjectAssignment', 'completionCriteria', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'assignment_id' })
  assignment?: ProjectAssignment;
}

// D:\typescript\makerhub\be\src\modules\learning\entities\learning.entity.ts

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import type { User } from '~/modules/users/entities/user.entity';
import type { Category } from '~/modules/projects/entities/category.entity';
import type { MediaObject } from '~/infrastructure/storage/entitiy/media-objects.entity';
import type { ClassProject } from '~/modules/learning/entities/class-project.entity';
import type { Order } from '~/modules/orders/entities/order.entity';
import type { Entitlement } from '~/modules/entitlements/entities/entitlement.entity';
import type { Enrollment } from '~/modules/enrollments/entities/enrollment.entity';
import type { RevenueShareRule } from '~/modules/revenue/entities/revenue-share-rule.entity';
import type { Bookmark } from '~/modules/learning/entities/bookmark.entity';
import type { TrafficEvent } from '~/modules/traffics/entities/traffic.entity';
import { ClassType, ContentStatus } from '~/modules/projects/project.enums';
import { ColumnNumericTransformer } from '~/common/utils/transformer.utils';
@Entity('learning_classes')
@Index('idx_learning_classes_mentor_id', ['mentorId'])
@Index('idx_learning_classes_author_id', ['authorId'])
@Index('idx_learning_classes_category_id', ['categoryId'])
@Index(['status'])
@Index(['classType'])
export class LearningClass {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'mentor_id', type: 'uuid' })
  mentorId: string;
  @Column({ name: 'author_id', type: 'uuid' })
  authorId: string;
  @Column({ name: 'category_id', type: 'int', nullable: true })
  categoryId?: number;
  @Column({ name: 'cover_asset_id', type: 'uuid', nullable: true })
  coverAssetId?: string;
  @Column({ type: 'varchar', length: 255 })
  title: string;
  @Column({ type: 'varchar', length: 280, unique: true })
  slug: string;
  @Column({ type: 'text' })
  description: string;
  @Column({ name: 'class_type', type: 'enum', enum: ClassType, default: ClassType.FREE })
  classType: ClassType;
  @Column({ type: 'enum', enum: ContentStatus, default: ContentStatus.DRAFT })
  status: ContentStatus;
  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: 0,
    transformer: new ColumnNumericTransformer(),
  })
  price: number;
  @Column({ type: 'varchar', length: 3, default: 'IDR' })
  currency: string;
  @Column({ name: 'published_at', type: 'timestamp', nullable: true })
  publishedAt?: Date;
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
  @ManyToOne('MentorProfile', 'classes')
  @JoinColumn({ name: 'mentor_id' })
  mentor: MentorProfile;
  @ManyToOne('User', 'authoredClasses')
  @JoinColumn({ name: 'author_id' })
  author: User;
  @ManyToOne('Category', 'classes', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'category_id' })
  category?: Category;
  @ManyToOne('MediaObject', 'classCoverUsages', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'cover_asset_id' })
  coverAsset?: MediaObject;
  @OneToMany('MediaObject', 'class')
  assets: MediaObject[];
  @OneToMany('ClassProject', 'class')
  projects: ClassProject[];
  @OneToMany('Order', 'class')
  orders: Order[];
  @OneToMany('Entitlement', 'class')
  entitlements: Entitlement[];
  @OneToMany('Enrollment', 'class')
  enrollments: Enrollment[];
  @OneToMany('RevenueShareRule', 'class')
  revenueShareRules: RevenueShareRule[];
  @OneToMany('Bookmark', 'class')
  bookmarks: Bookmark[];
  @OneToMany('TrafficEvent', 'class')
  trafficEvents: TrafficEvent[];
}

// D:\typescript\makerhub\be\src\modules\mentors\entities\mentor-payout.entity.ts

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import { PayoutStatus } from '~/modules/payments/payment.enum';
@Entity('mentor_payouts')
@Index('idx_mentor_payouts_mentor_id', ['mentorId'])
@Index(['status'])
export class MentorPayout {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'mentor_id', type: 'uuid' })
  mentorId: string;
  @Column({ type: 'decimal', precision: 12, scale: 2 })
  amount: string;
  @Column({ type: 'varchar', length: 3, default: 'IDR' })
  currency: string;
  @Column({ type: 'enum', enum: PayoutStatus, default: PayoutStatus.PENDING })
  status: PayoutStatus;
  @Column({ name: 'period_start', type: 'timestamp' })
  periodStart: Date;
  @Column({ name: 'period_end', type: 'timestamp' })
  periodEnd: Date;
  @Column({ name: 'paid_at', type: 'timestamp', nullable: true })
  paidAt?: Date;
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
  @ManyToOne('MentorProfile', 'payouts', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'mentor_id' })
  mentor: MentorProfile;
}

// D:\typescript\makerhub\be\src\modules\mentors\entities\mentor-profile.entity.ts

import { Column, CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import type { RevenueShareRule } from '~/modules/revenue/entities/revenue-share-rule.entity';
import type { MentorPayout } from '~/modules/mentors/entities/mentor-payout.entity';
import type { TrafficEvent } from '~/modules/traffics/entities/traffic.entity';
@Entity('mentor_profiles')
export class MentorProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'user_id', type: 'uuid', unique: true })
  userId: string;
  @Column({ type: 'varchar', length: 255, nullable: true })
  headline?: string;
  @Column({ type: 'text', nullable: true })
  bio?: string;
  @Column({ type: 'varchar', length: 255, nullable: true })
  expertise?: string;
  @Column({ name: 'website_url', type: 'varchar', length: 255, nullable: true })
  websiteUrl?: string;
  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
  @OneToOne('User', 'mentorProfile', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;
  @OneToMany('Project', 'mentor')
  projects: Project[];
  @OneToMany('LearningClass', 'mentor')
  classes: LearningClass[];
  @OneToMany('RevenueShareRule', 'mentor')
  revenueShareRules: RevenueShareRule[];
  @OneToMany('MentorPayout', 'mentor')
  payouts: MentorPayout[];
  @OneToMany('TrafficEvent', 'mentor')
  trafficEvents: TrafficEvent[];
}

// D:\typescript\makerhub\be\src\modules\notifications\entities\notification.entity.ts

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
@Entity({ name: 'notifications' })
@Index('idx_notifications_user_id', ['userId'])
@Index('idx_notifications_is_read', ['isRead'])
@Index('idx_notifications_created_at', ['createdAt'])
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'user_id', type: 'uuid', nullable: false })
  userId: string;
  @Column({ name: 'type', type: 'varchar', length: 50, nullable: false })
  type: string;
  @Column({ name: 'title', type: 'varchar', length: 200, nullable: false })
  title: string;
  @Column({ name: 'message', type: 'text', nullable: false })
  message: string;
  @Column({ name: 'is_read', type: 'boolean', nullable: false, default: false })
  isRead: boolean;
  @CreateDateColumn({ type: 'timestamp with time zone', name: 'created_at' })
  createdAt: Date;
  @ManyToOne('User', 'notifications', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: User;
}

// D:\typescript\makerhub\be\src\modules\orders\entities\order.entity.ts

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

// D:\typescript\makerhub\be\src\modules\orders\entities\order-item.entity.ts

import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Order } from './order.entity';
@Entity({ name: 'order_items' })
@Index('idx_order_items_order_id', ['orderId'])
export class OrderItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'order_id', type: 'uuid', nullable: false })
  orderId: string;
  @Column({ name: 'quantity', type: 'int', nullable: false })
  quantity: number;
  @Column({ name: 'price', type: 'decimal', precision: 10, scale: 2, nullable: false })
  price: number;
  @Column({ name: 'subtotal', type: 'decimal', precision: 10, scale: 2, nullable: false })
  subtotal: number;
  @ManyToOne('Order', 'orderItems', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'order_id', referencedColumnName: 'id' })
  order: Order;
}

// D:\typescript\makerhub\be\src\modules\payments\entities\payment.entity.ts

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Order } from '~/modules/orders/entities/order.entity';
@Entity({ name: 'payments' })
@Index('idx_payments_order_id', ['orderId'])
@Index('idx_payments_external_id', ['externalId'], { unique: true })
@Index('idx_payments_status', ['status'])
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'order_id', type: 'uuid', nullable: false })
  orderId: string;
  @Column({ name: 'external_id', type: 'varchar', length: 100, nullable: false })
  externalId: string;
  @Column({ name: 'amount', type: 'decimal', precision: 10, scale: 2, nullable: false })
  amount: number;
  @Column({ name: 'status', type: 'varchar', length: 20, nullable: false })
  status: string;
  @Column({ name: 'paid_at', type: 'timestamp with time zone', nullable: true })
  paidAt?: Date | null;
  @CreateDateColumn({ type: 'timestamp with time zone', name: 'created_at' })
  createdAt: Date;
  @ManyToOne('Order', 'payments', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'order_id', referencedColumnName: 'id' })
  order: Order;
}

// D:\typescript\makerhub\be\src\modules\payments\entities\transaction.entity.ts

import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { PaymentMethod, PaymentStatus } from '../payment.enum';
@Entity('transactions')
@Index('idx_transactions_external_id', ['externalId'])
@Index('idx_transactions_xendit_id', ['xenditId'])
@Index(['paymentMethod'])
@Index(['status'])
export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ unique: true })
  externalId: string;
  @Column({ nullable: true })
  xenditId: string;
  @Column({ type: 'enum', enum: PaymentMethod })
  paymentMethod: PaymentMethod;
  @Column({ type: 'enum', enum: PaymentStatus, default: PaymentStatus.PENDING })
  status: PaymentStatus;
  @Column({ type: 'decimal', precision: 15, scale: 2 })
  amount: number;
  @Column({ default: 'IDR' })
  currency: string;
  @Column({ nullable: true })
  payerEmail: string;
  @Column({ nullable: true })
  description: string;
  @Column({ nullable: true })
  paymentUrl: string;
  @Column({ nullable: true })
  paidAt: Date;
  @Column({ nullable: true })
  expiresAt: Date;
  @Column({ default: 0 })
  retryCount: number;
  @Column({ type: 'jsonb', nullable: true })
  xenditResponse: Record<string, unknown>;
  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, unknown>;
  @CreateDateColumn()
  createdAt: Date;
  @UpdateDateColumn()
  updatedAt: Date;
}

// D:\typescript\makerhub\be\src\modules\projects\entities\category.entity.ts

import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
@Entity('categories')
@Index(['name'])
export class Category {
  @PrimaryGeneratedColumn('increment')
  id: number;
  @Column({ type: 'varchar', length: 120 })
  name: string;
  @Column({ type: 'varchar', length: 140, unique: true })
  slug: string;
  @Column({ type: 'text', nullable: true })
  description?: string;
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
  @OneToMany('Project', 'category')
  projects: Project[];
  @OneToMany('LearningClass', 'category')
  classes: LearningClass[];
}

// D:\typescript\makerhub\be\src\modules\projects\entities\lesson-progress.entity.ts

import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { ProjectLesson } from '~/modules/projects/entities/project-lesson';
import { ProgressStatus } from '../project.enums';
@Entity('lesson_progress')
@Unique(['userId', 'lessonId'])
@Index(['status'])
export class LessonProgress {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;
  @Column({ name: 'lesson_id', type: 'int' })
  lessonId?: string;
  @Column({ type: 'enum', enum: ProgressStatus, default: ProgressStatus.NOT_STARTED })
  status: ProgressStatus;
  @Column({ name: 'completed_at', type: 'timestamp', nullable: true })
  completedAt?: Date;
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
  @ManyToOne('User', 'lessonProgress')
  @JoinColumn({ name: 'user_id' })
  user: User;
  @ManyToOne('ProjectLesson', 'progress', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'lesson_id' })
  lesson: ProjectLesson;
}

// D:\typescript\makerhub\be\src\modules\projects\entities\project.entity.ts

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import type { User } from '~/modules/users/entities/user.entity';
import type { Category } from '~/modules/projects/entities/category.entity';
import type { MediaObject } from '~/infrastructure/storage/entitiy/media-objects.entity';
import type { ClassProject } from '~/modules/learning/entities/class-project.entity';
import type { ProjectSection } from '~/modules/projects/entities/project-section';
import type { ProjectAssignment } from '~/modules/projects/entities/project-assignment';
import type { CompletionCriteria } from '~/modules/learning/entities/completion-criteria.entity';
import type { Entitlement } from '~/modules/entitlements/entities/entitlement.entity';
import type { ProjectProgress } from '~/modules/projects/entities/project-progress.entity';
import type { Bookmark } from '~/modules/learning/entities/bookmark.entity';
import type { TrafficEvent } from '~/modules/traffics/entities/traffic.entity';
import { ContentAccessType, ContentStatus } from '../project.enums';
import { ColumnNumericTransformer } from '~/common/utils/transformer.utils';
@Entity('projects')
@Index('idx_projects_mentor_id', ['mentorId'])
@Index('idx_projects_author_id', ['authorId'])
@Index('idx_projects_category_id', ['categoryId'])
@Index(['status'])
@Index(['accessType'])
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'mentor_id', type: 'uuid' })
  mentorId: string;
  @Column({ name: 'author_id', type: 'uuid' })
  authorId: string;
  @Column({ name: 'category_id', type: 'int', nullable: true })
  categoryId?: number;
  @Column({ name: 'cover_asset_id', type: 'uuid', nullable: true })
  coverAssetId?: string;
  @Column({ type: 'varchar', length: 255 })
  title: string;
  @Column({ type: 'varchar', length: 280, unique: true })
  slug: string;
  @Column({ type: 'varchar', length: 500, nullable: true })
  summary?: string;
  @Column({ type: 'text' })
  description: string;
  @Column({ type: 'jsonb', nullable: true })
  objectives?: unknown;
  @Column({
    name: 'access_type',
    type: 'enum',
    enum: ContentAccessType,
    default: ContentAccessType.FREE,
  })
  accessType: ContentAccessType;
  @Column({ type: 'enum', enum: ContentStatus, default: ContentStatus.DRAFT })
  status: ContentStatus;
  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: 0,
    transformer: new ColumnNumericTransformer(),
  })
  price: number;
  @Column({ type: 'varchar', length: 3, default: 'IDR' })
  currency: string;
  @Column({ name: 'published_at', type: 'timestamp', nullable: true })
  publishedAt?: Date;
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
  @ManyToOne('MentorProfile', 'projects')
  @JoinColumn({ name: 'mentor_id' })
  mentor: MentorProfile;
  @ManyToOne('User', 'authoredProjects')
  @JoinColumn({ name: 'author_id' })
  author: User;
  @ManyToOne('Category', 'projects', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'category_id' })
  category?: Category;
  @ManyToOne('MediaObject', 'projectCoverUsages', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'cover_asset_id' })
  coverAsset?: MediaObject;
  @OneToMany('MediaObject', 'project')
  assets: MediaObject[];
  @OneToMany('ClassProject', 'project')
  classProjects: ClassProject[];
  @OneToMany('ProjectSection', 'project')
  sections: ProjectSection[];
  @OneToMany('ProjectAssignment', 'project')
  assignments: ProjectAssignment[];
  @OneToMany('CompletionCriteria', 'project')
  completionCriteria: CompletionCriteria[];
  @OneToMany('Entitlement', 'project')
  entitlements: Entitlement[];
  @OneToMany('ProjectProgress', 'project')
  progress: ProjectProgress[];
  @OneToMany('Bookmark', 'project')
  bookmarks: Bookmark[];
  @OneToMany('TrafficEvent', 'project')
  trafficEvents: TrafficEvent[];
}

// D:\typescript\makerhub\be\src\modules\projects\entities\project-progress.entity.ts

import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { Enrollment } from '~/modules/enrollments/entities/enrollment.entity';
import { ProgressStatus } from '../project.enums';
@Entity('project_progress')
@Unique(['userId', 'projectId'])
@Index(['status'])
export class ProjectProgress {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;
  @Column({ name: 'project_id', type: 'uuid' })
  projectId: string;
  @Column({ name: 'enrollment_id', type: 'uuid', nullable: true })
  enrollmentId?: string;
  @Column({ type: 'enum', enum: ProgressStatus, default: ProgressStatus.NOT_STARTED })
  status: ProgressStatus;
  @Column({ name: 'progress_percent', type: 'decimal', precision: 5, scale: 2, default: 0 })
  progressPercent: string;
  @Column({ name: 'started_at', type: 'timestamp', nullable: true })
  startedAt?: Date;
  @Column({ name: 'completed_at', type: 'timestamp', nullable: true })
  completedAt?: Date;
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
  @ManyToOne('User', 'projectProgress')
  @JoinColumn({ name: 'user_id' })
  user: User;
  @ManyToOne('Project', 'progress', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project: Project;
  @ManyToOne('Enrollment', 'projectProgress', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'enrollment_id' })
  enrollment?: Enrollment;
}

// D:\typescript\makerhub\be\src\modules\revenue\entities\revenue-share-rule.entity.ts

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import { RevenueRuleScope } from '../revenue.enums';
@Entity('revenue_share_rules')
@Index(['scope'])
export class RevenueShareRule {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ type: 'enum', enum: RevenueRuleScope, default: RevenueRuleScope.PLATFORM })
  scope: RevenueRuleScope;
  @Column({ name: 'mentor_id', type: 'uuid', nullable: true })
  mentorId?: string;
  @Column({ name: 'class_id', type: 'uuid', nullable: true })
  classId?: string;
  @Column({ name: 'mentor_percent', type: 'decimal', precision: 5, scale: 2 })
  mentorPercent: string;
  @Column({ name: 'platform_percent', type: 'decimal', precision: 5, scale: 2 })
  platformPercent: string;
  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
  @ManyToOne('MentorProfile', 'revenueShareRules', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'mentor_id' })
  mentor?: MentorProfile;
  @ManyToOne('LearningClass', 'revenueShareRules', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'class_id' })
  class?: LearningClass;
}

// D:\typescript\makerhub\be\src\modules\role-permissions\entities\role.entity.ts

import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToMany, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { RolePermission } from './role-permissions.entity';
@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn({ name: 'id_role' })
  id: number;
  @Column({ name: 'name', length: 50 })
  name: string;
  @ManyToMany('User', 'roles')
  users: User[];
  @OneToMany('RolePermission', 'role')
  rolePermissions: RolePermission[];
  @CreateDateColumn({ type: 'timestamp with time zone', name: 'created_at' })
  createdAt?: string;
  @UpdateDateColumn({ type: 'timestamp with time zone', name: 'updated_at' })
  updatedAt?: string;
  @DeleteDateColumn({ type: 'timestamp with time zone', name: 'deleted_at' })
  deletedAt?: Date;
}

// D:\typescript\makerhub\be\src\modules\role-permissions\entities\role-permissions.entity.ts

import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { Permission } from '~/modules/auth/entities/permission.entity';
import type { Role } from './role.entity';
@Entity('role_permissions')
export class RolePermission {
  @PrimaryGeneratedColumn({ name: 'id_role_permission' })
  id: number;
  @Column({ name: 'id_role' })
  idRole: number;
  @Column({ name: 'id_permission' })
  idPermission: number;
  @ManyToOne('Role', 'rolePermissions')
  @JoinColumn({ name: 'id_role' })
  role: Role;
  @ManyToOne('Permission', 'rolePermissions')
  @JoinColumn({ name: 'id_permission' })
  permission: Permission;
  @CreateDateColumn({ type: 'timestamp with time zone', name: 'created_at' })
  createdAt?: string;
  @UpdateDateColumn({ type: 'timestamp with time zone', name: 'updated_at' })
  updatedAt?: string;
  @DeleteDateColumn({ type: 'timestamp with time zone', name: 'deleted_at' })
  deletedAt?: Date;
}

// D:\typescript\makerhub\be\src\modules\subscriptions\entities\subscription.entity.ts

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

// D:\typescript\makerhub\be\src\modules\subscriptions\entities\subscription-plan.entity.ts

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

// D:\typescript\makerhub\be\src\modules\traffics\entities\traffic.entity.ts

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Visitor } from '~/modules/users/entities/visitor.entity';
import type { User } from '~/modules/users/entities/user.entity';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import type { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import { TrafficEventType } from '../traffics.enums';
@Entity('traffic_events')
@Index('idx_traffic_events_project_id', ['projectId'])
@Index('idx_traffic_events_class_id', ['classId'])
@Index('idx_traffic_events_mentor_id', ['mentorId'])
@Index(['eventType'])
@Index(['occurredAt'])
export class TrafficEvent {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'visitor_id', type: 'uuid', nullable: true })
  visitorId?: string;
  @Column({ name: 'user_id', type: 'uuid', nullable: true })
  userId?: string;
  @Column({ name: 'project_id', type: 'uuid', nullable: true })
  projectId?: string;
  @Column({ name: 'class_id', type: 'uuid', nullable: true })
  classId?: string;
  @Column({ name: 'mentor_id', type: 'uuid', nullable: true })
  mentorId?: string;
  @Column({ name: 'event_type', type: 'enum', enum: TrafficEventType })
  eventType: TrafficEventType;
  @Column({ type: 'varchar', length: 500 })
  path: string;
  @Column({ type: 'varchar', length: 500, nullable: true })
  referrer?: string;
  @Column({ name: 'search_term', type: 'varchar', length: 255, nullable: true })
  searchTerm?: string;
  @CreateDateColumn({ name: 'occurred_at' })
  occurredAt: Date;
  @ManyToOne('Visitor', 'trafficEvents', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'visitor_id' })
  visitor?: Visitor;
  @ManyToOne('User', 'trafficEvents', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'user_id' })
  user?: User;
  @ManyToOne('Project', 'trafficEvents', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'project_id' })
  project?: Project;
  @ManyToOne('LearningClass', 'trafficEvents', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'class_id' })
  class?: LearningClass;
  @ManyToOne('MentorProfile', 'trafficEvents', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'mentor_id' })
  mentor?: MentorProfile;
}

// D:\typescript\makerhub\be\src\modules\users\entities\user.entity.ts

import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinTable,
  ManyToMany,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Role } from '~/modules/role-permissions/entities/role.entity';
import type { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import type { MediaObject } from '~/infrastructure/storage/entitiy/media-objects.entity';
import type { Order } from '~/modules/orders/entities/order.entity';
import type { Enrollment } from '~/modules/enrollments/entities/enrollment.entity';
import type { Entitlement } from '~/modules/entitlements/entities/entitlement.entity';
import type { Subscription } from '~/modules/subscriptions/entities/subscription.entity';
import type { Bookmark } from '~/modules/learning/entities/bookmark.entity';
import type { LessonProgress } from '~/modules/projects/entities/lesson-progress.entity';
import type { ProjectProgress } from '~/modules/projects/entities/project-progress.entity';
import type { TrafficEvent } from '~/modules/traffics/entities/traffic.entity';
import type { Visitor } from '~/modules/users/entities/visitor.entity';
@Entity({ name: 'users' })
@Index('UQ_users_email', ['email'], { unique: true })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ type: 'varchar', length: 100, nullable: false })
  name: string;
  @Column({ type: 'varchar', length: 100, nullable: false })
  email: string;
  @Column({ type: 'varchar', nullable: false })
  password: string;
  @ManyToMany('Role', 'users')
  @JoinTable({
    name: 'user_roles',
    joinColumn: { name: 'id_user', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'id_role', referencedColumnName: 'id' },
  })
  roles: Role[];
  @Column({ name: 'refresh_token', type: 'text', nullable: true })
  refreshToken?: string | null;
  @CreateDateColumn({ type: 'timestamp with time zone', name: 'created_at' })
  createdAt?: string;
  @UpdateDateColumn({ type: 'timestamp with time zone', name: 'updated_at' })
  updatedAt?: string;
  @DeleteDateColumn({ type: 'timestamp with time zone', name: 'deleted_at' })
  deletedAt?: Date;
  @OneToOne('MentorProfile', 'user')
  mentorProfile?: MentorProfile;
  @OneToMany('Project', 'author')
  authoredProjects?: Project[];
  @OneToMany('LearningClass', 'author')
  authoredClasses?: LearningClass[];
  @OneToMany('MediaObject', 'owner')
  mediaObjects?: MediaObject[];
  @OneToMany('Order', 'user')
  orders?: Order[];
  @OneToMany('Enrollment', 'user')
  enrollments?: Enrollment[];
  @OneToMany('Entitlement', 'user')
  entitlements?: Entitlement[];
  @OneToMany('Subscription', 'user')
  subscriptions?: Subscription[];
  @OneToMany('Bookmark', 'user')
  bookmarks?: Bookmark[];
  @OneToMany('LessonProgress', 'user')
  lessonProgress?: LessonProgress[];
  @OneToMany('ProjectProgress', 'user')
  projectProgress?: ProjectProgress[];
  @OneToMany('TrafficEvent', 'user')
  trafficEvents?: TrafficEvent[];
  @OneToMany('Visitor', 'user')
  visitors?: Visitor[];
}

// D:\typescript\makerhub\be\src\modules\users\entities\visitor.entity.ts

import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { TrafficEvent } from '~/modules/traffics/entities/traffic.entity';
@Entity('visitors')
@Index(['userId'])
export class Visitor {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ name: 'anonymous_id', type: 'varchar', length: 120, unique: true })
  anonymousId: string;
  @Column({ name: 'user_id', type: 'uuid', nullable: true })
  userId?: string;
  @Column({ name: 'user_agent', type: 'varchar', length: 500, nullable: true })
  userAgent?: string;
  @Column({ name: 'ip_hash', type: 'varchar', length: 128, nullable: true })
  ipHash?: string;
  @CreateDateColumn({ name: 'first_seen_at' })
  firstSeenAt: Date;
  @Column({ name: 'last_seen_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  lastSeenAt: Date;
  @ManyToOne('User', 'visitors', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'user_id' })
  user?: User;
  @OneToMany('TrafficEvent', 'visitor')
  trafficEvents: TrafficEvent[];
}
```
