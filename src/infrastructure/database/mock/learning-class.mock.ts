import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import { LearningClass } from '~/modules/learning/entities/learning.entity';
import { ClassType, ContentStatus } from '~/modules/projects/project.enums';
import { E2E_LEARNING_CLASS_ID, E2E_LEARNING_CLASS_SLUG, MENTOR_ID, MENTOR_PROFILE_ID } from '../const/shared-data';
import { mockMentorUsers } from './user.mock';

// Additional manual relation matching between learning catalogs and asset UUIDs
export const mockLearningClasses: QueryDeepPartialEntity<LearningClass>[] = [
  // Programming Category (id: 1 -> "550e8400-e29b-41d4-a716-446655440101")
  {
    id: '550e8400-e29b-41d4-a716-446655440101',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440201', // Connects to: nestjs-application-architecture.jpg
    title: 'Mastering Modular Architecture in NestJS',
    slug: 'mastering-modular-architecture',
    description: 'Deep dive into building loosely coupled and highly scalable enterprise servers',
    classType: ClassType.PAID,
    status: ContentStatus.PUBLISHED,
    price: 150000.0,
    currency: 'IDR',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440102',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440202', // Connects to: grapql-nestjs.png
    title: 'Production Ready GraphQL with NestJS',
    slug: 'production-ready-graphql-nestjs',
    description: 'Learn to build type-safe, optimized, and federated GraphQL gateways',
    classType: ClassType.PAID,
    status: ContentStatus.PUBLISHED,
    price: 175000.0,
    currency: 'IDR',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440103',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440203', // Connects to: psql-class.png
    title: 'Advanced PostgreSQL Masterclass',
    slug: 'advanced-postgresql-masterclass',
    description: 'Master query optimization, indexing strategies, and database sharding architectures',
    classType: ClassType.PAID,
    status: ContentStatus.PUBLISHED,
    price: 220000.0,
    currency: 'IDR',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440104',
    mentorId: '950e8400-e29b-41d4-a716-446655440002',
    authorId: mockMentorUsers[1].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440204', // Connects to: test-vitest.png
    title: 'Test Driven Development with Vitest',
    slug: 'test-driven-development-vitest',
    description: 'Write clean, maintainable software blueprints with comprehensive unit and e2e testing',
    classType: ClassType.FREE,
    status: ContentStatus.PUBLISHED,
    price: 0.0,
    currency: 'IDR',
  },

  // Machine Learning Category (id: 2 -> "550e8400-e29b-41d4-a716-446655440106")
  {
    id: '550e8400-e29b-41d4-a716-446655440105',
    mentorId: '950e8400-e29b-41d4-a716-446655440003',
    authorId: mockMentorUsers[2].id,
    categoryId: 2,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440205', // Connects to: pytorch-deeplearning.jpg
    title: 'Applied Deep Learning with PyTorch',
    slug: 'applied-deep-learning-pytorch',
    description: 'Construct, train, and optimize deep neural networks for computer vision pipelines',
    classType: ClassType.PAID,
    status: ContentStatus.PUBLISHED,
    price: 285000.0,
    currency: 'IDR',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440106',
    mentorId: '950e8400-e29b-41d4-a716-446655440003',
    authorId: mockMentorUsers[2].id,
    categoryId: 2,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440206', // Connects to: ml-pipelines.png
    title: 'MLOps: Building Production Data Pipelines',
    slug: 'mlops-production-data-pipelines',
    description: 'Orchestrate automated machine learning evaluation pipelines using dynamic feature stores',
    classType: ClassType.PAID,
    status: ContentStatus.PUBLISHED,
    price: 310000.0,
    currency: 'IDR',
  },

  // Internet of Things Category (id: 3 -> "550e8400-e29b-41d4-a716-446655440108")
  {
    id: '550e8400-e29b-41d4-a716-446655440107',
    mentorId: '950e8400-e29b-41d4-a716-446655440004',
    authorId: mockMentorUsers[3].id,
    categoryId: 3,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440207', // Connects to: embedded-freertos.jpg
    title: 'Embedded Firmware Engineering with FreeRTOS',
    slug: 'embedded-firmware-freertos',
    description: 'Develop deterministic task-scheduled software architectures on microcontrollers',
    classType: ClassType.PAID,
    status: ContentStatus.PUBLISHED,
    price: 195000.0,
    currency: 'IDR',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440108',
    mentorId: '950e8400-e29b-41d4-a716-446655440004',
    authorId: mockMentorUsers[3].id,
    categoryId: 3,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440208', // Connects to: mqtt-broker.png
    title: 'High-Throughput MQTT Broker Orchestration',
    slug: 'mqtt-broker-orchestration',
    description: 'Deploy resilient pub-sub message structures optimized for millions of concurrent sensors',
    classType: ClassType.PAID,
    status: ContentStatus.PUBLISHED,
    price: 240000.0,
    currency: 'IDR',
  },

  // Home Automation Category (id: 4 -> "550e8400-e29b-41d4-a716-446655440110")
  {
    id: '550e8400-e29b-41d4-a716-446655440109',
    mentorId: '950e8400-e29b-41d4-a716-446655440005',
    authorId: mockMentorUsers[4].id,
    categoryId: 4,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440209', // Connects to: home-assistance.jpg
    title: 'Building Custom Integrations for Home Assistant',
    slug: 'custom-home-assistant-integrations',
    description: 'Develop and integrate custom local component drivers into the Home Assistant ecosystem',
    classType: ClassType.FREE,
    status: ContentStatus.DRAFT,
    price: 0.0,
    currency: 'IDR',
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440110',
    mentorId: '950e8400-e29b-41d4-a716-446655440005',
    authorId: mockMentorUsers[4].id,
    categoryId: 4,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440210', // Connects to: zigbe-zigwave.jpg
    title: 'Zigbee and Z-Wave Local Mesh Design',
    slug: 'zigbee-zwave-mesh-design',
    description: 'Architect zero-latency, secure wireless hardware fabrics for domestic installations',
    classType: ClassType.PAID,
    status: ContentStatus.PUBLISHED,
    price: 290000.0,
    currency: 'IDR',
  },

  // Learning Path A: A focused multi-course engineering pathway containing 3 serialized projects
  {
    id: '550e8400-e29b-41d4-a716-446655440450',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440229',
    title: 'Advanced Enterprise Architecture Patterns',
    slug: 'advanced-enterprise-architecture-patterns',
    description: 'Master heavy fault-tolerant distributed design patterns across clustered corporate backends',
    status: ContentStatus.PUBLISHED,
    classType: ClassType.FREE,
    price: 0.0,
    currency: 'IDR',
    createdAt: new Date(),
    updatedAt: new Date(),
  },

  // Learning Path B: A separate pathway designed to showcase the reuse of Project 30
  {
    id: '550e8400-e29b-41d4-a716-446655440451',
    mentorId: '950e8400-e29b-41d4-a716-446655440003',
    authorId: mockMentorUsers[2].id,
    categoryId: 3,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440221',
    title: 'High-Performance Communication Systems',
    slug: 'high-performance-communication-systems',
    description: 'Explore microsecond network optimizations and lightweight binary message passing interfaces',
    status: ContentStatus.PUBLISHED,
    classType: ClassType.FREE,
    price: 0.0,
    currency: 'IDR',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: E2E_LEARNING_CLASS_ID,
    mentorId: MENTOR_PROFILE_ID,
    authorId: MENTOR_ID,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440229',
    title: 'End-to-End Fullstack Builder',
    slug: E2E_LEARNING_CLASS_SLUG,
    description: 'A deterministic five-project learning class for frontend classroom testing.',
    status: ContentStatus.PUBLISHED,
    classType: ClassType.FREE,
    price: 0.0,
    currency: 'IDR',
    publishedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];
