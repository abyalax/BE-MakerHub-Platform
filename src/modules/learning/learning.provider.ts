import { Provider } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { REPOSITORY } from '~/common/constants/database';
import { JwtGuard } from '~/common/guards/jwt.guard';
import { PermissionsGuard } from '~/common/guards/permission.guard';
import { PostgreeConnection } from '~/infrastructure/database/database.provider';
import { MediaObject } from '~/infrastructure/storage/entitiy/media-objects.entity';
import { UrlGenerationService } from '~/infrastructure/storage/url-generation.service';
import { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import { Category } from '~/modules/projects/entities/category.entity';
import { Project } from '~/modules/projects/entities/project.entity';
import { ProjectSection } from '~/modules/projects/entities/project-section';
import { ProjectLesson } from '~/modules/projects/entities/project-lesson';
import { LessonProgress } from '~/modules/projects/entities/lesson-progress.entity';
import { ProjectProgress } from '~/modules/projects/entities/project-progress.entity';
import { Enrollment } from '~/modules/enrollments/entities/enrollment.entity';
import { ClassProject } from './entities/class-project.entity';
import { LearningClass } from './entities/learning.entity';
import { LearningService } from './learning.service';

export const learningProvider: Provider[] = [
  UrlGenerationService,
  LearningService,
  JwtGuard,
  PermissionsGuard,
  {
    provide: REPOSITORY.LEARNING_CLASS,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(LearningClass),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.CLASS_PROJECT,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(ClassProject),
    inject: [PostgreeConnection.provide],
  },
  { provide: REPOSITORY.PROJECT, useFactory: (dataSource: DataSource) => dataSource.getRepository(Project), inject: [PostgreeConnection.provide] },
  { provide: REPOSITORY.CATEGORY, useFactory: (dataSource: DataSource) => dataSource.getRepository(Category), inject: [PostgreeConnection.provide] },
  {
    provide: REPOSITORY.PROJECT_SECTION,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(ProjectSection),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.PROJECT_LESSON,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(ProjectLesson),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.LESSON_PROGRESS,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(LessonProgress),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.PROJECT_PROGRESS,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(ProjectProgress),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.ENROLLMENT,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Enrollment),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.MEDIA_OBJECT,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(MediaObject),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.MENTOR_PROFILE,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(MentorProfile),
    inject: [PostgreeConnection.provide],
  },
];
