import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { ProjectLesson } from '~/modules/projects/entities/project-lesson';
import type { MediaObject } from '~/infrastructure/storage/entitiy/media-objects.entity';
import type { CompletionCriteria } from '~/modules/learning/entities/completion-criteria.entity';

@Entity('project_assignments')
@Index('idx_project_assignment_project_id', ['projectId'])
@Index('idx_project_assignment_lesson_id', ['lessonId'])
export class ProjectAssignment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'project_id', type: 'uuid' })
  projectId: string;

  @Column({ name: 'lesson_id', type: 'uuid', nullable: true })
  lessonId?: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text' })
  instructions: string;

  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne('Project', 'assignments', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @ManyToOne('ProjectLesson', 'assignments', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'lesson_id' })
  lesson?: ProjectLesson;

  @OneToMany('MediaObject', 'assignment')
  assets: MediaObject[];

  @OneToMany('CompletionCriteria', 'assignment')
  completionCriteria: CompletionCriteria[];
}
