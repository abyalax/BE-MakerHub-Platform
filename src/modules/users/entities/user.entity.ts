import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinTable,
  ManyToMany,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { Role } from '~/modules/role-permissions/entities/role.entity';
import type { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import type { Project } from '~/modules/projects/entities/project.entity';
import type { LearningClass } from '~/modules/learning/entities/learning.entity';
import type { MediaObject } from '~/infrastructure/storage/entitiy/media-objects.entity';
import type { Order } from '~/modules/orders/entities/order.entity';
import type { Enrollment } from '~/modules/enrollments/entities/enrollment.entity';
import type { Entitlement } from '~/modules/entitlements/entities/entitlement.entity';
import type { Subscription } from '~/modules/subscriptions/entities/subscription.entity';
import type { Bookmark } from '~/modules/learning/entities/bookmark.entity';
import type { LessonProgress } from '~/modules/projects/entities/lesson-progress.entity';
import type { ProjectProgress } from '~/modules/projects/entities/project-progress.entity';
import type { TrafficEvent } from '~/modules/traffics/entities/traffic.entity';
import type { Visitor } from '~/modules/users/entities/visitor.entity';

@Entity({ name: 'users' })
@Index('UQ_users_email', ['email'], { unique: true })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  email: string;

  @Column({ type: 'varchar', nullable: false })
  password: string;

  @ManyToMany('Role', 'users')
  @JoinTable({
    name: 'user_roles',
    joinColumn: { name: 'id_user', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'id_role', referencedColumnName: 'id' },
  })
  roles: Role[];

  @Column({ name: 'refresh_token', type: 'text', nullable: true })
  refreshToken?: string | null;

  @CreateDateColumn({ type: 'timestamp with time zone', name: 'created_at' })
  createdAt?: string;

  @UpdateDateColumn({ type: 'timestamp with time zone', name: 'updated_at' })
  updatedAt?: string;

  @DeleteDateColumn({ type: 'timestamp with time zone', name: 'deleted_at' })
  deletedAt?: Date;

  @OneToOne('MentorProfile', 'user')
  mentorProfile?: MentorProfile;

  @OneToMany('Project', 'author')
  authoredProjects?: Project[];

  @OneToMany('LearningClass', 'author')
  authoredClasses?: LearningClass[];

  @OneToMany('MediaObject', 'owner')
  mediaObjects?: MediaObject[];

  @OneToMany('Order', 'user')
  orders?: Order[];

  @OneToMany('Enrollment', 'user')
  enrollments?: Enrollment[];

  @OneToMany('Entitlement', 'user')
  entitlements?: Entitlement[];

  @OneToMany('Subscription', 'user')
  subscriptions?: Subscription[];

  @OneToMany('Bookmark', 'user')
  bookmarks?: Bookmark[];

  @OneToMany('LessonProgress', 'user')
  lessonProgress?: LessonProgress[];

  @OneToMany('ProjectProgress', 'user')
  projectProgress?: ProjectProgress[];

  @OneToMany('TrafficEvent', 'user')
  trafficEvents?: TrafficEvent[];

  @OneToMany('Visitor', 'user')
  visitors?: Visitor[];
}
