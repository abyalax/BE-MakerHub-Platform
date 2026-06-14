import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import { ClassProject } from '~/modules/learning/entities/class-project.entity';
import { E2E_LEARNING_CLASS_ID } from '../const/shared-data';
import { e2eLearningProjectIds } from './project.mock';

// Highly coupled structural association linking classes to practical projects
export const mockClassProjects: QueryDeepPartialEntity<ClassProject>[] = [
  {
    classId: '550e8400-e29b-41d4-a716-446655440101',
    projectId: '550e8400-e29b-41d4-a716-446655440301',
    sortOrder: 1,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440106',
    projectId: '550e8400-e29b-41d4-a716-446655440306',
    sortOrder: 1,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440108',
    projectId: '550e8400-e29b-41d4-a716-446655440308',
    sortOrder: 1,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440110',
    projectId: '550e8400-e29b-41d4-a716-446655440311',
    sortOrder: 1,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440102',
    projectId: '550e8400-e29b-41d4-a716-446655440312',
    sortOrder: 1,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440105',
    projectId: '550e8400-e29b-41d4-a716-446655440313',
    sortOrder: 1,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440107',
    projectId: '550e8400-e29b-41d4-a716-446655440314',
    sortOrder: 1,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440110',
    projectId: '550e8400-e29b-41d4-a716-446655440315',
    sortOrder: 2,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440101',
    projectId: '550e8400-e29b-41d4-a716-446655440316',
    sortOrder: 2,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440105',
    projectId: '550e8400-e29b-41d4-a716-446655440317',
    sortOrder: 2,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440107',
    projectId: '550e8400-e29b-41d4-a716-446655440318',
    sortOrder: 2,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440110',
    projectId: '550e8400-e29b-41d4-a716-446655440319',
    sortOrder: 3,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440102',
    projectId: '550e8400-e29b-41d4-a716-446655440320',
    sortOrder: 2,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440106',
    projectId: '550e8400-e29b-41d4-a716-446655440321',
    sortOrder: 2,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440108',
    projectId: '550e8400-e29b-41d4-a716-446655440322',
    sortOrder: 2,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440110',
    projectId: '550e8400-e29b-41d4-a716-446655440323',
    sortOrder: 4,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440103',
    projectId: '550e8400-e29b-41d4-a716-446655440324',
    sortOrder: 2,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440105',
    projectId: '550e8400-e29b-41d4-a716-446655440325',
    sortOrder: 3,
  },
  // Mapping 3 distinct projects to 'Advanced Enterprise Architecture Patterns' with strict sequential sorting
  {
    classId: '550e8400-e29b-41d4-a716-446655440450', // Learning Path A
    projectId: '550e8400-e29b-41d4-a716-446655440326', // Item 26
    sortOrder: 1,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440450', // Learning Path A
    projectId: '550e8400-e29b-41d4-a716-446655440327', // Item 27
    sortOrder: 2,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440450', // Learning Path A
    projectId: '550e8400-e29b-41d4-a716-446655440328', // Item 28
    sortOrder: 3,
  },

  // Demonstrating the Many-to-Many reuse requirement:
  // Project 30 is mapped as the final course inside Learning Path A, and also as the opening element inside Learning Path B
  {
    classId: '550e8400-e29b-41d4-a716-446655440450', // Learning Path A
    projectId: '550e8400-e29b-41d4-a716-446655440330', // Item 30 (Position 4)
    sortOrder: 4,
  },
  {
    classId: '550e8400-e29b-41d4-a716-446655440451', // Learning Path B
    projectId: '550e8400-e29b-41d4-a716-446655440330', // Item 30 (Position 1)
    sortOrder: 1,
  },
  ...e2eLearningProjectIds.map((projectId, index) => ({
    classId: E2E_LEARNING_CLASS_ID,
    projectId,
    sortOrder: index + 1,
  })),
];
