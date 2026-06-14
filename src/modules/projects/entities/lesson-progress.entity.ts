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

  @Column({ name: 'lesson_id', type: 'uuid' })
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
