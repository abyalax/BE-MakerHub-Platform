import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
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
import { Request } from 'express';
import '~/common/types/global';
// import { ProjectsCacheService } from './projects-cache.service'; // disable for temporary developemnt
import { ProjectsService } from './projects.service';
import { QueryCategoryProjectDto } from './dto/query-category-project.dto';

@Controller('projects')
export class ProjectsController {
  constructor(
    // private readonly projectsCacheService: ProjectsCacheService
    private readonly projectService: ProjectsService,
  ) {}

  @HttpCode(HttpStatus.OK)
  @Get('categories')
  async listCategories(@Query() query: QueryCategoryProjectDto): Promise<TResponse<unknown>> {
    return { message: 'get project categories successfully', data: await this.projectService.listCategories(query) };
  }

  @HttpCode(HttpStatus.OK)
  @Get('featured')
  async listFeatured(): Promise<TResponse<unknown>> {
    return { message: 'get featured projects successfully', data: await this.projectService.listFeatured() };
  }

  @HttpCode(HttpStatus.OK)
  @Get('public')
  async listPublic(@Query() query: QueryProjectDto): Promise<TResponse<unknown>> {
    return { message: 'get public projects successfully', data: await this.projectService.listPublic(query) };
  }

  @HttpCode(HttpStatus.OK)
  @Get('public/:slug')
  async getPublicBySlug(@Param('slug') slug: string): Promise<TResponse<unknown>> {
    return { message: 'get public project successfully', data: await this.projectService.getPublicBySlug(slug) };
  }

