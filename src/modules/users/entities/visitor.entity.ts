import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { User } from '~/modules/users/entities/user.entity';
import type { TrafficEvent } from '~/modules/traffics/entities/traffic.entity';

@Entity('visitors')
@Index(['userId'])
export class Visitor {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'anonymous_id', type: 'varchar', length: 120, unique: true })
  anonymousId: string;

  @Column({ name: 'user_id', type: 'uuid', nullable: true })
  userId?: string;

  @Column({ name: 'user_agent', type: 'varchar', length: 500, nullable: true })
  userAgent?: string;

  @Column({ name: 'ip_hash', type: 'varchar', length: 128, nullable: true })
  ipHash?: string;

  @CreateDateColumn({ name: 'first_seen_at' })
  firstSeenAt: Date;

  @Column({ name: 'last_seen_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  lastSeenAt: Date;

  @ManyToOne('User', 'visitors', { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'user_id' })
  user?: User;

  @OneToMany('TrafficEvent', 'visitor')
  trafficEvents: TrafficEvent[];
}
