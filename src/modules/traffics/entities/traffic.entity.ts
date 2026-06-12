import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import type { Visitor } from '~/modules/users/entities/visitor.entity';
import type { User } from '~/modules/users/entities/user.entity';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import type { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import { TrafficEventType } from '../traffics.enums';

@Entity('traffic_events')
@Index('idx_traffic_events_project_id', ['projectId'])
@Index('idx_traffic_events_class_id', ['classId'])
@Index('idx_traffic_events_mentor_id', ['mentorId'])
@Index(['eventType'])
@Index(['occurredAt'])
export class TrafficEvent {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'visitor_id', type: 'uuid', nullable: true })
  visitorId?: string;

  @Column({ name: 'user_id', type: 'uuid', nullable: true })
  userId?: string;

  @Column({ name: 'project_id', type: 'uuid', nullable: true })
  projectId?: string;

  @Column({ name: 'class_id', type: 'uuid', nullable: true })
  classId?: string;

  @Column({ name: 'mentor_id', type: 'uuid', nullable: true })
  mentorId?: string;

  @Column({ name: 'event_type', type: 'enum', enum: TrafficEventType })
  eventType: TrafficEventType;

  @Column({ type: 'varchar', length: 500 })
  path: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  referrer?: string;

  @Column({ name: 'search_term', type: 'varchar', length: 255, nullable: true })
  searchTerm?: string;

  @CreateDateColumn({ name: 'occurred_at' })
  occurredAt: Date;

  @ManyToOne('Visitor', 'trafficEvents', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'visitor_id' })
  visitor?: Visitor;

  @ManyToOne('User', 'trafficEvents', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'user_id' })
  user?: User;

  @ManyToOne('Project', 'trafficEvents', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'project_id' })
  project?: Project;

  @ManyToOne('LearningClass', 'trafficEvents', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'class_id' })
  class?: LearningClass;

  @ManyToOne('MentorProfile', 'trafficEvents', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'mentor_id' })
  mentor?: MentorProfile;
}
