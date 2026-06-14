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
  publishedAt?: Date | null;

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