  @HttpCode(HttpStatus.OK)
  @Get('mentors/:id')
  async getPublicMentor(@Param('id', ParseIntPipe) id: string): Promise<TResponse<unknown>> {
    return { message: 'get public mentor successfully', data: await this.projectService.getPublicMentor(id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.READ)
  @HttpCode(HttpStatus.OK)
  @Get('mine')
  async listMine(@Req() req: Request, @Query() query: QueryProjectDto): Promise<TResponse<unknown>> {
    return { message: 'get my projects successfully', data: await this.projectService.listMine(req.user, query) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.READ)
  @HttpCode(HttpStatus.OK)
  @Get('mine/:id')
  async getMine(@Req() req: Request, @Param('id', ParseUUIDPipe) id: string): Promise<TResponse<unknown>> {
    return { message: 'get my project successfully', data: await this.projectService.getMine(req.user, id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.CREATE)
  @Post('')
  async createProject(@Req() req: Request, @Body() payload: CreateProjectDto): Promise<TResponse<unknown>> {
    return { message: 'project created successfully', data: await this.projectService.createProject(req.user, payload) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Patch(':id')
  async updateProject(@Req() req: Request, @Param('id', ParseUUIDPipe) id: string, @Body() payload: UpdateProjectDto): Promise<TResponse<unknown>> {
    return { message: 'project updated successfully', data: await this.projectService.updateProject(req.user, id, payload) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Put(':id')
  async replaceProject(@Req() req: Request, @Param('id', ParseUUIDPipe) id: string, @Body() payload: UpdateProjectDto): Promise<TResponse<unknown>> {
    return { message: 'project updated successfully', data: await this.projectService.updateProject(req.user, id, payload) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Post(':id/publish')
  async publishProject(@Req() req: Request, @Param('id', ParseUUIDPipe) id: string): Promise<TResponse<unknown>> {
    return { message: 'project published successfully', data: await this.projectService.publishProject(req.user, id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Post(':id/unpublish')
  async unpublishProject(@Req() req: Request, @Param('id', ParseUUIDPipe) id: string): Promise<TResponse<unknown>> {
    return { message: 'project unpublished successfully', data: await this.projectService.unpublishProject(req.user, id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Post(':id/archive')
  async archiveProject(@Req() req: Request, @Param('id', ParseUUIDPipe) id: string): Promise<TResponse<unknown>> {
    return { message: 'project archived successfully', data: await this.projectService.archiveProject(req.user, id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.DELETE)
  @Delete(':id')
  async deleteProject(@Req() req: Request, @Param('id', ParseUUIDPipe) id: string): Promise<TResponse<boolean>> {
    return { message: 'project deleted successfully', data: await this.projectService.deleteProject(req.user, id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Post(':projectId/sections')
  async createSection(
    @Req() req: Request,
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Body() payload: SectionDto,
  ): Promise<TResponse<unknown>> {
    return { message: 'project section created successfully', data: await this.projectService.createSection(req.user, projectId, payload) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Patch(':projectId/sections/:sectionId')
  async updateSection(
    @Req() req: Request,
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Param('sectionId', ParseUUIDPipe) sectionId: string,
    @Body() payload: SectionDto,
  ): Promise<TResponse<unknown>> {
    return {
      message: 'project section updated successfully',
      data: await this.projectService.updateSection(req.user, projectId, sectionId, payload),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Delete(':projectId/sections/:sectionId')
  async deleteSection(
    @Req() req: Request,
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Param('sectionId', ParseUUIDPipe) sectionId: string,
  ): Promise<TResponse<boolean>> {
    return {
      message: 'project section deleted successfully',
      data: await this.projectService.deleteSection(req.user, projectId, sectionId),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Post(':projectId/sections/:sectionId/lessons')
  async createLesson(
    @Req() req: Request,
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Param('sectionId', ParseUUIDPipe) sectionId: string,
    @Body() payload: LessonDto,
  ): Promise<TResponse<unknown>> {
    return {
      message: 'project lesson created successfully',
      data: await this.projectService.createLesson(req.user, projectId, sectionId, payload),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Patch(':projectId/sections/:sectionId/lessons/:lessonId')
  async updateLesson(
    @Req() req: Request,
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Param('sectionId', ParseUUIDPipe) sectionId: string,
    @Param('lessonId', ParseUUIDPipe) lessonId: string,
    @Body() payload: LessonDto,
  ): Promise<TResponse<unknown>> {
    return {
      message: 'project lesson updated successfully',
      data: await this.projectService.updateLesson(req.user, projectId, sectionId, lessonId, payload),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Delete(':projectId/sections/:sectionId/lessons/:lessonId')
  async deleteLesson(
    @Req() req: Request,
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @Param('sectionId', ParseUUIDPipe) sectionId: string,
    @Param('lessonId', ParseUUIDPipe) lessonId: string,
  ): Promise<TResponse<boolean>> {
    return {
      message: 'project lesson deleted successfully',
      data: await this.projectService.deleteLesson(req.user, projectId, sectionId, lessonId),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Post('media-assets')
  async createMediaObject(@Req() req: Request, @Body() payload: MediaObjectPayloadDto): Promise<TResponse<unknown>> {
    return { message: 'project media asset created successfully', data: await this.projectService.createMediaObject(req.user, payload) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.READ)
  @HttpCode(HttpStatus.OK)
  @Get('admin/list')
  async listAdmin(@Query() query: AdminQueryProjectDto): Promise<TResponse<unknown>> {
    return { message: 'get admin projects successfully', data: await this.projectService.listAdmin(query) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.PROJECT.UPDATE)
  @Patch('admin/:id/moderate')
  async moderateProject(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('status') status: ContentStatus.PUBLISHED | ContentStatus.ARCHIVED | ContentStatus.REJECTED,
  ): Promise<TResponse<unknown>> {
    return { message: 'project moderated successfully', data: await this.projectService.moderateProject(id, status) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.USER.READ)
  @HttpCode(HttpStatus.OK)
  @Get('admin/mentors')
  async listMentors(@Query() query: QueryProjectDto): Promise<TResponse<unknown>> {
    return { message: 'get mentors successfully', data: await this.projectService.listMentors(query) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.USER.UPDATE)
  @Patch('admin/mentors/:id/status')
  async setMentorStatus(@Param('id', ParseIntPipe) id: string, @Body() payload: MentorStatusDto): Promise<TResponse<unknown>> {
    return { message: 'mentor status updated successfully', data: await this.projectService.setMentorStatus(id, payload) };
  }
}
