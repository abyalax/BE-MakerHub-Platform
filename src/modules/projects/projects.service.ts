import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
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
import { ProjectListDto } from './dto/project-response.dto';
import { Pagination } from '~/common/utils/pagination.utils';
import { DatabaseUtils } from '~/common/utils/database.utils';
import { User } from '../users/entities/user.entity';
import { ProjectRepository } from './projects.repository';

export type RequestRole = { id: string; name: string };
export type RequestUser = { id: string; name: string; email: string; roles?: RequestRole[] };
type ModeratableProjectStatus = ContentStatus.PUBLISHED | ContentStatus.ARCHIVED | ContentStatus.REJECTED;
type TiptapNode = {
  type?: string;
  attrs?: Record<string, unknown>;
  content?: TiptapNode[];
  text?: string;
};
type TocItem = {
  id: string;
  title: string;
  level: number;
};
type MentorProfileRecord = {
  id: string;
  userId: string;
  headline?: string | null;
  bio?: string | null;
  expertise?: string | null;
  websiteUrl?: string | null;
  isActive: boolean;
  user?: { id: string; name: string; email: string };
  projects?: Project[];
  _count?: { projects: number };
};

const projectRelations = {
  category: true,
  mentor: { user: true },
  coverAsset: true,
  sections: { lessons: { videoAsset: true, assets: true } },
};

const toSlug = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 240) || 'project';

const hasRole = (user: RequestUser | undefined, roleName: string): boolean => user?.roles?.some((role) => role.name === roleName) ?? false;

const getNodeText = (node: TiptapNode): string => {
  if (typeof node.text === 'string') return node.text;
  return node.content?.map(getNodeText).join('') ?? '';
};

const toTocId = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section';

