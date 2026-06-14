import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { DeepPartial, Repository, SelectQueryBuilder } from 'typeorm';
import { In } from 'typeorm';
import { REPOSITORY } from '~/common/constants/database';
import { DatabaseUtils } from '~/infrastructure/database/database.utils';
import { Pagination } from '~/common/utils/pagination.utils';
import { MediaObject } from '~/infrastructure/storage/entitiy/media-objects.entity';
import { UrlGenerationService } from '~/infrastructure/storage/url-generation.service';
import { Category } from '~/modules/projects/entities/category.entity';
import { Project } from '~/modules/projects/entities/project.entity';
import { ClassType, ContentAccessType, ContentStatus } from '~/modules/projects/project.enums';
import { User } from '~/modules/users/entities/user.entity';
import { CreateLearningDto } from './dto/create-learning.dto';
import { LearningProjectDto, LearningPublicListDto } from './dto/learning-project.dto';
import { QueryLearningDto } from './dto/query-learning.dto';
import { UpdateLearningDto } from './dto/update-learning.dto';
import { ClassProject } from './entities/class-project.entity';
import { LearningClass } from './entities/learning.entity';
import { MentorProfile } from '../mentors/entities/mentor-profile.entity';
import { UserPayload } from '~/common/types/global';
import { UserUtil } from '../users/user.util';
import { plainToInstance } from 'class-transformer';

type LearningWithPresentation = {
  id: string;
  mentorId: string;
  authorId: string;
  categoryId?: number;
  coverAssetId?: string;
  title: string;
  slug: string;
  description: string;
  classType: ClassType;
  status: ContentStatus;
  price: number;
  currency: string;
  publishedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
  coverUrl: string | null;
  projectCount: number;
  startProject?: {
    id: string;
    title: string;
    slug: string;
    summary: string | undefined;
    description: string;
    accessType: ContentAccessType;
    coverUrl: string | null;
  };
  mentor?: {
    id: string;
    headline: string | undefined;
    expertise: string | undefined;
    name: string;
  };
  category?: {
    id: number;
    name: string;
    slug: string;
  };
  projects: Array<{
    classId: string;
    projectId: string;
    sortOrder: number;
    class: LearningClass;
    project: {
      id: string;
      title: string;
      slug: string;
      summary: string | undefined;
      description: string;
      accessType: ContentAccessType;
      coverUrl: string | null;
    };
  }>;
};

const toSlug = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 240) || 'learning';

@Injectable()
export class LearningService {
  constructor(
    @Inject(REPOSITORY.LEARNING_CLASS)
    private readonly learningRepository: Repository<LearningClass>,

    @Inject(REPOSITORY.CLASS_PROJECT)
    private readonly classProjectRepository: Repository<ClassProject>,

    @Inject(REPOSITORY.PROJECT)
    private readonly projectRepository: Repository<Project>,

    @Inject(REPOSITORY.CATEGORY)
    private readonly categoryRepository: Repository<Category>,

    @Inject(REPOSITORY.MEDIA_OBJECT)
    private readonly mediaObjectRepository: Repository<MediaObject>,

    @Inject(REPOSITORY.MENTOR_PROFILE)
    private readonly mentorRepository: Repository<MentorProfile>,

    private readonly urlGenerationService: UrlGenerationService,
  ) {}

  async listMine(user: UserPayload, query: QueryLearningDto) {
    const mentor = await this.getMentorForUser(user);
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;

    const qb = this.learningBaseQuery()
      .where('learning.mentorId = :mentorId', { mentorId: mentor.id })
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('learning.updatedAt', 'DESC')
      .addOrderBy('classProject.sortOrder', 'ASC');

    this.applyFilters(qb, query);

    const [items, total] = await qb.getManyAndCount();
    return Pagination.toPaginated({
      data: items.map((learning) => this.normalizeLearning(learning)),
      page,
      limit,
      total,
      search: query.search,
    });
  }

  async getMine(user: UserPayload, id: string) {
    const learning = await this.getOwnedLearning(user, id);
    return this.normalizeLearning(learning);
  }

