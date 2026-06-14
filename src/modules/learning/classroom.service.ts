import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { In } from 'typeorm';
import type { Repository } from 'typeorm';
import { REPOSITORY } from '~/common/constants/database';
import { LearningClass } from './entities/learning.entity';
import { ClassProject } from './entities/class-project.entity';
import { Project } from '~/modules/projects/entities/project.entity';
import { ProjectSection } from '~/modules/projects/entities/project-section';
import { ProjectLesson } from '~/modules/projects/entities/project-lesson';
import { LessonProgress } from '~/modules/projects/entities/lesson-progress.entity';
import { ProjectProgress } from '~/modules/projects/entities/project-progress.entity';
import { Enrollment } from '~/modules/enrollments/entities/enrollment.entity';
import { ProgressStatus } from '~/modules/projects/project.enums';
import type { UserPayload } from '~/common/types/global';

const sortBySortOrder = <T extends { sortOrder?: number | null }>(items?: T[] | null): T[] =>
  [...(items ?? [])].sort((left, right) => (left.sortOrder ?? 0) - (right.sortOrder ?? 0));

@Injectable()
export class ClassroomService {
  constructor(
    @Inject(REPOSITORY.LEARNING_CLASS)
    private readonly learningClassRepository: Repository<LearningClass>,
    @Inject(REPOSITORY.CLASS_PROJECT)
    private readonly classProjectRepository: Repository<ClassProject>,
    @Inject(REPOSITORY.PROJECT)
    private readonly projectRepository: Repository<Project>,
    @Inject(REPOSITORY.PROJECT_SECTION)
    private readonly projectSectionRepository: Repository<ProjectSection>,
    @Inject(REPOSITORY.PROJECT_LESSON)
    private readonly projectLessonRepository: Repository<ProjectLesson>,
    @Inject(REPOSITORY.LESSON_PROGRESS)
    private readonly lessonProgressRepository: Repository<LessonProgress>,
    @Inject(REPOSITORY.PROJECT_PROGRESS)
    private readonly projectProgressRepository: Repository<ProjectProgress>,
    @Inject(REPOSITORY.ENROLLMENT)
    private readonly enrollmentRepository: Repository<Enrollment>,
  ) {}

  async getClassroom(user: UserPayload, classId: string) {
    const enrollment = await this.enrollmentRepository.findOne({
      where: { userId: user.id, classId },
      relations: ['class'],
    });

    if (!enrollment) throw new NotFoundException('Enrollment not found');

    const classProjects = await this.classProjectRepository.find({
      where: { classId },
      relations: ['project', 'project.sections', 'project.sections.lessons', 'project.sections.lessons.progress'],
      order: { sortOrder: 'ASC' },
    });

    const projectsWithProgress = await Promise.all(
      sortBySortOrder(classProjects).map(async (classProject) => {
        const projectProgress = await this.projectProgressRepository.findOne({
          where: { userId: user.id, projectId: classProject.projectId },
        });

        return {
          ...classProject,
          project: {
            ...classProject.project,
            sections: sortBySortOrder(classProject.project.sections).map((section) => ({
              ...section,
              lessons: sortBySortOrder(section.lessons),
            })),
            progress: projectProgress,
          },
        };
      }),
    );

    return {
      enrollment,
      projects: projectsWithProgress,
    };
  }

  async getLesson(user: UserPayload, classId: string, lessonId: string) {
    const lesson = await this.projectLessonRepository.findOne({
      where: { id: lessonId },
      relations: ['section', 'section.project', 'section.project.classProjects', 'progress', 'videoAsset'],
    });

    if (!lesson) throw new NotFoundException('Lesson not found');

    const lessonProgress = await this.lessonProgressRepository.findOne({
      where: { userId: user.id, lessonId },
    });

    return {
      ...lesson,
      progress: lessonProgress,
    };
  }

  async getNextLesson(user: UserPayload, classId: string, currentLessonId: string) {
    const currentLesson = await this.projectLessonRepository.findOne({
      where: { id: currentLessonId },
      relations: ['section'],
    });

    if (!currentLesson) {
      throw new NotFoundException('Current lesson not found');
    }

    const section = await this.projectSectionRepository.findOne({
      where: { id: currentLesson.sectionId },
      relations: ['lessons'],
    });

    if (!section) throw new NotFoundException('Section not found');

    const lessons = sortBySortOrder(section.lessons);
    const currentLessonIndex = lessons.findIndex((l) => l.id === currentLessonId);

    if (currentLessonIndex < lessons.length - 1) {
      return lessons[currentLessonIndex + 1];
    }

    const nextSection = await this.projectSectionRepository
      .createQueryBuilder('section')
      .leftJoinAndSelect('section.lessons', 'lessons')
      .where('section.projectId = :projectId', { projectId: section.projectId })
      .andWhere('section.sortOrder > :sortOrder', { sortOrder: section.sortOrder })
      .orderBy('section.sortOrder', 'ASC')
      .getOne();

    const nextLessons = sortBySortOrder(nextSection?.lessons);
    if (nextLessons.length > 0) {
      return nextLessons[0];
    }

    return null;
  }

