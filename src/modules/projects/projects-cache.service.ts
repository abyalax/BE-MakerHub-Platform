import { Injectable } from '@nestjs/common';
import { CacheService } from '~/infrastructure/cache/cache.service';
import { AdminQueryProjectDto, QueryProjectDto } from './dto/query-project.dto';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { LessonDto, MediaObjectPayloadDto, MentorStatusDto, SectionDto } from './dto/project-content.dto';
import { ContentStatus } from './project.enums';
import { ProjectsService } from './projects.service';
import { UserPayload } from '~/common/types/global';
import { QueryCategoryProjectDto } from './dto/query-category-project.dto';

@Injectable()
export class ProjectsCacheService {
  private readonly KEY_PREFIX = 'project';

  constructor(
    private readonly cache: CacheService,
    private readonly projectsService: ProjectsService,
  ) {}

  private keyList(query: QueryProjectDto): string {
    return `${this.KEY_PREFIX}:public:list:${JSON.stringify(query)}`;
  }

  async listCategories(query: QueryCategoryProjectDto) {
    return this.cache.getOrSet(`${this.KEY_PREFIX}:categories`, () => this.projectsService.listCategories(query), 300);
  }

  async listPublic(query: QueryProjectDto) {
    return this.cache.getOrSet(this.keyList(query), () => this.projectsService.listPublic(query), 300);
  }

  async listFeatured() {
    return this.cache.getOrSet(`${this.KEY_PREFIX}:featured`, () => this.projectsService.listFeatured(), 300);
  }

  async getPublicBySlug(slug: string) {
    return this.projectsService.getPublicBySlug(slug);
  }

  async getPublicMentor(id: string) {
    return this.cache.getOrSet(`${this.KEY_PREFIX}:mentor:${id}`, () => this.projectsService.getPublicMentor(id), 300);
  }

  async listMine(user: UserPayload, query: QueryProjectDto) {
    return this.projectsService.listMine(user, query);
  }

  async getMine(user: UserPayload, id: string) {
    return this.projectsService.getMine(user, id);
  }

  async createProject(user: UserPayload, payload: CreateProjectDto) {
    const result = await this.projectsService.createProject(user, payload);
    await this.invalidateProjectLists();
    return result;
  }

  async updateProject(user: UserPayload, id: string, payload: UpdateProjectDto) {
    const result = await this.projectsService.updateProject(user, id, payload);
    await this.invalidateProjectLists();
    return result;
  }

  async publishProject(user: UserPayload, id: string) {
    const result = await this.projectsService.publishProject(user, id);
    await this.invalidateProjectLists();
    return result;
  }

  async archiveProject(user: UserPayload, id: string) {
    const result = await this.projectsService.archiveProject(user, id);
    await this.invalidateProjectLists();
    return result;
  }

  async unpublishProject(user: UserPayload, id: string) {
    const result = await this.projectsService.unpublishProject(user, id);
    await this.invalidateProjectLists();
    return result;
  }

  async deleteProject(user: UserPayload, id: string) {
    const result = await this.projectsService.deleteProject(user, id);
    await this.invalidateProjectLists();
    return result;
  }

  async createSection(user: UserPayload, projectId: string, payload: SectionDto) {
    const result = await this.projectsService.createSection(user, projectId, payload);
    await this.invalidateProjectLists();
    return result;
  }

  async updateSection(user: UserPayload, projectId: string, sectionId: string, payload: SectionDto) {
    const result = await this.projectsService.updateSection(user, projectId, sectionId, payload);
    await this.invalidateProjectLists();
    return result;
  }

  async deleteSection(user: UserPayload, projectId: string, sectionId: string) {
    const result = await this.projectsService.deleteSection(user, projectId, sectionId);
    await this.invalidateProjectLists();
    return result;
  }

  async createLesson(user: UserPayload, projectId: string, sectionId: string, payload: LessonDto) {
    const result = await this.projectsService.createLesson(user, projectId, sectionId, payload);
    await this.invalidateProjectLists();
    return result;
  }

  async updateLesson(user: UserPayload, projectId: string, sectionId: string, lessonId: string, payload: LessonDto) {
    const result = await this.projectsService.updateLesson(user, projectId, sectionId, lessonId, payload);
    await this.invalidateProjectLists();
    return result;
  }

  async deleteLesson(user: UserPayload, projectId: string, sectionId: string, lessonId: string) {
    const result = await this.projectsService.deleteLesson(user, projectId, sectionId, lessonId);
    await this.invalidateProjectLists();
    return result;
  }

  async createMediaObject(user: UserPayload, payload: MediaObjectPayloadDto) {
    const result = await this.projectsService.createMediaObject(user, payload);
    await this.invalidateProjectLists();
    return result;
  }

  async listAdmin(query: AdminQueryProjectDto) {
    return this.projectsService.listAdmin(query);
  }

  async moderateProject(id: string, status: Extract<ContentStatus, ContentStatus.PUBLISHED | ContentStatus.ARCHIVED | ContentStatus.REJECTED>) {
    const result = await this.projectsService.moderateProject(id, status);
    await this.invalidateProjectLists();
    return result;
  }

  async listMentors(query: QueryProjectDto) {
    return this.projectsService.listMentors(query);
  }

  async setMentorStatus(id: string, payload: MentorStatusDto) {
    const result = await this.projectsService.setMentorStatus(id, payload);
    await this.invalidateProjectLists();
    return result;
  }

  async invalidateProjectLists(): Promise<void> {
    await this.cache.clearByPattern(`${this.KEY_PREFIX}:public:*`);
    await this.cache.clearByPattern(`${this.KEY_PREFIX}:featured`);
    await this.cache.clearByPattern(`${this.KEY_PREFIX}:mentor:*`);
  }
}
