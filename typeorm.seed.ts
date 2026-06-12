import { configDotenv } from 'dotenv';
import { DataSource, type DataSourceOptions } from 'typeorm';
import type { SeederOptions } from 'typeorm-extension';
import { Permission } from '~/modules/auth/entities/permission.entity';
import { Notification } from '~/modules/notifications/entities/notification.entity';
import { OrderItem } from '~/modules/orders/entities/order-item.entity';
import { Order } from '~/modules/orders/entities/order.entity';
import { Payment } from '~/modules/payments/entities/payment.entity';
import { User } from '~/modules/users/entities/user.entity';
import { RolePermission } from '~/modules/role-permissions/entities/role-permissions.entity';
import { MediaObject } from '~/infrastructure/storage/entitiy/media-objects.entity';
import { Role } from '~/modules/role-permissions/entities/role.entity';
import { Transaction } from '~/modules/payments/entities/transaction.entity';
import { Attachment } from '~/modules/attachment/entities/attachment.entity';
import { Enrollment } from '~/modules/enrollments/entities/enrollment.entity';
import { Entitlement } from '~/modules/entitlements/entities/entitlement.entity';
import { Bookmark } from '~/modules/learning/entities/bookmark.entity';
import { ClassProject } from '~/modules/learning/entities/class-project.entity';
import { CompletionCriteria } from '~/modules/learning/entities/completion-criteria.entity';
import { LearningClass } from '~/modules/learning/entities/learning.entity';
import { MentorPayout } from '~/modules/mentors/entities/mentor-payout.entity';
import { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import { Category } from '~/modules/projects/entities/category.entity';
import { LessonProgress } from '~/modules/projects/entities/lesson-progress.entity';
import { ProjectProgress } from '~/modules/projects/entities/project-progress.entity';
import { Project } from '~/modules/projects/entities/project.entity';
import { RevenueShareRule } from '~/modules/revenue/entities/revenue-share-rule.entity';
import { SubscriptionPlan } from '~/modules/subscriptions/entities/subscription-plan.entity';
import { Subscription } from '~/modules/subscriptions/entities/subscription.entity';
import { TrafficEvent } from '~/modules/traffics/entities/traffic.entity';
import { Visitor } from '~/modules/users/entities/visitor.entity';
import { ProjectAssignment } from '~/modules/projects/entities/project-assignment';
import { ProjectLesson } from '~/modules/projects/entities/project-lesson';
import { ProjectSection } from '~/modules/projects/entities/project-section';

configDotenv();

const dataSourceOptions: DataSourceOptions & SeederOptions = {
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [
    MediaObject,
    Attachment,
    Permission,
    Enrollment,
    Order,
    OrderItem,
    Payment,
    Transaction,
    Notification,
    User,
    Visitor,
    Role,
    RolePermission,
    Entitlement,
    Bookmark,
    ClassProject,
    CompletionCriteria,
    LearningClass,
    MentorPayout,
    MentorProfile,
    Category,
    LessonProgress,
    ProjectProgress,
    Project,
    ProjectAssignment,
    ProjectLesson,
    ProjectSection,
    RevenueShareRule,
    Subscription,
    SubscriptionPlan,
    TrafficEvent,
  ],
  synchronize: false,
  seeds: ['./src/infrastructure/database/seeds/*.seed.ts'],
  logging: true,
};

export const dataSource = new DataSource(dataSourceOptions);
