import type { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import { mockMentorUsers } from './user.mock';
import type { Category } from '~/modules/projects/entities/category.entity';
import type { MentorProfile } from '~/modules/mentors/entities/mentor-profile.entity';
import type { CompletionCriteria } from '~/modules/learning/entities/completion-criteria.entity';

export const mockCategories: QueryDeepPartialEntity<Category>[] = [
  { id: 1, name: 'Programming', slug: 'programming', description: 'Technical software engineering and development blueprints' },
  { id: 2, name: 'Machine Learning', slug: 'machine-learning', description: 'Statistical modeling, data pipelines, and deep neural architectures' },
  { id: 3, name: 'Internet of Things', slug: 'iot', description: 'Embedded systems engineering, telemetry pipelines, and sensor networks' },
  {
    id: 4,
    name: 'Home Automation',
    slug: 'home-automation',
    description: 'Smart infrastructure synchronization, local appliances control, and mesh networks',
  },
];

export const mockMentorProfiles: QueryDeepPartialEntity<MentorProfile>[] = [
  {
    id: '950e8400-e29b-41d4-a716-446655440001',
    userId: mockMentorUsers[0].id,
    headline: 'Expert Fullstack Developer',
    bio: 'Software craftsman engineering scalable systems for over 10+ years',
    expertise: 'TypeScript, NestJS, PostgreSQL, Docker',
    isActive: true,
  },
  {
    id: '950e8400-e29b-41d4-a716-446655440002',
    userId: mockMentorUsers[1].id,
    headline: 'Distributed Systems Architect',
    bio: 'Specializing in event-driven patterns, microservices clustering, and infrastructure scaling',
    expertise: 'Go, Apache Kafka, Kubernetes, gRPC',
    isActive: true,
  },
  {
    id: '950e8400-e29b-41d4-a716-446655440003',
    userId: mockMentorUsers[2].id,
    headline: 'DevOps & Cloud Native Engineer',
    bio: 'Passionate about building automated CI/CD configurations and declarative infrastructure pipelines',
    expertise: 'Docker, Kubernetes, AWS, Terraform, Linux',
    isActive: true,
  },
  {
    id: '950e8400-e29b-41d4-a716-446655440004',
    userId: mockMentorUsers[3].id,
    headline: 'Backend Security Specialist',
    bio: 'Focusing on enterprise authorization mechanics, token management protocols, and high-performance caching layers',
    expertise: 'Node.js, Redis, OAuth2, OpenID Connect',
    isActive: true,
  },
  {
    id: '950e8400-e29b-41d4-a716-446655440005',
    userId: mockMentorUsers[4].id,
    headline: 'Frontend Systems Engineer',
    bio: 'Building optimized server-rendered multi-tenant frameworks and deep architectural frontend core platforms',
    expertise: 'React, Next.js, TypeScript, TailwindCSS',
    isActive: true,
  },
];

// Highly coupled evaluation metric rule parameters
export const mockCompletionCriteria: QueryDeepPartialEntity<CompletionCriteria>[] = [
  {
    id: '750e8400-e29b-41d4-a716-446655440001',
    projectId: '550e8400-e29b-41d4-a716-446655440301',
    title: 'Achieve 100% test suite coverage',
    description: 'All written integration and unit regression assertions must pass flawlessly',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440002',
    projectId: '550e8400-e29b-41d4-a716-446655440306',
    title: 'Validate classification mAP metrics',
    description: 'Verify that model evaluation tests cross the threshold requirement flawlessly',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440003',
    projectId: '550e8400-e29b-41d4-a716-446655440308',
    title: 'Verify CRC data correctness',
    description: 'Telemetry telemetry frames parsing logic must validate checksum correctness over continuous testing',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440004',
    projectId: '550e8400-e29b-41d4-a716-446655440311',
    title: 'Enforce air-gapped cryptographic validation',
    description: 'All local token validations must be complete without relying on external corporate APIs',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440005',
    projectId: '550e8400-e29b-41d4-a716-446655440312',
    title: 'Verify Engine Partition Throughput',
    description: 'Assert subscription data splits stay within strict 15ms resolution limits',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440006',
    projectId: '550e8400-e29b-41d4-a716-446655440313',
    title: 'Confirm Convergence Log Accuracy',
    description: 'Check hyperparameter result matrix structure mappings manually',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440007',
    projectId: '550e8400-e29b-41d4-a716-446655440314',
    title: 'Check Packet Stream Bounds',
    description: 'Ensure Modbus hex sequences map parameters precisely without loss',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440008',
    projectId: '550e8400-e29b-41d4-a716-446655440315',
    title: 'Test Hardware Relay State Isolation',
    description: 'Force hardware state dumps validating non-volatile variable persistence',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440009',
    projectId: '550e8400-e29b-41d4-a716-446655440316',
    title: 'Assert Semaphore Mutex Bounds',
    description: 'Validate that multiple operational worker nodes fail to lock shared parameters simultaneously.',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440010',
    projectId: '550e8400-e29b-41d4-a716-446655440317',
    title: 'Verify Forecast Error Boundaries',
    description: 'Verify mean absolute percentage logs stay below the strict performance framework baseline.',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440011',
    projectId: '550e8400-e29b-41d4-a716-446655440318',
    title: 'Check Bus Transmission Health',
    description: 'Log frame reading pipelines ensuring zero dropouts under extreme stress testing scripts.',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440012',
    projectId: '550e8400-e29b-41d4-a716-446655440319',
    title: 'Confirm Frame Sequence Match',
    description: 'Verify hardware emissions map validation parameters correctly inside local logs.',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440013',
    projectId: '550e8400-e29b-41d4-a716-446655440320',
    title: 'Validate Cryptographic Signature Pass',
    description: 'Assert downstream gateway context successfully extracts claims from valid payloads.',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440014',
    projectId: '550e8400-e29b-41d4-a716-446655440321',
    title: 'Verify Dynamic Masking Precision',
    description: 'Confirm background segmentation algorithms classify moving elements accurately.',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440015',
    projectId: '550e8400-e29b-41d4-a716-446655440322',
    title: 'Test Coordinate Compaction Factor',
    description: 'Assert packed LoRa binary metrics reduce transmission payload bytes cleanly.',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440016',
    projectId: '550e8400-e29b-41d4-a716-446655440323',
    title: 'Validate Power Reading Integrity',
    description: 'Confirm real-time sensor computations output correct wattage records safely.',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440017',
    projectId: '550e8400-e29b-41d4-a716-446655440324',
    title: 'Verify S3 Final Assembly Checksum',
    description: 'Check file piece accumulation pipelines to guarantee zero block damage.',
    sortOrder: 1,
  },
  {
    id: '750e8400-e29b-41d4-a716-446655440018',
    projectId: '550e8400-e29b-41d4-a716-446655440325',
    title: 'Check Graph Path Traversal Depth',
    description: 'Enforce a threshold of contextual retrieval to ensure correct search executions.',
    sortOrder: 1,
  },
];
