import { Provider } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { REPOSITORY } from '~/common/constants/database';
import { PostgreeConnection } from '~/infrastructure/database/database.provider';
import { Enrollment } from './entities/enrollment.entity';
import { EnrollmentsService } from './enrollments.service';
import { LearningClass } from '../learning/entities/learning.entity';
import { ProjectProgress } from '../projects/entities/project-progress.entity';

export const enrollmentProvider: Provider[] = [
  EnrollmentsService,
  {
    provide: REPOSITORY.ENROLLMENT,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Enrollment),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.LEARNING_CLASS,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(LearningClass),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.PROJECT_PROGRESS,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(ProjectProgress),
    inject: [PostgreeConnection.provide],
  },
];
