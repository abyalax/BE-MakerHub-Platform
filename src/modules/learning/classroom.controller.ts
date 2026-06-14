import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { PERMISSIONS } from '~/common/constants/permissions';
import { Permissions } from '~/common/decorators/permissions.decorator';
import { JwtGuard } from '~/common/guards/jwt.guard';
import { PermissionsGuard } from '~/common/guards/permission.guard';
import { TResponse } from '~/common/types/response';
import { ClassroomService } from './classroom.service';
import { ProgressStatus } from '../projects/project.enums';
import '~/common/types/global';

@Controller('classroom')
export class ClassroomController {
  constructor(private readonly classroomService: ClassroomService) {}

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.ENROLLMENT.READ)
  @HttpCode(HttpStatus.OK)
  @Get(':classId')
  async getClassroom(@Req() req: Request, @Param('classId', ParseUUIDPipe) classId: string): Promise<TResponse<unknown>> {
    return { message: 'get classroom successfully', data: await this.classroomService.getClassroom(req.user, classId) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.ENROLLMENT.READ)
  @HttpCode(HttpStatus.OK)
  @Get(':classId/lesson/:lessonId')
  async getLesson(
    @Req() req: Request,
    @Param('classId', ParseUUIDPipe) classId: string,
    @Param('lessonId', ParseUUIDPipe) lessonId: string,
  ): Promise<TResponse<unknown>> {
    return { message: 'get lesson successfully', data: await this.classroomService.getLesson(req.user, classId, lessonId) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.ENROLLMENT.READ)
  @HttpCode(HttpStatus.OK)
  @Get(':classId/next-lesson/:currentLessonId')
  async getNextLesson(
    @Req() req: Request,
    @Param('classId', ParseUUIDPipe) classId: string,
    @Param('currentLessonId', ParseUUIDPipe) currentLessonId: string,
  ): Promise<TResponse<unknown>> {
    return {
      message: 'get next lesson successfully',
      data: await this.classroomService.getNextLesson(req.user, classId, currentLessonId),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.ENROLLMENT.READ)
  @HttpCode(HttpStatus.OK)
  @Get(':classId/previous-lesson/:currentLessonId')
  async getPreviousLesson(
    @Req() req: Request,
    @Param('classId', ParseUUIDPipe) classId: string,
    @Param('currentLessonId', ParseUUIDPipe) currentLessonId: string,
  ): Promise<TResponse<unknown>> {
    return {
      message: 'get previous lesson successfully',
      data: await this.classroomService.getPreviousLesson(req.user, classId, currentLessonId),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.ENROLLMENT.READ)
  @HttpCode(HttpStatus.OK)
  @Get(':classId/resume')
  async resume(@Req() req: Request, @Param('classId', ParseUUIDPipe) classId: string): Promise<TResponse<unknown>> {
    return { message: 'resume learning successfully', data: await this.classroomService.resume(req.user, classId) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.ENROLLMENT.UPDATE)
  @Patch('lesson/:lessonId/progress')
  async updateLessonProgress(
    @Req() req: Request,
    @Param('lessonId', ParseUUIDPipe) lessonId: string,
    @Body('status') status: ProgressStatus,
  ): Promise<TResponse<unknown>> {
    return {
      message: 'lesson progress updated successfully',
      data: await this.classroomService.updateLessonProgress(req.user, lessonId, status),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.ENROLLMENT.UPDATE)
  @Post('lesson/:lessonId/complete')
  async completeLesson(@Req() req: Request, @Param('lessonId', ParseUUIDPipe) lessonId: string): Promise<TResponse<unknown>> {
    return {
      message: 'lesson completed successfully',
      data: await this.classroomService.completeLesson(req.user, lessonId),
    };
  }
}
