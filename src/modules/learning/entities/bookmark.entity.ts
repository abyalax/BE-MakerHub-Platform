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

  @Column({ name: 'project_id', type: 'uuid', nullable: true })
  projectId?: string;

  @Column({ name: 'class_id', type: 'uuid', nullable: true })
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
