import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { ProjectSection } from '~/modules/projects/entities/project-section';
import type { MediaObject } from '~/infrastructure/storage/entitiy/media-objects.entity';
import type { ProjectAssignment } from '~/modules/projects/entities/project-assignment';
import type { CompletionCriteria } from '~/modules/learning/entities/completion-criteria.entity';
import type { LessonProgress } from '~/modules/projects/entities/lesson-progress.entity';

@Entity('project_lessons')
@Index('idx_project_lessons_section_id', ['sectionId'])
export class ProjectLesson {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'section_id', type: 'uuid' })
  sectionId: string;

  @Column({ name: 'video_asset_id', type: 'uuid', nullable: true })
  videoAssetId?: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  content?: string;

  @Column({ name: 'is_preview', type: 'boolean', default: false })
  isPreview: boolean;

  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne('ProjectSection', 'lessons', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'section_id' })
  section: ProjectSection;

  @ManyToOne('MediaObject', 'lessonVideoUsages', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'video_asset_id' })
  videoAsset?: MediaObject;

  @OneToMany('MediaObject', 'lesson')
  assets: MediaObject[];

  @OneToMany('ProjectAssignment', 'lesson')
  assignments: ProjectAssignment[];

  @OneToMany('CompletionCriteria', 'lesson')
  completionCriteria: CompletionCriteria[];

  @OneToMany('LessonProgress', 'lesson')
  progress: LessonProgress[];
}
