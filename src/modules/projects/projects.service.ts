import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { paginate, PaginateQuery } from 'nestjs-paginate';
import type { DeepPartial, FindOptionsWhere, Repository, SelectQueryBuilder } from 'typeorm';
import { REPOSITORY } from '~/common/constants/database';
import { Category } from './entities/category.entity';
import { Project } from './entities/project.entity';
import { AssetKind, ContentStatus } from './project.enums';
import { AdminQueryProjectDto, QueryProjectDto } from './dto/query-project.dto';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { LessonDto, MediaObjectPayloadDto, MentorStatusDto, SectionDto } from './dto/project-content.dto';
import { PROJECT_PAGINATION_CONFIG } from './projects-pagination.config';
import { MediaObject } from '~/infrastructure/storage/entitiy/media-objects.entity';
import { ProjectLesson } from './entities/project-lesson';
import { ProjectSection } from './entities/project-section';
import { UrlGenerationService } from '~/infrastructure/storage/url-generation.service';
import { Pagination } from '~/common/utils/pagination.utils';
import { DatabaseUtils } from '~/infrastructure/database/database.utils';
import { User } from '../users/entities/user.entity';
import { ProjectRepository } from './projects.repository';
import { CategoryDto, ProjectDto } from './dto/project.dto';
import { ClassProject } from '../learning/entities/class-project.entity';
import { URLink } from '~/common/utils/url.utils';
import { UserUtil } from '../users/user.util';
import { MentorProfile } from '../mentors/entities/mentor-profile.entity';
import { Markdown, TiptapNode, TOCItem } from '~/common/utils/markdown.utils';
import '~/common/types/global';
import { UserPayload } from '~/common/types/global';
import { CATEGORY_PAGINATION_CONFIG } from './category-pagination.config';
import { QueryCategoryProjectDto } from './dto/query-category-project.dto';

type ModeratableProjectStatus = ContentStatus.PUBLISHED | ContentStatus.ARCHIVED | ContentStatus.REJECTED;

