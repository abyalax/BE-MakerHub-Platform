import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { REPOSITORY } from '~/common/constants/database';
import { Project } from './entities/project.entity';
import { ContentStatus } from './project.enums';

@Injectable()
export class ProjectRepository extends Repository<Project> {
  constructor(
    @Inject(REPOSITORY.PROJECT)
    readonly repository: Repository<Project>,
  ) {
    super(repository.target, repository.manager, repository.queryRunner);
  }

  public projectDetailQuery() {
    return this.createQueryBuilder('project')
      .leftJoinAndSelect('project.category', 'category')
      .leftJoinAndSelect('project.mentor', 'mentor')
      .leftJoinAndSelect('mentor.user', 'mentorUser')
      .leftJoinAndSelect('project.coverAsset', 'coverAsset')
      .leftJoinAndSelect('project.sections', 'section')
      .leftJoinAndSelect('section.lessons', 'lesson')
      .leftJoinAndSelect('lesson.videoAsset', 'videoAsset')
      .leftJoinAndSelect('lesson.assets', 'lessonAsset');
  }

  public publicProjectDetailQuery() {
    return this.projectDetailQuery()
      .where('project.status = :status', { status: ContentStatus.PUBLISHED })
      .andWhere('mentor.isActive = true')
      .orderBy('section.sortOrder', 'ASC')
      .addOrderBy('lesson.sortOrder', 'ASC');
  }
}