const buildToc = (contentJson?: TiptapNode): TocItem[] => {
  if (!contentJson) return [];

  const usedIds = new Map<string, number>();
  const toc: TocItem[] = [];

  const visit = (node: TiptapNode): void => {
    if (node.type === 'heading') {
      const title = getNodeText(node).trim();
      const level = typeof node.attrs?.level === 'number' ? node.attrs.level : 1;
      if (title) {
        const baseId = toTocId(title);
        const nextCount = (usedIds.get(baseId) ?? 0) + 1;
        usedIds.set(baseId, nextCount);
        toc.push({ id: nextCount === 1 ? baseId : `${baseId}-${nextCount}`, title, level });
      }
    }

    node.content?.forEach(visit);
  };

  visit(contentJson);
  return toc;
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

    @Inject(REPOSITORY.MENTOR_PROFILE)
    private readonly mentorRepository: Repository<MentorProfileRecord>,

    private readonly projectRepository: ProjectRepository,
    private readonly urlGenerationService: UrlGenerationService,
  ) {}

  async listCategories(): Promise<Category[]> {
    return this.categoryRepository.find({ order: { name: 'ASC' } });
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
    const data = items.map((p) => this.toProjectListDto(p));
    return Pagination.toPaginated({
      data,
      page,
      limit,
      total,
      search: query.search,
    });
  }

  async listFeatured() {
    return await this.publicProjectQuery()
      .andWhere('lesson.id IS NOT NULL')
      .orderBy('project.publishedAt', 'DESC', 'NULLS LAST')
      .addOrderBy('project.createdAt', 'DESC')
      .take(6)
      .getMany();
  }

  async getPublicBySlug(slug: string) {
    const project = await this.projectRepository.publicProjectDetailQuery().andWhere('project.slug = :slug', { slug }).getOne();
    if (!project) throw new NotFoundException('Project not found');
    return this.toProjectListDto(project);
  }

  async getPublicMentor(id: string) {
    const mentor = await this.mentorRepository.findOne({
      where: { id, isActive: true } as FindOptionsWhere<MentorProfileRecord>,
      relations: ['user', 'projects'],
    });
    if (!mentor) throw new NotFoundException('Mentor not found');

    const projects = await this.projectRepository.find({
      where: { mentorId: id, status: ContentStatus.PUBLISHED },
      relations: projectRelations,
      order: { publishedAt: 'DESC', createdAt: 'DESC' },
    });
    return { ...mentor, projects };
  }

  async listMine(user: RequestUser, query: QueryProjectDto) {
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
    const data = items.map((p) => this.toProjectListDto(p));
    return Pagination.toPaginated({
      data,
      page,
      limit,
      total,
      search: query.search,
    });
  }

  async getMine(user: RequestUser, id: string) {
    return await this.getOwnedProject(user, id);
  }

  async createProject(user: RequestUser, payload: CreateProjectDto) {
    const mentor = await this.getMentorForUser(user);
    if (!mentor.isActive) throw new ForbiddenException('Mentor account is suspended');

    const project = {
      mentorId: mentor.id,
      authorId: user.id,
      categoryId: payload.categoryId ?? null,
      coverAssetId: payload.coverAssetId ?? null,
      title: payload.title,
      slug: await this.createUniqueSlug(payload.slug ?? payload.title),
      summary: payload.summary ?? null,
      description: payload.description,
      contentJson: payload.contentJson ?? null,
      tocJson: buildToc(payload.contentJson),
      objectives: payload.objectives ?? [],
      accessType: payload.accessType,
      status: ContentStatus.DRAFT,
      price: payload.price,
      currency: payload.currency ?? 'IDR',
    } as DeepPartial<Project>;

    const saved = await this.projectRepository.save(project);
    return await this.getProjectOrFail(saved.id);
  }

  async updateProject(user: RequestUser, id: string, payload: UpdateProjectDto) {
    const project = await this.getOwnedProject(user, id);
    const next = this.projectRepository.merge(project, {
      ...payload,
      slug: payload.slug ? await this.createUniqueSlug(payload.slug, id) : project.slug,
      categoryId: payload.categoryId === undefined ? project.categoryId : payload.categoryId,
      coverAssetId: payload.coverAssetId === undefined ? project.coverAssetId : payload.coverAssetId,
      tocJson: payload.contentJson === undefined ? project.tocJson : buildToc(payload.contentJson),
    });

    await this.projectRepository.save(next);
    return await this.getProjectOrFail(id);
  }

  async publishProject(user: RequestUser, id: string) {
    const project = await this.getOwnedProject(user, id);
    if (!project.title || !project.description) throw new BadRequestException('Project is missing required publication fields');
    await this.projectRepository.update(id, { status: ContentStatus.PUBLISHED, publishedAt: new Date() });
    return await this.getProjectOrFail(id);
  }

  async archiveProject(user: RequestUser, id: string) {
    await this.getOwnedProject(user, id);
    await this.projectRepository.update(id, { status: ContentStatus.ARCHIVED });
    return await this.getProjectOrFail(id);
  }

  async createSection(user: RequestUser, projectId: string, payload: SectionDto) {
    await this.getOwnedProject(user, projectId);
    return this.sectionRepository.save(this.sectionRepository.create({ projectId, title: payload.title, sortOrder: payload.sortOrder ?? 0 }));
  }

  async updateSection(user: RequestUser, projectId: string, sectionId: string, payload: SectionDto) {
    await this.getOwnedProject(user, projectId);
    await this.assertSectionInProject(projectId, sectionId);
    await this.sectionRepository.update(sectionId, payload);
    return this.sectionRepository.findOneByOrFail({ id: sectionId });
  }

  async deleteSection(user: RequestUser, projectId: string, sectionId: string) {
    await this.getOwnedProject(user, projectId);
    await this.assertSectionInProject(projectId, sectionId);
    await this.sectionRepository.delete(sectionId);
    return true;
  }

  async createLesson(user: RequestUser, projectId: string, sectionId: string, payload: LessonDto) {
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

  async updateLesson(user: RequestUser, projectId: string, sectionId: string, lessonId: string, payload: LessonDto) {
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

  async deleteLesson(user: RequestUser, projectId: string, sectionId: string, lessonId: string) {
    await this.getOwnedProject(user, projectId);
    await this.assertLessonInSection(sectionId, lessonId);
    await this.lessonRepository.delete(lessonId);
    return true;
  }

  async createMediaObject(user: RequestUser, payload: MediaObjectPayloadDto) {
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
    const mentor = await this.mentorRepository.findOne({ where: { id } as FindOptionsWhere<MentorProfileRecord>, relations: ['user'] });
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
        'project.contentJson',
        'project.tocJson',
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

  private async getMentorForUser(user: RequestUser): Promise<MentorProfileRecord> {
    let mentor = await this.mentorRepository.findOne({ where: { userId: user.id } as FindOptionsWhere<MentorProfileRecord>, relations: ['user'] });
    if (!mentor) {
      mentor = this.mentorRepository.create({ userId: user.id, headline: `${user.name} mentor`, isActive: true } as MentorProfileRecord);
      mentor = await this.mentorRepository.save(mentor);
    }
    return mentor;
  }

  private applySearch(qb: SelectQueryBuilder<Project>, search: string): void {
    const searchQuery = DatabaseUtils.toPrefixTsQuery(search);
    if (!searchQuery) return;

    const projectDocument = DatabaseUtils.toTsVector<Project>(['title', 'summary', 'description'], 'project');
    const categoryDocument = DatabaseUtils.toTsVector<Category>(['name', 'slug', 'description'], 'category');
    const mentorDocument = DatabaseUtils.toTsVector<MentorProfileRecord>(['headline', 'bio', 'expertise'], 'mentor');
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
        WHERE ${DatabaseUtils.toTsVector<MentorProfileRecord>(['headline', 'bio', 'expertise'], 'm')} @@ ${tsQuery}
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

  private async getOwnedProject(user: RequestUser, id: string): Promise<Project> {
    const project = await this.getProjectOrFail(id);
    if (project.authorId !== user.id && !hasRole(user, 'Admin')) throw new ForbiddenException('You can only manage your own projects');
    return project;
  }

  private async getProjectOrFail(id: string): Promise<Project> {
    const project = await this.projectRepository.findOne({ where: { id }, relations: projectRelations });
    if (!project) throw new NotFoundException('Project not found');
    return project;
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
    const base = toSlug(source);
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

  private toProjectListDto(project: Project): ProjectListDto {
    return {
      id: project.id,
      title: project.title,
      slug: project.slug,
      summary: project.summary,
      description: project.description,
      contentJson: (project.contentJson as Record<string, unknown> | null | undefined) ?? null,
      tocJson: (project.tocJson as Record<string, unknown>[] | null | undefined) ?? null,
      accessType: project.accessType,
      price: project.price,
      currency: project.currency,
      publishedAt: project.publishedAt,

      coverUrl: project.coverAsset ? this.urlGenerationService.buildUrl(project.coverAsset) : null,

      category: project.category
        ? {
            id: project.category.id,
            name: project.category.name,
            slug: project.category.slug,
          }
        : null,

      mentor: project.mentor
        ? {
            id: project.mentor.id,
            name: project.mentor.user?.name ?? '',
            headline: project.mentor.headline,
          }
        : null,
    };
  }
}
