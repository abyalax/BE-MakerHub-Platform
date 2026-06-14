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

  @Column({ name: 'content_json', type: 'jsonb', nullable: true })
  contentJson?: unknown;

  @Column({ name: 'toc_json', type: 'jsonb', nullable: true })
  tocJson?: unknown;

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
  publishedAt?: Date | null;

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
