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

  @Column({ name: 'lesson_id', type: 'uuid', nullable: true })
  lessonId?: string;

  @Column({ name: 'assignment_id', type: 'uuid', nullable: true })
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