  async getPreviousLesson(user: UserPayload, classId: string, currentLessonId: string) {
    const currentLesson = await this.projectLessonRepository.findOne({
      where: { id: currentLessonId },
      relations: ['section'],
    });

    if (!currentLesson) throw new NotFoundException('Current lesson not found');

    const section = await this.projectSectionRepository.findOne({
      where: { id: currentLesson.sectionId },
      relations: ['lessons'],
    });

    if (!section) throw new NotFoundException('Section not found');

    const lessons = sortBySortOrder(section.lessons);
    const currentLessonIndex = lessons.findIndex((l) => l.id === currentLessonId);

    if (currentLessonIndex > 0) {
      return lessons[currentLessonIndex - 1];
    }

    const previousSection = await this.projectSectionRepository
      .createQueryBuilder('section')
      .leftJoinAndSelect('section.lessons', 'lessons')
      .where('section.projectId = :projectId', { projectId: section.projectId })
      .andWhere('section.sortOrder < :sortOrder', { sortOrder: section.sortOrder })
      .orderBy('section.sortOrder', 'DESC')
      .getOne();

    const previousLessons = sortBySortOrder(previousSection?.lessons);
    if (previousLessons.length > 0) {
      return previousLessons[previousLessons.length - 1];
    }

    return null;
  }

  async resume(user: UserPayload, classId: string) {
    const enrollment = await this.enrollmentRepository.findOne({
      where: { userId: user.id, classId },
      relations: ['class'],
    });

    if (!enrollment) throw new NotFoundException('Enrollment not found');

    const classProjects = sortBySortOrder(
      await this.classProjectRepository.find({
        where: { classId },
        relations: ['project', 'project.sections', 'project.sections.lessons'],
        order: { sortOrder: 'ASC' },
      }),
    );

    // Collect all lesson IDs
    const allLessonIds = classProjects.flatMap((classProject) =>
      sortBySortOrder(classProject.project.sections).flatMap((section) => sortBySortOrder(section.lessons).map((lesson) => lesson.id)),
    );

    // Fetch all lesson progress records in a single query
    const lessonProgressRecords = await this.lessonProgressRepository.find({
      where: { userId: user.id, lessonId: In(allLessonIds) },
    });

    // Create a map for O(1) lookup
    const lessonProgressMap = new Map(lessonProgressRecords.map((record) => [record.lessonId, record]));

    for (const classProject of classProjects) {
      for (const section of sortBySortOrder(classProject.project.sections)) {
        for (const lesson of sortBySortOrder(section.lessons)) {
          const lessonProgress = lessonProgressMap.get(lesson.id);

          if (lessonProgress && lessonProgress.status === ProgressStatus.IN_PROGRESS) {
            return lesson;
          }

          if (!lessonProgress || lessonProgress.status === ProgressStatus.NOT_STARTED) {
            await this.updateLessonProgress(user, lesson.id, ProgressStatus.IN_PROGRESS);
            return lesson;
          }
        }
      }
    }

    const firstProject = classProjects[0]?.project;
    const firstSection = sortBySortOrder(firstProject?.sections)[0];
    const firstLesson = sortBySortOrder(firstSection?.lessons)[0];
    if (firstLesson) {
      await this.updateLessonProgress(user, firstLesson.id, ProgressStatus.IN_PROGRESS);
      return firstLesson;
    }

    return null;
  }

  async updateLessonProgress(user: UserPayload, lessonId: string, status: ProgressStatus) {
    const lesson = await this.projectLessonRepository.findOne({
      where: { id: lessonId },
      relations: ['section'],
    });

    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }

    let lessonProgress = await this.lessonProgressRepository.findOne({
      where: { userId: user.id, lessonId },
    });

    if (!lessonProgress) {
      lessonProgress = this.lessonProgressRepository.create({
        userId: user.id,
        lessonId,
        status,
      });
    } else {
      lessonProgress.status = status;
      if (status === ProgressStatus.COMPLETED) {
        lessonProgress.completedAt = new Date();
      }
    }

    await this.lessonProgressRepository.save(lessonProgress);

    await this.updateProjectProgress(user, lesson.section.projectId);

    return lessonProgress;
  }

  async completeLesson(user: UserPayload, lessonId: string) {
    return await this.updateLessonProgress(user, lessonId, ProgressStatus.COMPLETED);
  }

  private async updateProjectProgress(user: UserPayload, projectId: string) {
    const project = await this.projectRepository.findOne({
      where: { id: projectId },
      relations: ['sections', 'sections.lessons'],
    });

    if (!project) {
      return;
    }

    const allLessons = sortBySortOrder(project.sections).flatMap((section) => sortBySortOrder(section.lessons));
    const allLessonIds = allLessons.map((lesson) => lesson.id);
    const completedLessons = allLessonIds.length
      ? await this.lessonProgressRepository.count({
          where: { userId: user.id, lessonId: In(allLessonIds), status: ProgressStatus.COMPLETED },
        })
      : 0;

    const progressPercent = allLessons.length > 0 ? (completedLessons / allLessons.length) * 100 : 0;

    let projectProgress = await this.projectProgressRepository.findOne({
      where: { userId: user.id, projectId },
    });

    if (!projectProgress) {
      projectProgress = this.projectProgressRepository.create({
        userId: user.id,
        projectId,
        status: progressPercent > 0 ? ProgressStatus.IN_PROGRESS : ProgressStatus.NOT_STARTED,
        progressPercent: progressPercent.toString(),
      });

      if (progressPercent > 0) {
        projectProgress.startedAt = new Date();
      }
    } else {
      projectProgress.progressPercent = progressPercent.toString();

      if (progressPercent === 0) {
        projectProgress.status = ProgressStatus.NOT_STARTED;
      } else if (progressPercent >= 100) {
        projectProgress.status = ProgressStatus.COMPLETED;
        projectProgress.completedAt = new Date();
      } else {
        projectProgress.status = ProgressStatus.IN_PROGRESS;
      }
    }

    await this.projectProgressRepository.save(projectProgress);
  }
}
