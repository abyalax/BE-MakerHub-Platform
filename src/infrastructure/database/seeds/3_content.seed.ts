import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';
import { Category } from '~/modules/projects/entities/category.entity';
import { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import { LearningClass } from '~/modules/learning/entities/learning.entity';
import { Project } from '~/modules/projects/entities/project.entity';
import { ProjectSection } from '~/modules/projects/entities/project-section';
import { ProjectLesson } from '~/modules/projects/entities/project-lesson';
import { ClassProject } from '~/modules/learning/entities/class-project.entity';
import { CompletionCriteria } from '~/modules/learning/entities/completion-criteria.entity';
import * as mock from '../mock';

export class CoreContentSeeder implements Seeder {
  track = true;

  public async run(dataSource: DataSource): Promise<void> {
    // 1. Populate standard catalog classification anchors
    await dataSource.getRepository(Category).insert(mock.mockCategories);
    console.log('✅ Seeded: Core academic categories successfully allocated');

    // 2. Instantiate profile details for active pre-configured identity mentors
    await dataSource.getRepository(MentorProfile).insert(mock.mockMentorProfiles);
    console.log('✅ Seeded: Core mentor business profiles linked successfully');

    // 3. Inject primary classroom catalog courses
    await dataSource.getRepository(LearningClass).insert(mock.mockLearningClasses);
    console.log('✅ Seeded: Primary learning courses published onto showcase');

    // 4. Populate structural technical evaluation projects
    await dataSource.getRepository(Project).insert(mock.mockProjects);
    console.log('✅ Seeded: Practical laboratory challenges initialized successfully');

    // 5. Attach project curriculum sections required by classroom lesson navigation
    await dataSource.getRepository(ProjectSection).insert(mock.mockProjectSections);
    console.log('Seeded: Project curriculum sections initialized successfully');

    // 6. Attach project lessons required by classroom resume and progress tracking
    await dataSource.getRepository(ProjectLesson).insert(mock.mockProjectLessons);
    console.log('Seeded: Project classroom lessons initialized successfully');

    // 7. Connect classes directly to mandatory projects via associative junction
    await dataSource.getRepository(ClassProject).insert(mock.mockClassProjects);
    console.log('✅ Seeded: Course-to-Project curriculum structure established');

    // 8. Establish grading evaluation metric rules
    await dataSource.getRepository(CompletionCriteria).insert(mock.mockCompletionCriteria);
    console.log('✅ Seeded: Project grading acceptance criteria configurations applied');
  }
}
