import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { PERMISSIONS } from '~/common/constants/permissions';
import { Permissions } from '~/common/decorators/permissions.decorator';
import { JwtGuard } from '~/common/guards/jwt.guard';
import { PermissionsGuard } from '~/common/guards/permission.guard';
import { TResponse } from '~/common/types/response';
import { EnrollmentsService } from './enrollments.service';
import '~/common/types/global';

@Controller('enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.ENROLLMENT.READ)
  @HttpCode(HttpStatus.OK)
  @Get('mine')
  async listMine(@Req() req: Request): Promise<TResponse<unknown>> {
    return { message: 'get my enrollments successfully', data: await this.enrollmentsService.listMine(req.user) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.ENROLLMENT.READ)
  @HttpCode(HttpStatus.OK)
  @Get('mine/:classId')
  async getMine(@Req() req: Request, @Param('classId', ParseUUIDPipe) classId: string): Promise<TResponse<unknown>> {
    return { message: 'get enrollment successfully', data: await this.enrollmentsService.getMine(req.user, classId) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.ENROLLMENT.CREATE)
  @Post(':classId')
  async enroll(@Req() req: Request, @Param('classId', ParseUUIDPipe) classId: string): Promise<TResponse<unknown>> {
    return { message: 'enrolled successfully', data: await this.enrollmentsService.enroll(req.user, classId) };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.ENROLLMENT.UPDATE)
  @Patch(':classId/progress')
  async updateProgress(
    @Req() req: Request,
    @Param('classId', ParseUUIDPipe) classId: string,
    @Body('progressPercent') progressPercent: number,
  ): Promise<TResponse<unknown>> {
    return {
      message: 'progress updated successfully',
      data: await this.enrollmentsService.updateProgress(req.user, classId, progressPercent),
    };
  }

  @UseGuards(JwtGuard, PermissionsGuard)
  @Permissions(PERMISSIONS.ENROLLMENT.UPDATE)
  @Patch(':classId/complete')
  async complete(@Req() req: Request, @Param('classId', ParseUUIDPipe) classId: string): Promise<TResponse<unknown>> {
    return { message: 'class completed successfully', data: await this.enrollmentsService.complete(req.user, classId) };
  }
}
