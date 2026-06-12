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
