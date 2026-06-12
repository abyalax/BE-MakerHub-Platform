import type { QueryDeepPartialEntity } from "typeorm/query-builder/QueryPartialEntity";
import { mockMentorUsers } from "./user.mock";

// Import entities type dynamically
import type { Category } from "~/modules/projects/entities/category.entity";
import type { MentorProfile } from "~/modules/mentors/entities/mentor-profile.entity";
import type { LearningClass } from "~/modules/learning/entities/learning.entity";
import type { Project } from "~/modules/projects/entities/project.entity";
import type { ClassProject } from "~/modules/learning/entities/class-project.entity";
import type { CompletionCriteria } from "~/modules/learning/entities/completion-criteria.entity";
import { ClassType, ContentStatus, ContentAccessType } from "~/modules/projects/project.enums";

type ProjectContentSection = {
  title: string;
  body: string;
};

const toTocId = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const createProjectContentJson = (sections: ProjectContentSection[]) => ({
  type: "doc",
  content: sections.flatMap((section) => [
    {
      type: "heading",
      attrs: { level: 2 },
      content: [{ type: "text", text: section.title }],
    },
    {
      type: "paragraph",
      content: [{ type: "text", text: section.body }],
    },
  ]),
});

const createProjectTocJson = (sections: ProjectContentSection[]) =>
  sections.map((section) => ({
    id: toTocId(section.title),
    title: section.title,
    level: 2,
  }));

const createProjectScope = (sections: ProjectContentSection[]) => ({
  contentJson: createProjectContentJson(sections),
  tocJson: createProjectTocJson(sections),
});

export const mockCategories: QueryDeepPartialEntity<Category>[] = [
  { id: 1, name: "Programming", slug: "programming", description: "Technical software engineering and development blueprints" },
  { id: 2, name: "Machine Learning", slug: "machine-learning", description: "Statistical modeling, data pipelines, and deep neural architectures" },
  { id: 3, name: "Internet of Things", slug: "iot", description: "Embedded systems engineering, telemetry pipelines, and sensor networks" },
  { id: 4, name: "Home Automation", slug: "home-automation", description: "Smart infrastructure synchronization, local appliances control, and mesh networks" }
];

export const mockMentorProfiles: QueryDeepPartialEntity<MentorProfile>[] = [
  { 
    id: "950e8400-e29b-41d4-a716-446655440001", 
    userId: mockMentorUsers[0].id, 
    headline: "Expert Fullstack Developer", 
    bio: "Software craftsman engineering scalable systems for over 10+ years", 
    expertise: "TypeScript, NestJS, PostgreSQL, Docker", 
    isActive: true 
  },
  { 
    id: "950e8400-e29b-41d4-a716-446655440002", 
    userId: mockMentorUsers[1].id, 
    headline: "Distributed Systems Architect", 
    bio: "Specializing in event-driven patterns, microservices clustering, and infrastructure scaling", 
    expertise: "Go, Apache Kafka, Kubernetes, gRPC", 
    isActive: true 
  },
  { 
    id: "950e8400-e29b-41d4-a716-446655440003", 
    userId: mockMentorUsers[2].id, 
    headline: "DevOps & Cloud Native Engineer", 
    bio: "Passionate about building automated CI/CD configurations and declarative infrastructure pipelines", 
    expertise: "Docker, Kubernetes, AWS, Terraform, Linux", 
    isActive: true 
  },
  { 
    id: "950e8400-e29b-41d4-a716-446655440004", 
    userId: mockMentorUsers[3].id, 
    headline: "Backend Security Specialist", 
    bio: "Focusing on enterprise authorization mechanics, token management protocols, and high-performance caching layers", 
    expertise: "Node.js, Redis, OAuth2, OpenID Connect", 
    isActive: true 
  },
  { 
    id: "950e8400-e29b-41d4-a716-446655440005", 
    userId: mockMentorUsers[4].id, 
    headline: "Frontend Systems Engineer", 
    bio: "Building optimized server-rendered multi-tenant frameworks and deep architectural frontend core platforms", 
    expertise: "React, Next.js, TypeScript, TailwindCSS", 
    isActive: true 
  }
];

