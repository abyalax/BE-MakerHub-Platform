import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { PERMISSIONS } from '~/common/constants/permissions';
import { Permissions } from '~/common/decorators/permissions.decorator';
import { JwtGuard } from '~/common/guards/jwt.guard';
import { PermissionsGuard } from '~/common/guards/permission.guard';
import { TResponse } from '~/common/types/response';
import { CreateLearningDto } from './dto/create-learning.dto';
import { QueryLearningDto } from './dto/query-learning.dto';
import { UpdateLearningDto } from './dto/update-learning.dto';
import { LearningService } from './learning.service';
import '~/common/types/global';

@Controller()
export class LearningController {
  constructor(private readonly learningService: LearningService) {}

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.LEARNING.READ)
  @HttpCode(HttpStatus.OK)
  @Get('mentor/learning')
  async listMine(@Req() req: Request, @Query() query: QueryLearningDto): Promise<TResponse<unknown>> {
    return { message: 'get my learning successfully', data: await this.learningService.listMine(req.user, query) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.LEARNING.READ)
  @HttpCode(HttpStatus.OK)
  @Get('mentor/learning/:id')
  async getMine(@Req() req: Request, @Param('id', ParseUUIDPipe) id: string): Promise<TResponse<unknown>> {
    return { message: 'get learning successfully', data: await this.learningService.getMine(req.user, id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.LEARNING.CREATE)
  @Post('mentor/learning')
  async create(@Req() req: Request, @Body() payload: CreateLearningDto): Promise<TResponse<unknown>> {
    return { message: 'learning created successfully', data: await this.learningService.createLearning(req.user, payload) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.LEARNING.UPDATE)
  @Patch('mentor/learning/:id')
  async update(@Req() req: Request, @Param('id', ParseUUIDPipe) id: string, @Body() payload: UpdateLearningDto): Promise<TResponse<unknown>> {
    return { message: 'learning updated successfully', data: await this.learningService.updateLearning(req.user, id, payload) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.LEARNING.UPDATE)
  @Patch('mentor/learning/:id/publish')
  async publish(@Req() req: Request, @Param('id', ParseUUIDPipe) id: string): Promise<TResponse<unknown>> {
    return { message: 'learning published successfully', data: await this.learningService.publishLearning(req.user, id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.LEARNING.UPDATE)
  @Patch('mentor/learning/:id/unpublish')
  async unpublish(@Req() req: Request, @Param('id', ParseUUIDPipe) id: string): Promise<TResponse<unknown>> {
    return { message: 'learning unpublished successfully', data: await this.learningService.unpublishLearning(req.user, id) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.LEARNING.DELETE)
  @Delete('mentor/learning/:id')
  async delete(@Req() req: Request, @Param('id', ParseUUIDPipe) id: string): Promise<TResponse<boolean>> {
    return { message: 'learning deleted successfully', data: await this.learningService.deleteLearning(req.user, id) };
  }

  @HttpCode(HttpStatus.OK)
  @Get('public/learning')
  async listPublic(@Query() query: QueryLearningDto): Promise<TResponse<unknown>> {
    return { message: 'get public learning successfully', data: await this.learningService.listPublic(query) };
  }

  @HttpCode(HttpStatus.OK)
  @Get('public/learning/:category/:slug')
  async getPublicDetail(@Param('category') category: string, @Param('slug') slug: string): Promise<TResponse<unknown>> {
    return { message: 'get public learning successfully', data: await this.learningService.getPublicBySlug(category, slug) };
  }

  @HttpCode(HttpStatus.OK)
  @Get('public/learning/:category')
  async listPublicByCategory(@Param('category') category: string, @Query() query: QueryLearningDto): Promise<TResponse<unknown>> {
    return { message: 'get public learning successfully', data: await this.learningService.listPublic({ ...query, category }) };
  }
}
