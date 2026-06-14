import { Provider } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { REPOSITORY } from '~/common/constants/database';
import { JwtGuard } from '~/common/guards/jwt.guard';
import { PermissionsGuard } from '~/common/guards/permission.guard';
import { CacheService } from '~/infrastructure/cache/cache.service';
import { PostgreeConnection } from '~/infrastructure/database/database.provider';
import { RedisService } from '~/infrastructure/redis/redis.service';
import { Category } from './entities/category.entity';
import { Project } from './entities/project.entity';
import { ProjectsCacheService } from './projects-cache.service';
import { ProjectsService } from './projects.service';
import { MediaObject } from '~/infrastructure/storage/entitiy/media-objects.entity';
import { CompletionCriteria } from '../learning/entities/completion-criteria.entity';
import { ClassProject } from '../learning/entities/class-project.entity';
import { ProjectAssignment } from './entities/project-assignment';
import { ProjectLesson } from './entities/project-lesson';
import { ProjectSection } from './entities/project-section';
import { UrlGenerationService } from '~/infrastructure/storage/url-generation.service';
import { ProjectRepository } from './projects.repository';

export const projectProvider: Provider[] = [
  CacheService,
  RedisService,
  UrlGenerationService,
  ProjectsCacheService,
  ProjectRepository,
  ProjectsService,
  JwtGuard,
  PermissionsGuard,
  { provide: REPOSITORY.PROJECT, useFactory: (dataSource: DataSource) => dataSource.getRepository(Project), inject: [PostgreeConnection.provide] },
  { provide: REPOSITORY.CATEGORY, useFactory: (dataSource: DataSource) => dataSource.getRepository(Category), inject: [PostgreeConnection.provide] },
  {
    provide: REPOSITORY.MEDIA_OBJECT,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(MediaObject),
    inject: [PostgreeConnection.provide],
  },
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
    provide: REPOSITORY.PROJECT_ASSIGNMENT,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(ProjectAssignment),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.COMPLETION_CRITERIA,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(CompletionCriteria),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.CLASS_PROJECT,
    useFactory: (dataSource: DataSource) => dataSource.getRepository(ClassProject),
    inject: [PostgreeConnection.provide],
  },
  {
    provide: REPOSITORY.MENTOR_PROFILE,
    useFactory: (dataSource: DataSource) => dataSource.getRepository('MentorProfile'),
    inject: [PostgreeConnection.provide],
  },
];
