import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import { RevenueRuleScope } from '../revenue.enums';

@Entity('revenue_share_rules')
@Index(['scope'])
export class RevenueShareRule {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: RevenueRuleScope, default: RevenueRuleScope.PLATFORM })
  scope: RevenueRuleScope;

  @Column({ name: 'mentor_id', type: 'uuid', nullable: true })
  mentorId?: string;

  @Column({ name: 'class_id', type: 'uuid', nullable: true })
  classId?: string;

  @Column({ name: 'mentor_percent', type: 'decimal', precision: 5, scale: 2 })
  mentorPercent: string;

  @Column({ name: 'platform_percent', type: 'decimal', precision: 5, scale: 2 })
  platformPercent: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne('MentorProfile', 'revenueShareRules', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'mentor_id' })
  mentor?: MentorProfile;

  @ManyToOne('LearningClass', 'revenueShareRules', { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'class_id' })
  class?: LearningClass;
}