  async createLearning(user: UserPayload, payload: CreateLearningDto) {
    const mentor = await this.getMentorForUser(user);
    if (!mentor.isActive) throw new ForbiddenException('Mentor account is suspended');

    await this.assertCategoryExists(payload.categoryId);
    const links = this.normalizeProjectLinks(payload);
    if (!links.length) throw new BadRequestException('At least one published project is required');
    await this.validatePublishedOwnedProjects(user.id, links);

    const learning = await this.learningRepository.save({
      mentorId: mentor.id,
      authorId: user.id,
      categoryId: payload.categoryId,
      coverAssetId: payload.coverAssetId ?? null,
      title: payload.title,
      slug: await this.createUniqueSlug(payload.title),
      description: payload.description,
      classType: payload.classType ?? ClassType.FREE,
      status: ContentStatus.DRAFT,
      price: 0,
      currency: 'IDR',
      publishedAt: null,
    } as DeepPartial<LearningClass>);

    await this.replaceClassProjects(learning.id, links);
    return this.normalizeLearning(await this.getLearningOrFail(learning.id));
  }

  async updateLearning(user: UserPayload, id: string, payload: UpdateLearningDto) {
    const learning = await this.getOwnedLearning(user, id);
    if (payload.categoryId !== undefined) await this.assertCategoryExists(payload.categoryId);

    const hasProjectUpdate = payload.projects !== undefined || payload.projectIds !== undefined;
    const links = hasProjectUpdate ? this.normalizeProjectLinks(payload) : undefined;

    if (links) {
      if (links.length) {
        await this.validatePublishedOwnedProjects(learning.authorId, links);
      }
      await this.replaceClassProjects(id, links);
    }

    const nextStatus = links?.length === 0 ? ContentStatus.DRAFT : (payload.status ?? learning.status);
    if (nextStatus === ContentStatus.PUBLISHED) {
      await this.assertPublishable(id, learning.authorId, links);
    }

    await this.learningRepository.update(id, {
      title: payload.title ?? learning.title,
      description: payload.description ?? learning.description,
      categoryId: payload.categoryId === undefined ? learning.categoryId : payload.categoryId,
      coverAssetId: payload.coverAssetId === undefined ? learning.coverAssetId : payload.coverAssetId,
      classType: payload.classType ?? learning.classType,
      status: nextStatus,
      publishedAt:
        nextStatus === ContentStatus.PUBLISHED
          ? (learning.publishedAt ?? new Date())
          : nextStatus === ContentStatus.DRAFT
            ? null
            : learning.publishedAt,
    });

    return this.normalizeLearning(await this.getLearningOrFail(id));
  }

  async publishLearning(user: UserPayload, id: string) {
    const learning = await this.getOwnedLearning(user, id);
    const mentor = await this.getMentorForUser(user);
    await this.assertPublishable(id, learning.authorId);
    await this.learningRepository.update(id, { status: ContentStatus.PUBLISHED, publishedAt: new Date(), mentorId: mentor.id });
    return this.normalizeLearning(await this.getLearningOrFail(id));
  }

  async unpublishLearning(user: UserPayload, id: string) {
    await this.getOwnedLearning(user, id);
    await this.learningRepository.update(id, { status: ContentStatus.DRAFT, publishedAt: null });
    return this.normalizeLearning(await this.getLearningOrFail(id));
  }

  async deleteLearning(user: UserPayload, id: string) {
    await this.getOwnedLearning(user, id);
    const result = await this.learningRepository.delete(id);
    if (!result.affected) throw new NotFoundException('Learning not found');
    return true;
  }

  async listPublic(query: QueryLearningDto) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 12;

    const qb = this.learningBaseQuery()
      .where('learning.status = :status', { status: ContentStatus.PUBLISHED })
      .andWhere('mentor.isActive = true')
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('learning.publishedAt', 'DESC', 'NULLS LAST')
      .addOrderBy('learning.createdAt', 'DESC')
      .addOrderBy('classProject.sortOrder', 'ASC');

    this.applyFilters(qb, { ...query, status: undefined });

    const [items, total] = await qb.getManyAndCount();

    const normalized = items.map((learning) => this.normalizeLearning(learning));

    const plainItems = plainToInstance(LearningPublicListDto, normalized, {
      excludeExtraneousValues: true,
    });