// Additional manual relation matching between learning catalogs and asset UUIDs
export const mockLearningClasses: QueryDeepPartialEntity<LearningClass>[] = [
  // Programming Category (id: 1 -> "550e8400-e29b-41d4-a716-446655440101")
  { 
    id: "550e8400-e29b-41d4-a716-446655440101", mentorId: "950e8400-e29b-41d4-a716-446655440001", authorId: mockMentorUsers[0].id, categoryId: 1, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440201", // Connects to: nestjs-application-architecture.png
    title: "Mastering Modular Architecture in NestJS", slug: "mastering-modular-architecture", description: "Deep dive into building loosely coupled and highly scalable enterprise servers", classType: ClassType.PAID, status: ContentStatus.PUBLISHED, price: 150000.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440102", mentorId: "950e8400-e29b-41d4-a716-446655440001", authorId: mockMentorUsers[0].id, categoryId: 1, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440202", // Connects to: grapql-nestjs.png
    title: "Production Ready GraphQL with NestJS", slug: "production-ready-graphql-nestjs", description: "Learn to build type-safe, optimized, and federated GraphQL gateways", classType: ClassType.PAID, status: ContentStatus.PUBLISHED, price: 175000.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440103", mentorId: "950e8400-e29b-41d4-a716-446655440001", authorId: mockMentorUsers[0].id, categoryId: 1, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440203", // Connects to: psql-class.png
    title: "Advanced PostgreSQL Masterclass", slug: "advanced-postgresql-masterclass", description: "Master query optimization, indexing strategies, and database sharding architectures", classType: ClassType.PAID, status: ContentStatus.PUBLISHED, price: 220000.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440104", mentorId: "950e8400-e29b-41d4-a716-446655440002", authorId: mockMentorUsers[1].id, categoryId: 1, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440204", // Connects to: test-vitest.png
    title: "Test Driven Development with Vitest", slug: "test-driven-development-vitest", description: "Write clean, maintainable software blueprints with comprehensive unit and e2e testing", classType: ClassType.FREE, status: ContentStatus.PUBLISHED, price: 0.00, currency: "IDR" 
  },
  
  // Machine Learning Category (id: 2 -> "550e8400-e29b-41d4-a716-446655440106")
  { 
    id: "550e8400-e29b-41d4-a716-446655440105", mentorId: "950e8400-e29b-41d4-a716-446655440003", authorId: mockMentorUsers[2].id, categoryId: 2, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440205", // Connects to: pytorch-deeplearning.jpg
    title: "Applied Deep Learning with PyTorch", slug: "applied-deep-learning-pytorch", description: "Construct, train, and optimize deep neural networks for computer vision pipelines", classType: ClassType.PAID, status: ContentStatus.PUBLISHED, price: 285000.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440106", mentorId: "950e8400-e29b-41d4-a716-446655440003", authorId: mockMentorUsers[2].id, categoryId: 2, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440206", // Connects to: ml-pipelines.png
    title: "MLOps: Building Production Data Pipelines", slug: "mlops-production-data-pipelines", description: "Orchestrate automated machine learning evaluation pipelines using dynamic feature stores", classType: ClassType.PAID, status: ContentStatus.PUBLISHED, price: 310000.00, currency: "IDR" 
  },
  
  // Internet of Things Category (id: 3 -> "550e8400-e29b-41d4-a716-446655440108")
  { 
    id: "550e8400-e29b-41d4-a716-446655440107", mentorId: "950e8400-e29b-41d4-a716-446655440004", authorId: mockMentorUsers[3].id, categoryId: 3, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440207", // Connects to: embedded-freertos.jpg
    title: "Embedded Firmware Engineering with FreeRTOS", slug: "embedded-firmware-freertos", description: "Develop deterministic task-scheduled software architectures on microcontrollers", classType: ClassType.PAID, status: ContentStatus.PUBLISHED, price: 195000.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440108", mentorId: "950e8400-e29b-41d4-a716-446655440004", authorId: mockMentorUsers[3].id, categoryId: 3, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440208", // Connects to: mqtt-broker.png
    title: "High-Throughput MQTT Broker Orchestration", slug: "mqtt-broker-orchestration", description: "Deploy resilient pub-sub message structures optimized for millions of concurrent sensors", classType: ClassType.PAID, status: ContentStatus.PUBLISHED, price: 240000.00, currency: "IDR" 
  },
  
  // Home Automation Category (id: 4 -> "550e8400-e29b-41d4-a716-446655440110")
  { 
    id: "550e8400-e29b-41d4-a716-446655440109", mentorId: "950e8400-e29b-41d4-a716-446655440005", authorId: mockMentorUsers[4].id, categoryId: 4, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440209", // Connects to: home-assistance.jpg
    title: "Building Custom Integrations for Home Assistant", slug: "custom-home-assistant-integrations", description: "Develop and integrate custom local component drivers into the Home Assistant ecosystem", classType: ClassType.FREE, status: ContentStatus.DRAFT, price: 0.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440110", mentorId: "950e8400-e29b-41d4-a716-446655440005", authorId: mockMentorUsers[4].id, categoryId: 4, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440210", // Connects to: zigbe-zigwave.jpg
    title: "Zigbee and Z-Wave Local Mesh Design", slug: "zigbee-zwave-mesh-design", description: "Architect zero-latency, secure wireless hardware fabrics for domestic installations", classType: ClassType.PAID, status: ContentStatus.PUBLISHED, price: 290000.00, currency: "IDR" 
  }
];