const normalizeObjectives = (objectives?: string[] | null): string[] => {
  const seen = new Set<string>();

  return (objectives ?? [])
    .map((objective) => objective.trim())
    .filter((objective) => {
      if (!objective) return false;
      const key = objective.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
};

const projectRelations = {
  category: true,
  mentor: { user: true },
  coverAsset: true,
  sections: { lessons: { videoAsset: true, assets: true } },
};

@Injectable()
export class ProjectsService {
  constructor(
    @Inject(REPOSITORY.CATEGORY)
    private readonly categoryRepository: Repository<Category>,

    @Inject(REPOSITORY.MEDIA_OBJECT)
    private readonly MediaObjectRepository: Repository<MediaObject>,

    @Inject(REPOSITORY.PROJECT_SECTION)
    private readonly sectionRepository: Repository<ProjectSection>,

    @Inject(REPOSITORY.PROJECT_LESSON)
    private readonly lessonRepository: Repository<ProjectLesson>,

    @Inject(REPOSITORY.CLASS_PROJECT)
    private readonly classProjectRepository: Repository<ClassProject>,

    @Inject(REPOSITORY.MENTOR_PROFILE)
    private readonly mentorRepository: Repository<MentorProfile>,

    private readonly projectRepository: ProjectRepository,
    private readonly urlGenerationService: UrlGenerationService,
  ) {}

  async listCategories(query: QueryCategoryProjectDto) {
    const sortBy: [string, string][] = query.sort_by && query.sort_order ? [[query.sort_by, query.sort_order]] : [['updatedAt', 'DESC']];
    const mappedQuery: PaginateQuery = {
      page: query.page,
      limit: query.limit,
      search: query.search,
      sortBy,
      path: '',
    };

    const paginatedCategories = await paginate(mappedQuery, this.categoryRepository, CATEGORY_PAGINATION_CONFIG);

    const categories = plainToInstance(CategoryDto, paginatedCategories.data, {
      excludeExtraneousValues: true,
    });

    return {
      meta: paginatedCategories.meta,
      links: paginatedCategories.links,
      data: categories,
    };
  }

  async listPublic(query: QueryProjectDto) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 12;

    const qb = this.publicProjectQuery()
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('project.publishedAt', 'DESC', 'NULLS LAST')
      .addOrderBy('project.createdAt', 'DESC');

    if (query.category) qb.andWhere('category.slug = :category', { category: query.category });
    if (query.featured) qb.andWhere('lesson.id IS NOT NULL');
    if (query.search) this.applySearch(qb, query.search);

    const [items, total] = await qb.getManyAndCount();

    const data = await this.withLearningMetadata(items.map((p) => this.normalizeProject(p)));

    const plainItems = plainToInstance(ProjectDto, data, {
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

  async listFeatured() {
    const projects = await this.publicProjectQuery()
      .andWhere('lesson.id IS NOT NULL')
      .orderBy('project.publishedAt', 'DESC', 'NULLS LAST')
      .addOrderBy('project.createdAt', 'DESC')
      .take(6)
      .getMany();
    return await this.withLearningMetadata(projects.map((project) => this.normalizeProject(project)));
  }

  async getPublicBySlug(slug: string) {
    const project = await this.projectRepository.publicProjectDetailQuery().andWhere('project.slug = :slug', { slug }).getOne();
    if (!project) throw new NotFoundException('Project not found');
    const [projectWithLearning] = await this.withLearningMetadata([this.normalizeProject(project)]);
    return projectWithLearning;
  }

  async getPublicMentor(id: string) {
    const mentor = await this.mentorRepository.findOne({
      where: { id, isActive: true } as FindOptionsWhere<MentorProfile>,
      relations: ['user', 'projects'],
    });
    if (!mentor) throw new NotFoundException('Mentor not found');

    const projects = await this.projectRepository.find({
      where: { mentorId: id, status: ContentStatus.PUBLISHED },
      relations: projectRelations,
      order: { publishedAt: 'DESC', createdAt: 'DESC' },
    });
    return { ...mentor, projects: projects.map((project) => this.normalizeProject(project)) };
  }

  async listMine(user: UserPayload, query: QueryProjectDto) {
    const mentor = await this.getMentorForUser(user);
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;

    const qb = this.projectRepository
      .projectDetailQuery()
      .where('project.mentorId = :mentorId', { mentorId: mentor.id })
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('project.updatedAt', 'DESC');

    if (query.search) this.applySearch(qb, query.search);

    const [items, total] = await qb.getManyAndCount();

    const data = items.map((p) => this.normalizeProject(p));

    const plainItems = plainToInstance(ProjectDto, data, {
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

  async getMine(user: UserPayload, id: string) {
    return await this.getOwnedProject(user, id);
  }

  async createProject(user: UserPayload, payload: CreateProjectDto) {
    const mentor = await this.getMentorForUser(user);
    if (!mentor.isActive) throw new ForbiddenException('Mentor account is suspended');

    const imageSources = Markdown.collectImageSources(payload.contentJson);
    const firstContentImage = await this.findFirstOwnedMediaBySources(user.id, imageSources);

    const project = {
      mentorId: mentor.id,
      authorId: user.id,
      categoryId: payload.categoryId ?? null,
      coverAssetId: firstContentImage?.id ?? payload.coverAssetId ?? null,
      title: payload.title,
      slug: await this.createUniqueSlug(payload.title),
      summary: payload.summary ?? null,
      description: payload.description,
      contentJson: payload.contentJson ?? null,
      tocJson: this.generateToc(payload.contentJson, payload.description),
      objectives: normalizeObjectives(payload.objectives),
      accessType: payload.accessType,
      status: ContentStatus.DRAFT,
      price: payload.price,
      currency: payload.currency ?? 'IDR',
    } as DeepPartial<Project>;

    const saved = await this.projectRepository.save(project);
    await this.attachContentImagesToProject(user.id, saved.id, imageSources);
    return await this.getProjectOrFail(saved.id);
  }

  async updateProject(user: UserPayload, id: string, payload: UpdateProjectDto) {
    const project = await this.getOwnedProject(user, id);
    const contentJson = payload.contentJson ?? (project.contentJson as TiptapNode);
    const imageSources = Markdown.collectImageSources(contentJson);
    const firstContentImage = await this.findFirstOwnedMediaBySources(user.id, imageSources);
    const next = this.projectRepository.merge(project, {
      ...payload,
      categoryId: payload.categoryId === undefined ? project.categoryId : payload.categoryId,
      coverAssetId: firstContentImage?.id ?? (payload.coverAssetId === undefined ? project.coverAssetId : payload.coverAssetId),
      objectives: payload.objectives === undefined ? project.objectives : normalizeObjectives(payload.objectives),
      tocJson:
        payload.contentJson === undefined && payload.description === undefined
          ? project.tocJson
          : this.generateToc(payload.contentJson, payload.description),
    });

    await this.projectRepository.save(next);
    await this.attachContentImagesToProject(user.id, id, imageSources);
    return await this.getProjectOrFail(id);
  }

  async publishProject(user: UserPayload, id: string) {
    const project = await this.getOwnedProject(user, id);
    if (!project.title || !project.description) throw new BadRequestException('Project is missing required publication fields');
    await this.projectRepository.update(id, { status: ContentStatus.PUBLISHED, publishedAt: new Date() });
    return await this.getProjectOrFail(id);
  }

  async archiveProject(user: UserPayload, id: string) {
    await this.getOwnedProject(user, id);
    await this.projectRepository.update(id, { status: ContentStatus.ARCHIVED });
    return await this.getProjectOrFail(id);
  }

  async unpublishProject(user: UserPayload, id: string) {
    await this.getOwnedProject(user, id);
    await this.projectRepository.update(id, { status: ContentStatus.DRAFT, publishedAt: null });
    return await this.getProjectOrFail(id);
  }

  async deleteProject(user: UserPayload, id: string) {
    await this.getOwnedProject(user, id);
    const result = await this.projectRepository.delete(id);
    if (!result.affected) throw new NotFoundException('Project not found');
    return true;
  }

  async createSection(user: UserPayload, projectId: string, payload: SectionDto) {
    await this.getOwnedProject(user, projectId);
    return this.sectionRepository.save(this.sectionRepository.create({ projectId, title: payload.title, sortOrder: payload.sortOrder ?? 0 }));
  }

  async updateSection(user: UserPayload, projectId: string, sectionId: string, payload: SectionDto) {
    await this.getOwnedProject(user, projectId);
    await this.assertSectionInProject(projectId, sectionId);
    await this.sectionRepository.update(sectionId, payload);
    return this.sectionRepository.findOneByOrFail({ id: sectionId });
  }

  async deleteSection(user: UserPayload, projectId: string, sectionId: string) {
    await this.getOwnedProject(user, projectId);
    await this.assertSectionInProject(projectId, sectionId);
    await this.sectionRepository.delete(sectionId);
    return true;
  }

  async createLesson(user: UserPayload, projectId: string, sectionId: string, payload: LessonDto) {
    await this.getOwnedProject(user, projectId);
    await this.assertSectionInProject(projectId, sectionId);
    return this.lessonRepository.save({
      sectionId,
      title: payload.title,
      content: payload.content ?? null,
      isPreview: payload.isPreview ?? false,
      sortOrder: payload.sortOrder ?? 0,
      videoAssetId: payload.videoAssetId ?? null,
    } as DeepPartial<ProjectLesson>);
  }

  async updateLesson(user: UserPayload, projectId: string, sectionId: string, lessonId: string, payload: LessonDto) {
    await this.getOwnedProject(user, projectId);
    await this.assertLessonInSection(sectionId, lessonId);
    await this.lessonRepository.update(lessonId, {
      title: payload.title,
      content: payload.content,
      isPreview: payload.isPreview ?? false,
      sortOrder: payload.sortOrder ?? 0,
      videoAssetId: payload.videoAssetId,
    });
    return this.lessonRepository.findOneByOrFail({ id: lessonId });
  }

  async deleteLesson(user: UserPayload, projectId: string, sectionId: string, lessonId: string) {
    await this.getOwnedProject(user, projectId);
    await this.assertLessonInSection(sectionId, lessonId);
    await this.lessonRepository.delete(lessonId);
    return true;
  }

  async createMediaObject(user: UserPayload, payload: MediaObjectPayloadDto) {
    this.validateMediaPayload(payload);
    if (payload.projectId) await this.getOwnedProject(user, payload.projectId);
    return this.MediaObjectRepository.save({
      ownerId: user.id,
      projectId: payload.projectId ?? null,
      lessonId: payload.lessonId ?? null,
      assignmentId: payload.assignmentId ?? null,
      bucket: 'external',
      objectKey: payload.objectKey,
      originalFileName: payload.originalFileName,
      mimeType: payload.mimeType,
      size: payload.sizeBytes,
      assetKind: payload.assetKind,
      visibility: payload.visibility,
      publicUrl: payload.publicUrl ?? null,
    } as DeepPartial<MediaObject>);
  }

  async listAdmin(query: AdminQueryProjectDto) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const sortBy: [string, string][] = query.sort_by && query.sort_order ? [[query.sort_by, query.sort_order]] : [['updatedAt', 'DESC']];
    const paginateQuery: PaginateQuery = { page, limit, search: query.search, sortBy, path: '' };
    return await paginate(paginateQuery, this.projectRepository, {
      ...PROJECT_PAGINATION_CONFIG,
      where: query.status ? { status: query.status } : undefined,
    });
  }

  async moderateProject(id: string, status: ModeratableProjectStatus) {
    await this.projectRepository.update(id, { status, publishedAt: status === ContentStatus.PUBLISHED ? new Date() : undefined });
    return await this.getProjectOrFail(id);
  }

  async listMentors(query: QueryProjectDto) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const qb = this.mentorRepository
      .createQueryBuilder('mentor')
      .leftJoinAndSelect('mentor.user', 'user')
      .loadRelationCountAndMap('mentor.projectCount', 'mentor.projects')
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('mentor.updatedAt', 'DESC');
    if (query.search)
      qb.andWhere('(mentor.headline ILIKE :search OR mentor.expertise ILIKE :search OR user.name ILIKE :search OR user.email ILIKE :search)', {
        search: `%${query.search}%`,
      });
    const [items, total] = await qb.getManyAndCount();
    return Pagination.toPaginated({
      data: items,
      page,
      limit,
      total,
      search: query.search,
      sortBy: [['mentor.updatedAt', 'DESC']],
      searchBy: ['mentor.headline', 'mentor.expertise', 'user.name', 'user.email'],
    });
  }

  async setMentorStatus(id: string, payload: MentorStatusDto) {
    await this.mentorRepository.update(id, { isActive: payload.isActive });
    const mentor = await this.mentorRepository.findOne({ where: { id } as FindOptionsWhere<MentorProfile>, relations: ['user'] });
    if (!mentor) throw new NotFoundException('Mentor not found');
    return mentor;
  }

  private publicProjectQuery() {
    return this.projectRepository
      .createQueryBuilder('project')
      .leftJoin('project.category', 'category')
      .leftJoin('project.mentor', 'mentor')
      .leftJoin('mentor.user', 'mentorUser')
      .leftJoin('project.coverAsset', 'coverAsset')
      .select([
        'project.id',
        'project.title',
        'project.slug',
        'project.summary',
        'project.description',
        'project.objectives',
        'project.accessType',
        'project.price',
        'project.currency',
        'project.publishedAt',
        'project.createdAt',

        'category.id',
        'category.name',
        'category.slug',

        'mentor.id',
        'mentor.headline',

        'mentorUser.id',
        'mentorUser.name',

        'coverAsset.id',
        'coverAsset.bucket',
        'coverAsset.objectKey',
      ])
      .where('project.status = :status', { status: ContentStatus.PUBLISHED })
      .andWhere('mentor.isActive = true');
  }

  private async getMentorForUser(user: UserPayload): Promise<MentorProfile> {
    let mentor = await this.mentorRepository.findOne({ where: { userId: user.id } as FindOptionsWhere<MentorProfile>, relations: ['user'] });
    if (!mentor) {
      mentor = this.mentorRepository.create({ userId: user.id, headline: `${user.name} mentor`, isActive: true } as MentorProfile);
      mentor = await this.mentorRepository.save(mentor);
    }
    return mentor;
  }

  private applySearch(qb: SelectQueryBuilder<Project>, search: string): void {
    const searchQuery = DatabaseUtils.toPrefixTsQuery(search);
    if (!searchQuery) return;

    const projectDocument = DatabaseUtils.toTsVector<Project>(['title', 'summary', 'description'], 'project');
    const categoryDocument = DatabaseUtils.toTsVector<Category>(['name', 'slug', 'description'], 'category');
    const mentorDocument = DatabaseUtils.toTsVector<MentorProfile>(['headline', 'bio', 'expertise'], 'mentor');
    const mentorUserDocument = DatabaseUtils.toTsVector<User>(['name', 'email'], 'mentorUser');
    const tsQuery = `to_tsquery('simple'::regconfig, :searchQuery)`;

    qb.andWhere(
      `(
      project.id IN (
        SELECT p.id
        FROM projects p
        WHERE ${DatabaseUtils.toTsVector<Project>(['title', 'summary', 'description'], 'p')} @@ ${tsQuery}
      )
      OR project.category_id IN (
        SELECT c.id
        FROM categories c
        WHERE ${DatabaseUtils.toTsVector<Category>(['name', 'slug', 'description'], 'c')} @@ ${tsQuery}
      )
      OR project.mentor_id IN (
        SELECT m.id
        FROM mentor_profiles m
        WHERE ${DatabaseUtils.toTsVector<MentorProfile>(['headline', 'bio', 'expertise'], 'm')} @@ ${tsQuery}
      )
      OR project.mentor_id IN (
        SELECT m.id
        FROM mentor_profiles m
        WHERE m.user_id IN (
          SELECT u.id
          FROM users u
          WHERE ${DatabaseUtils.toTsVector<User>(['name', 'email'], 'u')} @@ ${tsQuery}
        )
      )
    )`,
      { searchQuery },
    )
      .addSelect(
        `GREATEST(
      ts_rank_cd(${projectDocument}, ${tsQuery}) * 3.0,
      ts_rank_cd(${categoryDocument}, ${tsQuery}) * 2.5,
      ts_rank_cd(${mentorDocument}, ${tsQuery}) * 2.0,
      ts_rank_cd(${mentorUserDocument}, ${tsQuery}) * 2.0
    )`,
        'relevance',
      )
      .orderBy('relevance', 'DESC');
  }

  private async getOwnedProject(user: UserPayload, id: string): Promise<Project> {
    const project = await this.getProjectOrFail(id);
    const isAdmin = !UserUtil.hasRole(user, 'Admin');
    if (project.authorId !== user.id && isAdmin) throw new ForbiddenException('You can only manage your own projects');
    return project;
  }

  private async getProjectOrFail(id: string): Promise<Project> {
    const project = await this.projectRepository.findOne({ where: { id }, relations: projectRelations });
    if (!project) throw new NotFoundException('Project not found');
    return this.normalizeProject(project);
  }

  private generateToc(contentJson?: Record<string, unknown>, markdown?: string): TOCItem[] {
    const jsonToc = Markdown.buildTOC(contentJson);
    return jsonToc.length ? jsonToc : Markdown.buildMarkdownTOC(markdown);
  }

  private async findOwnedMediaBySources(ownerId: string, sources: string[]): Promise<MediaObject[]> {
    const normalizedSources = new Set(sources.map((source) => URLink.normalizeMediaUrl(source)));
    if (!normalizedSources.size) return [];

    const mediaObjects = await this.MediaObjectRepository.find({ where: { ownerId } });

    return mediaObjects.filter((media) => {
      const candidates = [
        media.publicUrl,
        this.urlGenerationService.buildUrl(media),
        this.urlGenerationService.buildUrlFromParts(media.bucket, media.objectKey),
      ].filter((candidate): candidate is string => Boolean(candidate));

      return candidates.some((candidate) => normalizedSources.has(URLink.normalizeMediaUrl(candidate)));
    });
  }

  private async findFirstOwnedMediaBySources(ownerId: string, sources: string[]): Promise<MediaObject | null> {
    const mediaObjects = await this.findOwnedMediaBySources(ownerId, sources);
    if (!mediaObjects.length) return null;

    const byUrl = new Map<string, MediaObject>();
    mediaObjects.forEach((media) => {
      byUrl.set(URLink.normalizeMediaUrl(this.urlGenerationService.buildUrl(media)), media);
      if (media.publicUrl) byUrl.set(URLink.normalizeMediaUrl(media.publicUrl), media);
    });

    for (const source of sources) {
      const media = byUrl.get(URLink.normalizeMediaUrl(source));
      if (media) return media;
    }

    return mediaObjects[0];
  }

  private async attachContentImagesToProject(ownerId: string, projectId: string, sources: string[]): Promise<void> {
    const mediaObjects = await this.findOwnedMediaBySources(ownerId, sources);
    if (!mediaObjects.length) return;

    await this.MediaObjectRepository.update(
      mediaObjects.map((media) => media.id),
      { projectId },
    );
  }

  private normalizeProject<T extends Project>(project: T): T & { coverUrl: string | null; toc: TOCItem[]; mentor: unknown } {
    const coverUrl = project.coverAsset ? this.urlGenerationService.buildUrl(project.coverAsset) : null;
    const toc = Array.isArray(project.tocJson) ? (project.tocJson as TOCItem[]) : [];
    const mentor = project.mentor
      ? {
          ...project.mentor,
          name: project.mentor.user?.name,
          email: project.mentor.user?.email,
        }
      : project.mentor;

    return {
      ...project,
      coverUrl,
      toc,
      mentor,
    };
  }

  private async withLearningMetadata<T extends Project>(
    projects: T[],
  ): Promise<
    Array<
      T & {
        hasLearning: boolean;
        learningSlug?: string;
        learningCategorySlug?: string;
        learningTitle?: string;
      }
    >
  > {
    const projectIds = projects.map((project) => project.id);
    if (!projectIds.length) {
      return projects.map((project) => ({ ...project, hasLearning: false }));
    }

    const classProjects = await this.classProjectRepository
      .createQueryBuilder('classProject')
      .leftJoinAndSelect('classProject.class', 'learning')
      .leftJoinAndSelect('learning.category', 'learningCategory')
      .where('classProject.projectId IN (:...projectIds)', { projectIds })
      .andWhere('learning.status = :status', { status: ContentStatus.PUBLISHED })
      .orderBy('learning.publishedAt', 'DESC', 'NULLS LAST')
      .addOrderBy('learning.createdAt', 'DESC')
      .getMany();

    const latestByProjectId = new Map<string, ClassProject>();
    for (const classProject of classProjects) {
      if (!latestByProjectId.has(classProject.projectId)) latestByProjectId.set(classProject.projectId, classProject);
    }

    return projects.map((project) => {
      const classProject = latestByProjectId.get(project.id);
      const learning = classProject?.class;

      return {
        ...project,
        hasLearning: Boolean(learning),
        learningSlug: learning?.slug,
        learningCategorySlug: learning?.category?.slug,
        learningTitle: learning?.title,
      };
    });
  }

  private async assertSectionInProject(projectId: string, sectionId: string): Promise<void> {
    const section = await this.sectionRepository.findOneBy({ id: sectionId, projectId });
    if (!section) throw new NotFoundException('Section not found');
  }

  private async assertLessonInSection(sectionId: string, lessonId: string): Promise<void> {
    const lesson = await this.lessonRepository.findOneBy({ id: lessonId, sectionId });
    if (!lesson) throw new NotFoundException('Lesson not found');
  }

  private async createUniqueSlug(source: string, ignoreProjectId?: string): Promise<string> {
    const base = URLink.toSlug(source);
    let slug = base;
    let suffix = 2;

    while (true) {
      const qb = this.projectRepository.createQueryBuilder('project').select('project.id').where('project.slug = :slug', { slug });
      if (ignoreProjectId) qb.andWhere('project.id != :id', { id: ignoreProjectId });

      const existing = await qb.getOne();
      if (!existing) return slug;

      slug = `${base}-${suffix}`;
      suffix += 1;
    }
  }

  private validateMediaPayload(payload: MediaObjectPayloadDto): void {
    const mimeType = payload.mimeType.toLowerCase();
    const valid =
      ((payload.assetKind === AssetKind.COVER_IMAGE || payload.assetKind === AssetKind.IMAGE) && mimeType.startsWith('image/')) ||
      (payload.assetKind === AssetKind.PDF && mimeType === 'application/pdf') ||
      (payload.assetKind === AssetKind.VIDEO && mimeType.startsWith('video/')) ||
      payload.assetKind === AssetKind.EBOOK ||
      payload.assetKind === AssetKind.RESOURCE;
    if (!valid) throw new BadRequestException('Media type is not valid for the selected asset kind');
  }
}
