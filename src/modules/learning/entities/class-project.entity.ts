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
