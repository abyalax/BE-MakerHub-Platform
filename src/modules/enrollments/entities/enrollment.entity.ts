import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import type { ProjectProgress } from '~/modules/projects/entities/project-progress.entity';
import { EnrollmentStatus } from '../enrollment.enums';

@Entity('enrollments')
@Unique(['userId', 'classId'])
@Index(['status'])
export class Enrollment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'class_id', type: 'uuid' })
  classId: string;

  @Column({ type: 'enum', enum: EnrollmentStatus, default: EnrollmentStatus.ACTIVE })
  status: EnrollmentStatus;

  @Column({ name: 'progress_percent', type: 'decimal', precision: 5, scale: 2, default: 0 })
  progressPercent: string;

  @CreateDateColumn({ name: 'enrolled_at' })
  enrolledAt: Date;

  @Column({ name: 'completed_at', type: 'timestamp', nullable: true })
  completedAt?: Date;

  @ManyToOne('User', 'enrollments')
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne('LearningClass', 'enrollments', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'class_id' })
  class: LearningClass;

  @OneToMany('ProjectProgress', 'enrollment')
  projectProgress: ProjectProgress[];
}
