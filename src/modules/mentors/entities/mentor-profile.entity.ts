import { Column, CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import type { RevenueShareRule } from '~/modules/revenue/entities/revenue-share-rule.entity';
import type { MentorPayout } from '~/modules/mentors/entities/mentor-payout.entity';
import type { TrafficEvent } from '~/modules/traffics/entities/traffic.entity';

@Entity('mentor_profiles')
export class MentorProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid', unique: true })
  userId: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  headline?: string;

  @Column({ type: 'text', nullable: true })
  bio?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  expertise?: string;

  @Column({ name: 'website_url', type: 'varchar', length: 255, nullable: true })
  websiteUrl?: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToOne('User', 'mentorProfile', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany('Project', 'mentor')
  projects: Project[];

  @OneToMany('LearningClass', 'mentor')
  classes: LearningClass[];

  @OneToMany('RevenueShareRule', 'mentor')
  revenueShareRules: RevenueShareRule[];

  @OneToMany('MentorPayout', 'mentor')
  payouts: MentorPayout[];

  @OneToMany('TrafficEvent', 'mentor')
  trafficEvents: TrafficEvent[];
}