export const mockProjects: QueryDeepPartialEntity<Project>[] = [
  // Programming Category (id: 1 -> "550e8400-e29b-41d4-a716-446655440301")
  { 
    id: "550e8400-e29b-41d4-a716-446655440301", mentorId: "950e8400-e29b-41d4-a716-446655440001", authorId: mockMentorUsers[0].id, categoryId: 1, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440200", // Connects to: distributed-task-queue.png
    title: "Build a Distributed Task Queue Engine", slug: "build-distributed-queue", description: "Hands-on engineering milestone project constructing resilient asynchronous worker layers", ...createProjectScope([{ title: "Overview", body: "Design a reliable background job platform that can dispatch, process, retry, and observe asynchronous workloads." }, { title: "Architecture", body: "Model queues, workers, persistence, and monitoring as clear boundaries with predictable failure handling." }, { title: "Worker", body: "Implement a worker runtime that leases jobs, reports status, and safely handles concurrent execution." }, { title: "Retry Policy", body: "Add exponential backoff, dead-letter handling, and idempotency rules for failed work." }, { title: "Deployment", body: "Package the queue engine with environment configuration and operational health checks." }]), accessType: ContentAccessType.PREMIUM, status: ContentStatus.PUBLISHED, price: 50000.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440302", mentorId: "950e8400-e29b-41d4-a716-446655440001", authorId: mockMentorUsers[0].id, categoryId: 1, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440211", // Connects to: realtimechat-websocket.jpg
    title: "Develop an Real-time Chat via WebSocket", slug: "develop-realtime-chat-websocket", description: "Construct an optimized multi-room communication gateway handling heavy load concurrent packets", ...createProjectScope([{ title: "Overview", body: "Build a real-time messaging gateway with authenticated connections and resilient delivery behavior." }, { title: "Socket Lifecycle", body: "Handle connection setup, authentication, reconnects, graceful disconnects, and heartbeat checks." }, { title: "Rooms", body: "Implement multi-room messaging with membership validation and room-scoped broadcasts." }, { title: "Presence", body: "Track online users, typing indicators, and last-seen state without leaking stale sessions." }, { title: "Scaling", body: "Introduce adapter-backed fanout so messages work across multiple server instances." }]), accessType: ContentAccessType.PREMIUM, status: ContentStatus.PUBLISHED, price: 60000.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440303", mentorId: "950e8400-e29b-41d4-a716-446655440001", authorId: mockMentorUsers[0].id, categoryId: 1, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440212", // Connects to: data-migration-engine.png
    title: "Database Migration Engine CLI", slug: "database-migration-engine-cli", description: "Build a custom terminal CLI application to handle secure relational schema state revisions", ...createProjectScope([{ title: "Overview", body: "Create a CLI that tracks database schema revisions and applies them in deterministic order." }, { title: "Schema Model", body: "Define migration metadata, checksums, ordering, and persistence for applied revisions." }, { title: "Commands", body: "Implement commands for creating, listing, applying, and inspecting migrations." }, { title: "Migrations", body: "Execute migration files inside transactions with structured logging and failure reporting." }, { title: "Rollback", body: "Support safe rollback paths and document when destructive reversions are blocked." }]), accessType: ContentAccessType.PREMIUM, status: ContentStatus.PUBLISHED, price: 45000.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440304", mentorId: "950e8400-e29b-41d4-a716-446655440002", authorId: mockMentorUsers[1].id, categoryId: 1, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440213", // Connects to: event-sourcing-data-flow.jpg
    title: "Event Sourcing Ledger Audit Core", slug: "event-sourcing-ledger-audit-core", description: "Implement a financial bookkeeping audit tracking framework utilizing strict event store strategies", ...createProjectScope([{ title: "Overview", body: "Build an append-only ledger core that reconstructs account state from immutable domain events." }, { title: "Events", body: "Design event contracts for financial activity with versioning and validation rules." }, { title: "Projections", body: "Create read models that materialize balances, account activity, and reporting views." }, { title: "Snapshots", body: "Add snapshotting to reduce replay cost while preserving event stream correctness." }, { title: "Audit", body: "Expose audit trails that prove when and why ledger state changed." }]), accessType: ContentAccessType.PREMIUM, status: ContentStatus.PUBLISHED, price: 95000.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440305", mentorId: "950e8400-e29b-41d4-a716-446655440002", authorId: mockMentorUsers[1].id, categoryId: 1, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440214", // Connects to: rate-limiter-middleware.png
    title: "Custom Rate Limiter Middleware", slug: "custom-rate-limiter-middleware", description: "Write high-performance IP verification sliding-window limit algorithms using Redis registries", ...createProjectScope([{ title: "Overview", body: "Implement reusable middleware that protects endpoints from burst and sustained request abuse." }, { title: "Throttle Strategies", body: "Compare fixed window, sliding window, and token bucket behavior for API traffic." }, { title: "Redis Store", body: "Persist counters in Redis with atomic operations and stable key design." }, { title: "Headers", body: "Return limit, remaining, and reset metadata using standard response headers." }, { title: "Testing", body: "Cover boundary cases, concurrent requests, and expiration behavior with targeted tests." }]), accessType: ContentAccessType.FREE, status: ContentStatus.PUBLISHED, price: 0.00, currency: "IDR" 
  },
  
  // Machine Learning Category (id: 2 -> "550e8400-e29b-41d4-a716-446655440306")
  { 
    id: "550e8400-e29b-41d4-a716-446655440306", mentorId: "950e8400-e29b-41d4-a716-446655440003", authorId: mockMentorUsers[2].id, categoryId: 2, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440215", // Connects to: object-detection.jpg
    title: "Real-time Object Detection Classifier", slug: "realtime-object-detection-classifier", description: "Train and prune custom convolutional neural network weights for edge deployment runtime targets", ...createProjectScope([{ title: "Overview", body: "Create an object detection workflow that can train, evaluate, and run inference near real time." }, { title: "Dataset", body: "Prepare labeled image data with clear splits, augmentation, and class distribution checks." }, { title: "Training", body: "Train a detection model and track metrics, artifacts, and experiment configuration." }, { title: "Evaluation", body: "Measure precision, recall, mAP, latency, and error cases on held-out samples." }, { title: "Deployment", body: "Package an optimized model for edge inference with reproducible runtime setup." }]), accessType: ContentAccessType.PREMIUM, status: ContentStatus.PUBLISHED, price: 70000.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440307", mentorId: "950e8400-e29b-41d4-a716-446655440003", authorId: mockMentorUsers[2].id, categoryId: 2, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440216", // Connects to: kafka-analytics.webp
    title: "Predictive Analytics Model with Kafka", slug: "predictive-analytics-model-kafka", description: "Construct continuous data stream inference servers connecting real-time event topics", ...createProjectScope([{ title: "Overview", body: "Build a streaming inference pipeline that consumes events and produces low-latency predictions." }, { title: "Topics", body: "Design Kafka topics, keys, partitions, and retention policies for analytics events." }, { title: "Stream Processing", body: "Transform incoming messages into model-ready feature payloads with fault tolerance." }, { title: "Model Serving", body: "Expose prediction logic behind a stable service boundary with clear response contracts." }, { title: "Monitoring", body: "Track lag, throughput, model errors, and prediction quality over time." }]), accessType: ContentAccessType.PREMIUM, status: ContentStatus.PUBLISHED, price: 85000.00, currency: "IDR" 
  },
  
  // Internet of Things Category (id: 3 -> "550e8400-e29b-41d4-a716-446655440308")
  { 
    id: "550e8400-e29b-41d4-a716-446655440308", mentorId: "950e8400-e29b-41d4-a716-446655440004", authorId: mockMentorUsers[3].id, categoryId: 3, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440217", // Connects to: solar-inverter-logger.png
    title: "Solar Inverter Telemetry Logger", slug: "solar-inverter-telemetry-logger", description: "Build a Modbus-to-Wi-Fi gateway monitoring energy metrics and pushing states to cloud registries", ...createProjectScope([{ title: "Overview", body: "Create a telemetry gateway that reads inverter values and publishes reliable energy metrics." }, { title: "Modbus", body: "Implement Modbus polling with register maps, validation, and timeout handling." }, { title: "Telemetry", body: "Normalize raw readings into timestamped voltage, current, power, and status events." }, { title: "Storage", body: "Persist readings locally or remotely with retention and backfill behavior." }, { title: "Alerts", body: "Detect abnormal states and emit alerts for connectivity or power anomalies." }]), accessType: ContentAccessType.PREMIUM, status: ContentStatus.PUBLISHED, price: 75000.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440309", mentorId: "950e8400-e29b-41d4-a716-446655440004", authorId: mockMentorUsers[3].id, categoryId: 3, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440218", // Connects to: secure-esp32.webp
    title: "Secure Cryptographic ESP32 Authenticator", slug: "secure-esp32-authenticator", description: "Program secure hardware root-of-trust token storage configurations using ESP32 hardware security elements", ...createProjectScope([{ title: "Overview", body: "Build an ESP32 authenticator that protects secrets and validates device identity." }, { title: "Secure Boot", body: "Configure boot verification so only trusted firmware can run on the device." }, { title: "Key Storage", body: "Store cryptographic material using hardware-backed protection where available." }, { title: "Attestation", body: "Implement a challenge-response flow that proves device authenticity to a server." }, { title: "Deployment", body: "Document provisioning, firmware update, and recovery steps for field installation." }]), accessType: ContentAccessType.PREMIUM, status: ContentStatus.PUBLISHED, price: 90000.00, currency: "IDR" 
  },
  
  // Home Automation Category (id: 4 -> "550e8400-e29b-41d4-a716-446655440310")
  { 
    id: "550e8400-e29b-41d4-a716-446655440310", mentorId: "950e8400-e29b-41d4-a716-446655440005", authorId: mockMentorUsers[4].id, categoryId: 4, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440219", // Connects to: smart-thermostart.jpg
    title: "Smart Thermostat Controller Core", slug: "smart-thermostat-controller-core", description: "Develop local closed-loop dynamic state relays syncing with private MQTT brokers directly", ...createProjectScope([{ title: "Overview", body: "Implement a thermostat controller that reads local state and adjusts heating or cooling behavior." }, { title: "Sensors", body: "Collect temperature, humidity, and relay state with calibration and validation." }, { title: "Control Loop", body: "Design a control loop that avoids rapid switching while maintaining target comfort." }, { title: "MQTT", body: "Publish state and receive commands through private MQTT topics." }, { title: "Safety", body: "Add fallback modes, bounds checks, and watchdog handling for unsafe states." }]), accessType: ContentAccessType.FREE, status: ContentStatus.DRAFT, price: 0.00, currency: "IDR" 
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440311", mentorId: "950e8400-e29b-41d4-a716-446655440005", authorId: mockMentorUsers[4].id, categoryId: 4, 
    coverAssetId: "550e8400-e29b-41d4-a716-446655440220", // Connects to: centralized-monitoring-dashboard.jpg
    title: "Centralized Domestic Access Matrix Dashboard", slug: "domestic-access-matrix-dashboard", description: "Architect high-performance web dashboard consoles handling custom dynamic smart locks and security relays", ...createProjectScope([{ title: "Overview", body: "Build a domestic access dashboard for monitoring locks, relays, and security state in one place." }, { title: "Panels", body: "Create focused panels for device status, access events, and administrative actions." }, { title: "Authentication", body: "Protect dashboard operations with role-aware authentication and session checks." }, { title: "Controls", body: "Send lock, unlock, and relay commands with confirmations and audit records." }, { title: "Analytics", body: "Summarize access patterns, device health, and unusual activity for operators." }]), accessType: ContentAccessType.PREMIUM, status: ContentStatus.PUBLISHED, price: 125000.00, currency: "IDR" 
  }
];

