import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { PERMISSIONS } from '~/common/constants/permissions';
import { Permissions } from '~/common/decorators/permissions.decorator';
import { JwtGuard } from '~/common/guards/jwt.guard';
import { PermissionsGuard } from '~/common/guards/permission.guard';
import { TResponse } from '~/common/types/response';
import { CreateProjectDto } from './dto/create-project.dto';
import { AdminQueryProjectDto, QueryProjectDto } from './dto/query-project.dto';
import { LessonDto, MediaObjectPayloadDto, MentorStatusDto, SectionDto } from './dto/project-content.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ContentStatus } from './project.enums';
import { ProjectsCacheService } from './projects-cache.service';
import { RequestUser } from './projects.service';

type RequestWithUser = Request & { user?: RequestUser };
const getUser = (req: RequestWithUser): RequestUser => req.user as RequestUser;

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsCacheService: ProjectsCacheService) {}

  @HttpCode(HttpStatus.OK)
  @Get('categories')
  async listCategories(): Promise<TResponse<unknown>> {
    return { message: 'get project categories successfully', data: await this.projectsCacheService.listCategories() };
  }

  @HttpCode(HttpStatus.OK)
  @Get('featured')
  async listFeatured(): Promise<TResponse<unknown>> {
    return { message: 'get featured projects successfully', data: await this.projectsCacheService.listFeatured() };
  }

  @HttpCode(HttpStatus.OK)
  @Get('public')
  async listPublic(@Query() query: QueryProjectDto): Promise<TResponse<unknown>> {
    return { message: 'get public projects successfully', data: await this.projectsCacheService.listPublic(query) };
  }

  @HttpCode(HttpStatus.OK)
  @Get('public/:slug')
  async getPublicBySlug(@Param('slug') slug: string): Promise<TResponse<unknown>> {
    return { message: 'get public project successfully', data: await this.projectsCacheService.getPublicBySlug(slug) };
  }

  @HttpCode(HttpStatus.OK)
  @Get('mentors/:id')
  async getPublicMentor(@Param('id', ParseIntPipe) id: string): Promise<TResponse<unknown>> {
    return { message: 'get public mentor successfully', data: await this.projectsCacheService.getPublicMentor(id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.READ)
  @HttpCode(HttpStatus.OK)
  @Get('mine')
  async listMine(@Req() req: RequestWithUser, @Query() query: QueryProjectDto): Promise<TResponse<unknown>> {
    return { message: 'get my projects successfully', data: await this.projectsCacheService.listMine(getUser(req), query) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.READ)
  @HttpCode(HttpStatus.OK)
  @Get('mine/:id')
  async getMine(@Req() req: RequestWithUser, @Param('id', ParseIntPipe) id: string): Promise<TResponse<unknown>> {
    return { message: 'get my project successfully', data: await this.projectsCacheService.getMine(getUser(req), id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.CREATE)
  @Post('')
  async createProject(@Req() req: RequestWithUser, @Body() payload: CreateProjectDto): Promise<TResponse<unknown>> {
    return { message: 'project created successfully', data: await this.projectsCacheService.createProject(getUser(req), payload) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Patch(':id')
  async updateProject(
    @Req() req: RequestWithUser,
    @Param('id', ParseIntPipe) id: string,
    @Body() payload: UpdateProjectDto,
  ): Promise<TResponse<unknown>> {
    return { message: 'project updated successfully', data: await this.projectsCacheService.updateProject(getUser(req), id, payload) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Post(':id/publish')
  async publishProject(@Req() req: RequestWithUser, @Param('id', ParseIntPipe) id: string): Promise<TResponse<unknown>> {
    return { message: 'project published successfully', data: await this.projectsCacheService.publishProject(getUser(req), id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Post(':id/archive')
  async archiveProject(@Req() req: RequestWithUser, @Param('id', ParseIntPipe) id: string): Promise<TResponse<unknown>> {
    return { message: 'project archived successfully', data: await this.projectsCacheService.archiveProject(getUser(req), id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Post(':projectId/sections')
  async createSection(
    @Req() req: RequestWithUser,
    @Param('projectId', ParseIntPipe) projectId: string,
    @Body() payload: SectionDto,
  ): Promise<TResponse<unknown>> {
    return { message: 'project section created successfully', data: await this.projectsCacheService.createSection(getUser(req), projectId, payload) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Patch(':projectId/sections/:sectionId')
  async updateSection(
    @Req() req: RequestWithUser,
    @Param('projectId', ParseIntPipe) projectId: string,
    @Param('sectionId', ParseIntPipe) sectionId: string,
    @Body() payload: SectionDto,
  ): Promise<TResponse<unknown>> {
    return {
      message: 'project section updated successfully',
      data: await this.projectsCacheService.updateSection(getUser(req), projectId, sectionId, payload),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Delete(':projectId/sections/:sectionId')
  async deleteSection(
    @Req() req: RequestWithUser,
    @Param('projectId', ParseIntPipe) projectId: string,
    @Param('sectionId', ParseIntPipe) sectionId: string,
  ): Promise<TResponse<boolean>> {
    return {
      message: 'project section deleted successfully',
      data: await this.projectsCacheService.deleteSection(getUser(req), projectId, sectionId),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Post(':projectId/sections/:sectionId/lessons')
  async createLesson(
    @Req() req: RequestWithUser,
    @Param('projectId', ParseIntPipe) projectId: string,
    @Param('sectionId', ParseIntPipe) sectionId: string,
    @Body() payload: LessonDto,
  ): Promise<TResponse<unknown>> {
    return {
      message: 'project lesson created successfully',
      data: await this.projectsCacheService.createLesson(getUser(req), projectId, sectionId, payload),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Patch(':projectId/sections/:sectionId/lessons/:lessonId')
  async updateLesson(
    @Req() req: RequestWithUser,
    @Param('projectId', ParseIntPipe) projectId: string,
    @Param('sectionId', ParseIntPipe) sectionId: string,
    @Param('lessonId', ParseIntPipe) lessonId: string,
    @Body() payload: LessonDto,
  ): Promise<TResponse<unknown>> {
    return {
      message: 'project lesson updated successfully',
      data: await this.projectsCacheService.updateLesson(getUser(req), projectId, sectionId, lessonId, payload),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Delete(':projectId/sections/:sectionId/lessons/:lessonId')
  async deleteLesson(
    @Req() req: RequestWithUser,
    @Param('projectId', ParseIntPipe) projectId: string,
    @Param('sectionId', ParseIntPipe) sectionId: string,
    @Param('lessonId', ParseIntPipe) lessonId: string,
  ): Promise<TResponse<boolean>> {
    return {
      message: 'project lesson deleted successfully',
      data: await this.projectsCacheService.deleteLesson(getUser(req), projectId, sectionId, lessonId),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Post('media-assets')
  async createMediaObject(@Req() req: RequestWithUser, @Body() payload: MediaObjectPayloadDto): Promise<TResponse<unknown>> {
    return { message: 'project media asset created successfully', data: await this.projectsCacheService.createMediaObject(getUser(req), payload) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.READ)
  @HttpCode(HttpStatus.OK)
  @Get('admin/list')
  async listAdmin(@Query() query: AdminQueryProjectDto): Promise<TResponse<unknown>> {
    return { message: 'get admin projects successfully', data: await this.projectsCacheService.listAdmin(query) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Patch('admin/:id/moderate')
  async moderateProject(
    @Param('id', ParseIntPipe) id: string,
    @Body('status') status: ContentStatus.PUBLISHED | ContentStatus.ARCHIVED | ContentStatus.REJECTED,
  ): Promise<TResponse<unknown>> {
    return { message: 'project moderated successfully', data: await this.projectsCacheService.moderateProject(id, status) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.USER.READ)
  @HttpCode(HttpStatus.OK)
  @Get('admin/mentors')
  async listMentors(@Query() query: QueryProjectDto): Promise<TResponse<unknown>> {
    return { message: 'get mentors successfully', data: await this.projectsCacheService.listMentors(query) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.USER.UPDATE)
  @Patch('admin/mentors/:id/status')
  async setMentorStatus(@Param('id', ParseIntPipe) id: string, @Body() payload: MentorStatusDto): Promise<TResponse<unknown>> {
    return { message: 'mentor status updated successfully', data: await this.projectsCacheService.setMentorStatus(id, payload) };
  }
}