    return Pagination.toPaginated({
      data: plainItems,
      page,
      limit,
      total,
      search: query.search,
    });
  }

  async getPublicBySlug(category: string, slug: string) {
    const learning = await this.learningBaseQuery()
      .where('learning.status = :status', { status: ContentStatus.PUBLISHED })
      .andWhere('learning.slug = :slug', { slug })
      .andWhere('category.slug = :category', { category })
      .andWhere('mentor.isActive = true')
      .orderBy('classProject.sortOrder', 'ASC')
      .getOne();

    if (!learning) throw new NotFoundException('Learning not found');
    return this.normalizeLearning(learning);
  }

  private learningBaseQuery() {
    return this.learningRepository
      .createQueryBuilder('learning')
      .leftJoinAndSelect('learning.category', 'category')
      .leftJoinAndSelect('learning.mentor', 'mentor')
      .leftJoinAndSelect('mentor.user', 'mentorUser')
      .leftJoinAndSelect('learning.coverAsset', 'coverAsset')
      .leftJoinAndSelect('learning.projects', 'classProject')
      .leftJoinAndSelect('classProject.project', 'project')
      .leftJoinAndSelect('project.category', 'projectCategory')
      .leftJoinAndSelect('project.coverAsset', 'projectCoverAsset');
  }

  private applyFilters(qb: SelectQueryBuilder<LearningClass>, query: QueryLearningDto): void {
    if (query.category) qb.andWhere('category.slug = :category', { category: query.category });
    if (query.status) qb.andWhere('learning.status = :statusFilter', { statusFilter: query.status });
    if (query.type) qb.andWhere('learning.classType = :type', { type: query.type });
    if (!query.search) return;

    const searchQuery = DatabaseUtils.toPrefixTsQuery(query.search);
    if (!searchQuery) return;

    const learningDocument = DatabaseUtils.toTsVector<LearningClass>(['title', 'description'], 'learning');
    const categoryDocument = DatabaseUtils.toTsVector<Category>(['name', 'slug', 'description'], 'category');
    const mentorDocument = DatabaseUtils.toTsVector<MentorProfile>(['headline', 'bio', 'expertise'], 'mentor');
    const mentorUserDocument = DatabaseUtils.toTsVector<User>(['name', 'email'], 'mentorUser');
    const projectDocument = DatabaseUtils.toTsVector<Project>(['title', 'summary', 'description'], 'project');
    const tsQuery = `to_tsquery('simple'::regconfig, :searchQuery)`;

    qb.andWhere(
      `(
        ${learningDocument} @@ ${tsQuery}
        OR ${categoryDocument} @@ ${tsQuery}
        OR ${mentorDocument} @@ ${tsQuery}
        OR ${mentorUserDocument} @@ ${tsQuery}
        OR ${projectDocument} @@ ${tsQuery}
      )`,
      { searchQuery },
    ).addSelect(
      `GREATEST(
        ts_rank_cd(${learningDocument}, ${tsQuery}) * 3.0,
        ts_rank_cd(${categoryDocument}, ${tsQuery}) * 2.0,
        ts_rank_cd(${mentorDocument}, ${tsQuery}) * 1.5,
        ts_rank_cd(${mentorUserDocument}, ${tsQuery}) * 1.5,
        ts_rank_cd(${projectDocument}, ${tsQuery}) * 2.5
      )`,
      'relevance',
    );
  }

  private normalizeProjectLinks(payload: Pick<CreateLearningDto, 'projects' | 'projectIds'>): LearningProjectDto[] {
    const rawLinks = payload.projects?.length ? payload.projects : payload.projectIds?.map((projectId, index) => ({ projectId, sortOrder: index }));
    const links = rawLinks ?? [];
    const seen = new Set<string>();

    return links
      .filter((link) => {
        if (seen.has(link.projectId)) return false;
        seen.add(link.projectId);
        return true;
      })
      .map((link, index) => ({
        projectId: link.projectId,
        sortOrder: link.sortOrder ?? index,
      }))
      .sort((left, right) => left.sortOrder - right.sortOrder);
  }

  private async validatePublishedOwnedProjects(authorId: string, links: LearningProjectDto[]): Promise<Project[]> {
    const ids = links.map((link) => link.projectId);
    const projects = await this.projectRepository.find({ where: { id: In(ids) }, relations: { category: true, coverAsset: true } });
    if (projects.length !== ids.length) throw new BadRequestException('One or more projects were not found');

    const unpublished = projects.find((project) => project.status !== ContentStatus.PUBLISHED);
    if (unpublished) throw new BadRequestException('Selected projects must be published');

    return projects;
  }

  private async replaceClassProjects(classId: string, links: LearningProjectDto[]): Promise<void> {
    await this.classProjectRepository.delete({ classId });
    if (!links.length) return;

    await this.classProjectRepository.save(
      links.map((link) =>
        this.classProjectRepository.create({
          classId,
          projectId: link.projectId,
          sortOrder: link.sortOrder,
        }),
      ),
    );
  }

  private async assertPublishable(classId: string, authorId: string, pendingLinks?: LearningProjectDto[]): Promise<void> {
    const learning = await this.getLearningOrFail(classId);
    if (!learning.title || !learning.description || !learning.categoryId) {
      throw new BadRequestException('Learning is missing required publication fields');
    }

    const links = pendingLinks ?? learning.projects?.map((item) => ({ projectId: item.projectId, sortOrder: item.sortOrder })) ?? [];
    if (!links.length) throw new BadRequestException('Learning cannot be published without linked projects');
    await this.validatePublishedOwnedProjects(authorId, links);
  }

  private async assertCategoryExists(categoryId: number): Promise<void> {
    const exists = await this.categoryRepository.exist({ where: { id: categoryId } });
    if (!exists) throw new BadRequestException('Category not found');
  }

  private async getOwnedLearning(user: UserPayload, id: string): Promise<LearningClass> {
    const learning = await this.getLearningOrFail(id);
    const isAdmin = UserUtil.hasRole(user, 'Admin');
    if (learning.authorId !== user.id && !isAdmin) throw new ForbiddenException('You can only manage your own learning paths');
    return learning;
  }

  private async getLearningOrFail(id: string): Promise<LearningClass> {
    const learning = await this.learningBaseQuery().where('learning.id = :id', { id }).orderBy('classProject.sortOrder', 'ASC').getOne();
    if (!learning) throw new NotFoundException('Learning not found');
    return learning;
  }

  private async getMentorForUser(user: UserPayload): Promise<MentorProfile> {
    let mentor = await this.mentorRepository.findOne({ where: { userId: user.id } });
    if (!mentor) {
      mentor = this.mentorRepository.create({ userId: user.id, headline: `${user.name} mentor`, isActive: true } as MentorProfile);
      mentor = await this.mentorRepository.save(mentor);
    }
    return mentor;
  }

  private async createUniqueSlug(source: string, ignoreLearningId?: string): Promise<string> {
    const base = toSlug(source);
    let slug = base;
    let suffix = 2;

    while (true) {
      const qb = this.learningRepository.createQueryBuilder('learning').select('learning.id').where('learning.slug = :slug', { slug });
      if (ignoreLearningId) qb.andWhere('learning.id != :id', { id: ignoreLearningId });

      const existing = await qb.getOne();
      if (!existing) return slug;

      slug = `${base}-${suffix}`;
      suffix += 1;
    }
  }

  private normalizeLearning(learning: LearningClass): LearningWithPresentation {
    const orderedClassProjects = [...(learning.projects ?? [])]
      .filter((item) => item.project) // remove orphan class_projects without valid project relation
      .sort((left, right) => left.sortOrder - right.sortOrder);

    const projects = orderedClassProjects.map((item) => {
      const project = item.project;

      return {
        classId: item.classId,
        projectId: item.projectId,
        sortOrder: item.sortOrder,
        class: learning,
        project: {
          id: project.id,
          title: project.title,
          slug: project.slug,
          summary: project.summary,
          description: project.description,
          accessType: project.accessType,
          coverUrl: project.coverAsset ? this.urlGenerationService.buildUrl(project.coverAsset) : null,
        },
      };
    });

    return {
      id: learning.id,
      mentorId: learning.mentorId,
      authorId: learning.authorId,
      categoryId: learning.categoryId,
      coverAssetId: learning.coverAssetId,
      title: learning.title,
      slug: learning.slug,
      description: learning.description,
      classType: learning.classType,
      status: learning.status,
      price: learning.price,
      currency: learning.currency,
      publishedAt: learning.publishedAt,
      createdAt: learning.createdAt,
      updatedAt: learning.updatedAt,
      coverUrl: learning.coverAsset ? this.urlGenerationService.buildUrl(learning.coverAsset) : null,
      category: learning.category
        ? {
            id: learning.category.id,
            name: learning.category.name,
            slug: learning.category.slug,
          }
        : undefined,
      mentor: learning.mentor
        ? {
            id: learning.mentor.id,
            headline: learning.mentor.headline,
            expertise: learning.mentor.expertise,
            name: learning.mentor.user?.name,
          }
        : undefined,
      projects,
      projectCount: projects.length,
      startProject: projects[0]?.project ?? undefined,
    };
  }
}