// Highly coupled structural association linking classes to practical projects
export const mockClassProjects: QueryDeepPartialEntity<ClassProject>[] = [
  { 
    classId: "550e8400-e29b-41d4-a716-446655440101", 
    projectId: "550e8400-e29b-41d4-a716-446655440301", 
    sortOrder: 1 
  },
  { 
    classId: "550e8400-e29b-41d4-a716-446655440106", 
    projectId: "550e8400-e29b-41d4-a716-446655440306", 
    sortOrder: 1 
  },
  { 
    classId: "550e8400-e29b-41d4-a716-446655440108", 
    projectId: "550e8400-e29b-41d4-a716-446655440308", 
    sortOrder: 1 
  },
  { 
    classId: "550e8400-e29b-41d4-a716-446655440110", 
    projectId: "550e8400-e29b-41d4-a716-446655440311", 
    sortOrder: 1 
  }
];

// Highly coupled evaluation metric rule parameters
export const mockCompletionCriteria: QueryDeepPartialEntity<CompletionCriteria>[] = [
  { 
    id: "750e8400-e29b-41d4-a716-446655440001", 
    projectId: "550e8400-e29b-41d4-a716-446655440301", 
    title: "Achieve 100% test suite coverage", 
    description: "All written integration and unit regression assertions must pass flawlessly", 
    sortOrder: 1 
  },
  { 
    id: "750e8400-e29b-41d4-a716-446655440002", 
    projectId: "550e8400-e29b-41d4-a716-446655440306", 
    title: "Validate classification mAP metrics", 
    description: "Verify that model evaluation tests cross the threshold requirement flawlessly", 
    sortOrder: 1 
  },
  { 
    id: "750e8400-e29b-41d4-a716-446655440003", 
    projectId: "550e8400-e29b-41d4-a716-446655440308", 
    title: "Verify CRC data correctness", 
    description: "Telemetry telemetry frames parsing logic must validate checksum correctness over continuous testing", 
    sortOrder: 1 
  },
  { 
    id: "750e8400-e29b-41d4-a716-446655440004", 
    projectId: "550e8400-e29b-41d4-a716-446655440311", 
    title: "Enforce air-gapped cryptographic validation", 
    description: "All local token validations must be complete without relying on external corporate APIs", 
    sortOrder: 1 
  }
];
