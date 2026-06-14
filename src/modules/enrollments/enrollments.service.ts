import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Enrollment } from './entities/enrollment.entity';
import { EnrollmentStatus } from './enrollment.enums';
import { LearningClass } from '~/modules/learning/entities/learning.entity';
import { ProjectProgress } from '~/modules/projects/entities/project-progress.entity';
import type { UserPayload } from '~/common/types/global';
import { REPOSITORY } from '~/common/constants/database';

@Injectable()
export class EnrollmentsService {
  constructor(
    @Inject(REPOSITORY.ENROLLMENT)
    private readonly enrollmentRepository: Repository<Enrollment>,
    @Inject(REPOSITORY.LEARNING_CLASS)
    private readonly learningClassRepository: Repository<LearningClass>,
    @Inject(REPOSITORY.PROJECT_PROGRESS)
    private readonly projectProgressRepository: Repository<ProjectProgress>,
  ) {}

  async listMine(user: UserPayload) {
    const enrollments = await this.enrollmentRepository.find({
      where: { userId: user.id },
      relations: ['class', 'class.mentor', 'class.coverAsset', 'projectProgress', 'projectProgress.project'],
    });

    return enrollments.map((enrollment) => ({
      ...enrollment,
      class: {
        ...enrollment.class,
        coverUrl: enrollment.class.coverAsset?.publicUrl || null,
      },
    }));
  }

  async getMine(user: UserPayload, classId: string) {
    const enrollment = await this.enrollmentRepository.findOne({
      where: { userId: user.id, classId },
      relations: [
        'class',
        'class.mentor',
        'class.coverAsset',
        'class.projects',
        'class.projects.project',
        'class.projects.project.sections',
        'class.projects.project.sections.lessons',
        'class.projects.project.sections.lessons.progress',
        'projectProgress',
        'projectProgress.project',
      ],
    });

    if (!enrollment) {
      throw new NotFoundException('Enrollment not found');
    }

    return {
      ...enrollment,
      class: {
        ...enrollment.class,
        coverUrl: enrollment.class.coverAsset?.publicUrl || null,
      },
    };
  }

  async enroll(user: UserPayload, classId: string) {
    const existingEnrollment = await this.enrollmentRepository.findOne({
      where: { userId: user.id, classId },
    });

    if (existingEnrollment) {
      return existingEnrollment;
    }

    const learningClass = await this.learningClassRepository.findOne({
      where: { id: classId },
    });

    if (!learningClass) {
      throw new NotFoundException('Learning class not found');
    }

    const enrollment = this.enrollmentRepository.create({
      userId: user.id,
      classId,
      status: EnrollmentStatus.ACTIVE,
      progressPercent: '0',
    });

    return await this.enrollmentRepository.save(enrollment);
  }

  async updateProgress(user: UserPayload, classId: string, progressPercent: number) {
    const enrollment = await this.enrollmentRepository.findOne({
      where: { userId: user.id, classId },
    });

    if (!enrollment) {
      throw new NotFoundException('Enrollment not found');
    }

    enrollment.progressPercent = progressPercent.toString();

    if (progressPercent >= 100) {
      enrollment.status = EnrollmentStatus.COMPLETED;
      enrollment.completedAt = new Date();
    }

    return await this.enrollmentRepository.save(enrollment);
  }

  async complete(user: UserPayload, classId: string) {
    const enrollment = await this.enrollmentRepository.findOne({
      where: { userId: user.id, classId },
    });

    if (!enrollment) {
      throw new NotFoundException('Enrollment not found');
    }

    enrollment.status = EnrollmentStatus.COMPLETED;
    enrollment.progressPercent = '100';
    enrollment.completedAt = new Date();

    return await this.enrollmentRepository.save(enrollment);
  }
}
