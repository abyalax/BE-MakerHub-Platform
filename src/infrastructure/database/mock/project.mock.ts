import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import { mockMentorUsers } from './user.mock';
import { Project } from '~/modules/projects/entities/project.entity';
import { ContentAccessType, ContentStatus } from '~/modules/projects/project.enums';
import { ProjectSection } from '~/modules/projects/entities/project-section';
import { ProjectLesson } from '~/modules/projects/entities/project-lesson';
import { MENTOR_ID, MENTOR_PROFILE_ID } from '../const/shared-data';

type ProjectContentSection = {
  title: string;
  body: string;
};

const toTocId = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const createProjectContentJson = (sections: ProjectContentSection[]) => ({
  type: 'doc',
  content: sections.flatMap((section) => [
    {
      type: 'heading',
      attrs: { level: 2 },
      content: [{ type: 'text', text: section.title }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: section.body }],
    },
  ]),
});

const createProjectTocJson = (sections: ProjectContentSection[]) =>
  sections.map((section) => ({
    id: toTocId(section.title),
    title: section.title,
    level: 2,
  }));

const createProjectObjectives = (sections: ProjectContentSection[]) =>
  sections.slice(0, 5).map((section) => `Apply ${section.title.toLowerCase()} concepts in a working project implementation.`);

const createProjectScope = (sections: ProjectContentSection[]) => ({
  contentJson: createProjectContentJson(sections),
  tocJson: createProjectTocJson(sections),
  objectives: createProjectObjectives(sections),
});

export const mockProjectSections: QueryDeepPartialEntity<ProjectSection>[] = [
  {
    id: '550e8400-e29b-41d4-a716-44665544e201',
    projectId: '550e8400-e29b-41d4-a716-44665544e101',
    title: 'Product Foundation API',
    sortOrder: 1,
  },
  {
    id: '550e8400-e29b-41d4-a716-44665544e202',
    projectId: '550e8400-e29b-41d4-a716-44665544e102',
    title: 'Persistence and Query Layer',
    sortOrder: 2,
  },
  {
    id: '550e8400-e29b-41d4-a716-44665544e203',
    projectId: '550e8400-e29b-41d4-a716-44665544e103',
    title: 'Frontend Learning Shell',
    sortOrder: 3,
  },
  {
    id: '550e8400-e29b-41d4-a716-44665544e204',
    projectId: '550e8400-e29b-41d4-a716-44665544e104',
    title: 'Progress Automation',
    sortOrder: 4,
  },
  {
    id: '550e8400-e29b-41d4-a716-44665544e205',
    projectId: '550e8400-e29b-41d4-a716-44665544e105',
    title: 'Release Readiness',
    sortOrder: 5,
  },
];

export const mockProjectLessons: QueryDeepPartialEntity<ProjectLesson>[] = [
  {
    id: '550e8400-e29b-41d4-a716-44665544e301',
    sectionId: '550e8400-e29b-41d4-a716-44665544e201',
    title: 'Product Foundation API',
    content: 'Content Product Foundation API',
    isPreview: true,
    sortOrder: 1,
  },
  {
    id: '550e8400-e29b-41d4-a716-44665544e302',
    sectionId: '550e8400-e29b-41d4-a716-44665544e202',
    title: 'Persistence and Query Layer',
    content: 'Content Persistence and Query Layer',
    isPreview: true,
    sortOrder: 1,
  },
  {
    id: '550e8400-e29b-41d4-a716-44665544e303',
    sectionId: '550e8400-e29b-41d4-a716-44665544e203',
    title: 'Frontend Learning Shell',
    content: 'Content Frontend Learning Shell',
    isPreview: true,
    sortOrder: 1,
  },
  {
    id: '550e8400-e29b-41d4-a716-44665544e304',
    sectionId: '550e8400-e29b-41d4-a716-44665544e204',
    title: 'Progress Automation',
    content: 'Content Progress Automation',
    isPreview: true,
    sortOrder: 1,
  },
  {
    id: '550e8400-e29b-41d4-a716-44665544e305',
    sectionId: '550e8400-e29b-41d4-a716-44665544e205',
    title: 'Release Readiness',
    content: 'Content Release Readiness',
    isPreview: true,
    sortOrder: 1,
  },
];

export const mockProjects: QueryDeepPartialEntity<Project>[] = [
  // Programming Category (id: 1 -> "550e8400-e29b-41d4-a716-446655440301")
  // Item 01
  {
    id: '550e8400-e29b-41d4-a716-446655440301',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440200', // Connects to: distributed-task-queue.png
    title: 'Build a Distributed Task Queue Engine',
    slug: 'build-distributed-queue',
    description: 'Hands-on engineering milestone project constructing resilient asynchronous worker layers',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Design a reliable background job platform that can dispatch, process, retry, and observe asynchronous workloads. In modern software architecture, offloading heavy computations, email notifications, and data processing from the main application thread is critical to maintaining low latency and high availability for end-users.\n\nThrough this project, you will bridge the gap between simple application code and resilient distributed systems. You will learn how to handle the inherent chaos of networks, database locks, and race conditions. By the end of this milestone, you will have built a production-ready engine capable of managing high-throughput background processing safely.',
      },
      {
        title: 'Architecture',
        body: 'Model queues, workers, persistence, and monitoring as clear boundaries with predictable failure handling. A clean separation of concerns ensures that the ingestion layer (the API dispatching jobs) remains completely decoupled from the execution layer (the workers processing them). We will use a reliable persistence store to guarantee that no jobs are lost even if the entire infrastructure crashes unexpectedly.\n\nYou will dive deep into state machine design for jobs, mapping transitions from "Pending" to "Processing", "Completed", or "Failed". This architectural pattern allows for multi-worker scaling and prevents dual-execution anomalies. Understanding these boundaries will help you reason about system capacity and spot potential bottlenecks before they impact production.',
      },
      {
        title: 'Worker',
        body: 'Implement a worker runtime that leases jobs, reports status, and safely handles concurrent execution. The heart of the worker layer is the polling and leasing mechanism, which ensures that when a worker picks up a job, that job becomes temporarily invisible to other workers. This prevents race conditions and guarantees that work is distributed efficiently across the cluster.\n\nAdditionally, you will implement graceful shutdown handling to ensure that active jobs are not abruptly terminated when a worker redeploys or restarts. The worker runtime must catch system signals (like SIGTERM), stop accepting new work, finish current tasks within a safety window, or safely release the lease back to the queue. You will also implement internal thread pools or goroutines to manage concurrent execution limits per worker instance.',
      },
      {
        title: 'Retry Policy',
        body: 'Add exponential backoff, dead-letter handling, and idempotency rules for failed work. In a distributed environment, transient failures—such as a third-party API timeout or a temporary database hiccup—are inevitable. Instead of failing permanently, your engine will automatically schedule retries with an exponential backoff strategy, preventing the system from overwhelming downstream services during a recovery phase.\n\nFor persistent failures that exhaust all retry attempts, you will implement a Dead-Letter Queue (DLQ). This acts as a safety net, isolating broken jobs for manual inspection without blocking the primary processing pipelines. Finally, you will enforce strict idempotency checks to ensure that if a job is accidentally executed more than once, it does not cause duplicate side effects or data corruption.',
      },
      {
        title: 'Deployment',
        body: 'Package the queue engine with environment configuration and operational health checks. A resilient system is only as good as its deployability and observability in a live environment. You will configure the entire engine using environment variables following the 12-Factor App methodology, keeping secrets and infrastructure URLs separate from the core application logic.\n\nTo ensure the system can be monitored effectively by orchestrators like Kubernetes or Docker Swarm, you will expose dedicated health check endpoints (`/healthz` and `/readyz`). These endpoints will actively validate connection health to your persistence layer and queue states. This allows automated infrastructure to seamlessly restart unhealthy worker containers and scale resources based on actual queue depth metrics.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 50000.0,
    currency: 'IDR',
  },
  // Item 02
  {
    id: '550e8400-e29b-41d4-a716-446655440302',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440211', // Connects to: realtimechat-websocket.jpg
    title: 'Develop an Real-time Chat via WebSocket',
    slug: 'develop-realtime-chat-websocket',
    description: 'Construct an optimized multi-room communication gateway handling heavy load concurrent packets',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Build a real-time messaging gateway with authenticated connections and resilient delivery behavior. Traditional HTTP protocols fall short when building highly interactive applications that require instantaneous data updates. This project guides you through the process of establishing persistent, bi-directional communication channels that form the backbone of modern collaborative software.\n\nYou will tackle the challenges of managing stateful connections, balancing high-concurrency workloads, and minimizing memory overhead per client connection. By completing this milestone, you will possess a deep understanding of asynchronous event-driven architectures and the ability to design an engineering solution capable of delivering millions of messages with sub-second latency.',
      },
      {
        title: 'Socket Lifecycle',
        body: 'Handle connection setup, authentication, reconnects, graceful disconnects, and heartbeat checks. The lifecycle of a stateful connection begins with a secure handshake, where you must validate user identity before upgrading the HTTP request to a WebSocket connection. Managing this entry point carefully prevents unauthorized clients from consuming expensive server resources.\n\nOnce connected, the gateway must actively monitor the health of the connection through a ping/pong heartbeat mechanism to detect silent network drops and clean up ghost sessions. Additionally, you will implement client-side retry logic and server-side connection tracking to ensure that when a user temporarily loses signal, the application can smoothly reconnect and resume session states without degrading the user experience.',
      },
      {
        title: 'Rooms',
        body: "Implement multi-room messaging with membership validation and room-scoped broadcasts. Scaling communication from one-to-one direct messages to large group channels requires an organized Pub/Sub (Publish/Subscribe) pattern. You will design a robust room manager that registers client connections into virtual channels, ensuring that messages are only broadcasted to legitimate participants.\n\nBefore allowing a message to be published or a user to join a room, your system will enforce strict authorization rules to verify channel membership. You will optimize the message distribution loop to prevent head-of-line blocking, ensuring that a slow network connection on one user's device does not stall the message delivery pipeline for everyone else in the room.",
      },
      {
        title: 'Presence',
        body: "Track online users, typing indicators, and last-seen state without leaking stale sessions. Real-time application engagement relies heavily on presence features, which inform users who is currently active and who is typing. You will implement a high-performance, in-memory state tracker to manage these ephemeral events with minimal database overhead.\n\nBecause presence status changes rapidly, you will design the system to batch and throttle these updates before broadcasting them to prevent flooding the client applications with unnecessary data packets. You will also implement strict cleanup routines so that when a socket abruptly disconnects, the user's state is instantly marked as offline, preventing stale sessions from leaking into the system.",
      },
      {
        title: 'Message Persistence',
        body: "Design an efficient storage strategy to save chat history and handle offline message synchronization. A real-time chat system is incomplete if messages vanish after a page refresh or if offline users miss critical updates. You will implement an asynchronous write-behind or write-through caching pattern to persist messages into a durable database without introducing latency to the active WebSocket connection.\n\nYou will also build a synchronization mechanism that triggers the moment an offline user reconnects. The system will fetch missing message deltas based on the user's last-received message ID or timestamp, ensuring an unbroken and chronological timeline across all devices.",
      },
      {
        title: 'Scaling',
        body: 'Introduce adapter-backed fanout so messages work across multiple server instances. As your user base grows, a single server instance will eventually run out of memory and file descriptors to hold stateful socket connections. To scale horizontally, you will integrate a Redis Pub/Sub or a similar message broker as a distributed backend adapter linking your server instances together.\n\nWhen a user connected to Server A sends a message to a room, the Redis adapter will fan out the message to Server B and Server C, allowing workers on those instances to deliver the packet to their locally connected clients. This stateless orchestration layer ensures that your chat infrastructure can scale infinitely across multiple nodes or containers without losing the ability to communicate globally.',
      },
      {
        title: 'Security & Rate Limiting',
        body: "Enforce connection limits, payload size restrictions, and protection against malicious socket flooding. Stateful servers are highly vulnerable to Denial of Service (DoS) attacks because keeping connections open consumes continuous memory and CPU cycles. You will build connection rate limiters at the handshake level to prevent malicious actors from exhausting your server's file descriptors.\n\nFurthermore, you will implement strict guards inside the WebSocket message frame reader to reject oversized payloads and restrict the frequency of inbound text frames per connection. By validating input structure and limiting message velocity, you ensure that rogue clients or automated bots cannot destabilize the entire communication gateway.",
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 60000.0,
    currency: 'IDR',
  },
  // Item 03
  {
    id: '550e8400-e29b-41d4-a716-446655440303',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440212', // Connects to: data-migration-engine.png
    title: 'Database Migration Engine CLI',
    slug: 'database-migration-engine-cli',
    description: 'Build a custom terminal CLI application to handle secure relational schema state revisions',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Create a CLI that tracks database schema revisions and applies them in deterministic order. In professional software development, managing evolutionary database changes across local development, staging, and production environments is a high-stakes challenge. A robust migration engine guarantees that your database schema is always synchronized with your application source code without manual intervention.\n\nThrough this project, you will build a standalone Command Line Interface (CLI) tailored for engineering workflows. You will shift your perspective from running raw SQL scripts to designing a deterministic state machine that treats database changes as version-controlled code. This system will serve as the foundation for modern Continuous Integration and Continuous Deployment (CI/CD) automated delivery pipelines.',
      },
      {
        title: 'Schema Model',
        body: 'Define migration metadata, checksums, ordering, and persistence for applied revisions. To ensure absolute consistency, the engine must record its own history directly within the target database. You will design a dedicated tracking table that logs execution timestamps, file names, and performance metrics for every applied migration.\n\nTo protect the cluster against silent code modifications, you will implement an SHA-256 checksum mechanism that hashes the content of each migration file. If an applied file is altered retrospectively by a developer, the engine will instantly flag a verification failure and halt execution. Additionally, you will establish a strict lexicographical or timestamp-based naming convention to enforce a linear, immutable order of execution.',
      },
      {
        title: 'Commands',
        body: 'Implement commands for creating, listing, applying, and inspecting migrations. A great CLI tool depends entirely on its developer experience (DX) and predictable terminal feedback. You will design a structured command pattern (such as `up`, `down`, `status`, and `create`) that feels intuitive and returns standard exit codes for automated shell scripting.\n\nThe `create` command will automatically generate paired up/down SQL templates embedded with sequential timestamps to eliminate manual file naming errors. Meanwhile, the `status` command will query the database metadata to display a clean, human-readable overview contrasting applied migrations against pending local files, ensuring engineers know exactly what is about to run.',
      },
      {
        title: 'Migrations',
        body: 'Execute migration files inside transactions with structured logging and failure reporting. When executing schema modifications, partial completions can corrupt database states beyond easy repair. You will encapsulate the execution of each migration file within isolated database transactions, ensuring that if a single SQL constraint or index creation fails, the entire batch rolls back automatically to its exact pre-execution state.\n\nYou will also build a structured logging layer that pipes outputs to standard out (`stdout`) and standard error (`stderr`). This logging system will output clean, colorized terminal diagnostics outlining execution durations, current steps, and clear, granular syntax error locations when an internal database driver rejects a query.',
      },
      {
        title: 'State & Locks',
        body: "Implement distributed locking mechanisms to handle concurrent migration attempts safely. In modern cloud environments, scaling up microservices often causes multiple application containers to boot simultaneously. If multiple nodes attempt to run the same pending migrations concurrently, it can trigger severe deadlocks and database state corruption.\n\nYou will design an advisory locking mechanism or a centralized state semaphore utilizing the database's internal engine capabilities. This mechanism guarantees that the first engine instance to connect gains exclusive execution rights, while concurrent instances gracefully stall, poll the state, or exit without executing redundant commands.",
      },
      {
        title: 'Rollback',
        body: 'Support safe rollback paths and document when destructive reversions are blocked. Software engineering requires reliable safety nets, which is why your engine must support a structured downgrade path. You will build a rollback execution layer that reads historical records in exact reverse chronological order to apply the corresponding destructive (`down`) migrations cleanly.\n\nHowever, you will also implement safety guards that detect and prevent irreversible operations. The engine will explicitly warning or block engineers if a rollback script contains data-destructive actions (like dropping a core table or stripping out production columns) without explicit verification flags, prompting users to reconsider their operational risk.',
      },
      {
        title: 'Validation & Linting',
        body: 'Analyze local script files for structural integrity and dangerous database operations before runtime. A production-ready engine should protect engineers from their own mistakes before they hit the database. You will build a static analysis linter into the CLI that reads pending migration files and scans them for unsafe practices.\n\nThis validator will block operations that could lock heavy production tables—such as adding a column with a complex default value without concurrent flags or altering index definitions poorly. By identifying structural and syntax anomalies at the local level, your CLI ensures that bad code is caught during git commits or CI testing rather than during a critical production deployment.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 45000.0,
    currency: 'IDR',
  },
  // Item 04
  {
    id: '550e8400-e29b-41d4-a716-446655440304',
    mentorId: '950e8400-e29b-41d4-a716-446655440002',
    authorId: mockMentorUsers[1].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440213', // Connects to: event-sourcing-data-flow.jpg
    title: 'Event Sourcing Ledger Audit Core',
    slug: 'event-sourcing-ledger-audit-core',
    description: 'Implement a financial bookkeeping audit tracking framework utilizing strict event store strategies',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Build an append-only ledger core that reconstructs account state from immutable domain events. Unlike traditional systems that overwrite database rows to update a balance, an event-sourced ledger treats every financial transaction as an immutable historical fact. By storing the full history of changes rather than just the current state, you eliminate data loss and guarantee absolute transparency.\n\nIn this project, you will build a high-performance bookkeeping engine from the ground up. You will learn how to design an append-only event store where past data cannot be modified or deleted. By moving away from CRUD operations, you will establish a resilient system architecture that serves as the gold standard for banking, auditing, and complex enterprise compliance.',
      },
      {
        title: 'Events',
        body: 'Design event contracts for financial activity with versioning and validation rules. Domain events like `MoneyDeposited`, `FundsTransferred`, or `AccountFrozen` represent the single source of truth for your system. You will design strict, strongly-typed event contracts containing precise metadata, including cryptographic unique IDs, globally synchronized timestamps, and actor details.\n\nBecause business requirements inevitably change, you will also implement event versioning and schema upcasting strategies. This ensures that your engine can seamlessly parse historical version 1 events even after the codebase has migrated to version 2 structures. You will add validation guards to ensure that invalid or malformed event payloads are caught before they touch your persistent store.',
      },
      {
        title: 'Concurrency Control',
        body: 'Implement optimistic concurrency control using event stream versions to prevent race conditions. Financial ledgers are highly sensitive to simultaneous balance modifications. If two separate transactions attempt to debit funds from the same account at the exact same millisecond, a standard database update could lead to double-spending or inaccurate balances.\n\nYou will build an Optimistic Concurrency Control (OCC) mechanism utilizing sequence numbers linked to each unique event stream. When committing a new event, the store will strictly validate that the expected stream version matches the actual version in the database. If a conflict is detected, the engine will safely reject the transaction, protecting the core ledger from multi-threaded data corruption.',
      },
      {
        title: 'Projections',
        body: "Create read models that materialize balances, account activity, and reporting views. Because raw event stores are optimized solely for fast writes and appends, querying a user's current balance directly from billions of individual events is computationally expensive. You will build an asynchronous projection layer that listens to the event stream and updates highly optimized, read-only tables in real time.\n\nThis segregation of write and read pathways follows the CQRS (Command Query Responsibility Segregation) pattern. You will handle the challenge of eventual consistency, ensuring that your background projection workers process events in the exact order they were received, preventing read models from displaying out-of-order financial records.",
      },
      {
        title: 'Snapshots',
        body: 'Add snapshotting to reduce replay cost while preserving event stream correctness. As an account matures and accumulates thousands of individual transaction events, completely replaying the entire stream from day one to calculate the current state becomes a severe performance bottleneck. You will implement a snapshotting pattern to store the system state at specific intervals, such as every 1,000 events.\n\nWhen a stream is loaded, your engine will automatically fetch the latest snapshot and only replay the residual events created *after* that snapshot point. This strategy dramatically reduces system latency and memory consumption. You will also build validation processes to prove that a state calculated from a snapshot perfectly mirrors a state replayed from the raw event stream.',
      },
      {
        title: 'Audit',
        body: "Expose audit trails that prove when and why ledger state changed. The ultimate benefit of an event-sourced ledger is its inherent ability to provide an unalterable audit log for internal compliance officers and external regulators. You will build a dedicated audit interface capable of reconstructing an entire account's history step-by-step for any specific point in time.\n\nBy leveraging the immutable metadata attached to your domain events, your engine will be able to answer not just *what* the balance was on a specific date, but *why* it changed and *who* authorized the action. This eliminates the need for manual logging mechanisms, as the history of the data *is* the data itself.",
      },
      {
        title: 'Replay & Repair',
        body: 'Design tools to recompute read models and fix business logic errors retrospectively. One of the greatest superpowers of Event Sourcing is the ability to throw away your read models and rebuild them from scratch if a bug is found or if a new reporting feature is requested. You will implement a replay engine that can drain existing projection tables and reprocess the entire historical event stream.\n\nYou will also tackle how to handle historical mistakes through correcting entries, rather than changing past events. If a wrong calculation occurred three months ago, you will learn to apply a compensating event that cleanly balances the ledger while preserving the pristine, untouched history of the original mistake.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 95000.0,
    currency: 'IDR',
  },
  // Item 05
  {
    id: '550e8400-e29b-41d4-a716-446655440305',
    mentorId: '950e8400-e29b-41d4-a716-446655440002',
    authorId: mockMentorUsers[1].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440214', // Connects to: rate-limiter-middleware.png
    title: 'Custom Rate Limiter Middleware',
    slug: 'custom-rate-limiter-middleware',
    description: 'Write high-performance IP verification sliding-window limit algorithms using Redis registries',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Implement reusable middleware that protects endpoints from burst and sustained request abuse. In modern web infrastructure, exposing public APIs without proper guardrails invites critical vulnerabilities, such as Distributed Denial of Service (DDoS) attacks, brute-force attempts, and resource starvation caused by poorly written client loops. A rate limiting layer acts as the first line of defense for your ecosystem.\n\nThrough this project, you will build a highly performant and reusable middleware layer that sits in front of your HTTP routing framework. You will learn how to balance security requirements with system overhead, ensuring your application remains resilient under heavy load while gracefully communicating restrictions to clients who exceed their allocated capacity.',
      },
      {
        title: 'Throttle Strategies',
        body: 'Compare fixed window, sliding window, and token bucket behavior for API traffic. Choosing the right rate-limiting algorithm drastically changes how your system handles traffic spikes. You will implement and analyze three industry-standard strategies: Fixed Window, Sliding Window Log, and the Token Bucket algorithm, each presenting unique trade-offs regarding memory consumption and accuracy.\n\nYou will deep dive into the engineering nuances of each approach, learning how Fixed Window algorithms suffer from burst traffic at window boundaries, and how the Token Bucket algorithm provides a smoother, token-replenishing alternative that allows for predictable burst capacities. This comparative implementation will give you the intuition needed to select the right algorithm for various API monetization and traffic-shaping goals.',
      },
      {
        title: 'Redis Store',
        body: "Persist counters in Redis with atomic operations and stable key design. Storing rate limit states inside your application's local memory works well for single instances, but breaks down instantly in a horizontally scaled cluster. You will design a distributed state tracking system utilizing Redis as a high-throughput, low-latency shared memory store.\n\nTo prevent race conditions—where concurrent requests from the same user try to update a counter simultaneously—you will implement atomic operations using multi-key transactions, Lua scripting, or atomic increments (`INCR`/`EXPIRE`). You will also design a predictable, namespaces-based key schema (e.g., `rate_limit:user_id:endpoint`) that automatically self-cleans using strict Time-To-Live (TTL) expiration rules.",
      },
      {
        title: 'Distributed Overhead',
        body: "Optimize network round trips and minimize latency penalties introduced by centralized state checks. Introducing a remote store like Redis into your middleware path means every inbound API request now requires an additional network round trip to check rate limits. If not carefully optimized, this architecture can severely degrade your API's overall response time.\n\nYou will explore advanced engineering patterns to mitigate this overhead, such as local caching overlays, batching synchronization, or asynchronous counter flushing. You will learn how to profile your middleware using benchmarking tools to ensure that adding a layer of protection does not inadvertently turn into a performance bottleneck for your legitimate end-users.",
      },
      {
        title: 'Headers',
        body: 'Return limit, remaining, and reset metadata using standard response headers. Clear communication is the cornerstone of a great Developer Experience (DX). When an API client interacts with your server, your middleware should transparently communicate their current quota status by injecting standard IETF rate-limit headers into every HTTP response.\n\nYou will map out and inject fields such as `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset`. When a client runs out of tokens, your middleware must hijack the execution pipeline, abort the controller, and return a clean HTTP `429 Too Many Requests` status code accompanied by a precise `Retry-After` header telling the client exactly when they can resume calling your API.',
      },
      {
        title: 'Custom Overrides',
        body: 'Design a dynamic configuration layer to handle tiered access, administrative whitelists, and sudden blacklists. Not all API clients are created equal; enterprise customers require higher throughput limits compared to free-tier anonymous users, while internal automated scripts might need to bypass limits entirely. You will build an evaluation engine within your middleware to resolve client identities dynamically.\n\nThis system will extract identifiers—such as API keys, JWT claims, or fallback client IP addresses—and cross-reference them against a dynamic configuration map. You will implement mechanisms to instantly block malicious IPs (blacklisting) or grant unlimited access to trusted webhooks (whitelishing) without requiring a full application redeployment or service interruption.',
      },
      {
        title: 'Testing',
        body: 'Cover boundary cases, concurrent requests, and expiration behavior with targeted tests. Validating a rate limiter requires looking beyond standard happy-path testing, as it deals directly with time-sensitive states and high concurrency. You will write automated test suites that simulate rapid burst traffic to verify that your boundaries trigger precisely at the maximum threshold.\n\nYou will also construct concurrent race condition tests using worker threads or asynchronous HTTP simulation blocks to prove that your Redis atomic scripts hold up under pressure. Finally, you will use time-mocking utilities to validate that keys expire cleanly and quotas are refreshed precisely when the window duration elapses, ensuring maximum system reliability.',
      },
    ]),
    accessType: ContentAccessType.FREE,
    status: ContentStatus.PUBLISHED,
    price: 0.0,
    currency: 'IDR',
  },

  // Machine Learning Category (id: 2 -> "550e8400-e29b-41d4-a716-446655440306")
  // Item 06
  {
    id: '550e8400-e29b-41d4-a716-446655440306',
    mentorId: '950e8400-e29b-41d4-a716-446655440003',
    authorId: mockMentorUsers[2].id,
    categoryId: 2,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440215', // Connects to: object-detection.jpg
    title: 'Real-time Object Detection Classifier',
    slug: 'realtime-object-detection-classifier',
    description: 'Train and prune custom convolutional neural network weights for edge deployment runtime targets',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Create an object detection workflow that can train, evaluate, and run inference near real time. Developing production-grade computer vision applications requires moving beyond isolated notebooks and building an end-to-end, automated machine learning pipeline. This project focuses on establishing a robust workflow that can continuously ingest image data, train deep learning models, and deploy them efficiently.\n\nYou will tackle the core challenges of computer vision engineering, including handling large binary datasets, managing long-running training compute jobs, and optimizing complex neural network architectures for low-latency environments. By the end of this milestone, you will have constructed a repeatable MLOps framework capable of turning raw images into highly accurate, real-time bounding box predictions.',
      },
      {
        title: 'Dataset',
        body: "Prepare labeled image data with clear splits, augmentation, and class distribution checks. High-quality data is the foundational pillar of any successful object detection system. You will design a structured data preparation layer that ingests raw images and annotations (such as COCO or YOLO format), validates bounding box coordinates against image boundaries, and enforces strict, deterministic train-validation-test splits.\n\nTo prevent the model from overfitting and to increase its robustness under varying environmental conditions, you will implement advanced data augmentation techniques like mosaic augmentation, color jittering, and random scaling. Furthermore, you will write analytical scripts to detect class imbalance and size distribution anomalies in your bounding boxes, ensuring your model doesn't become biased toward large, frequently occurring objects while ignoring smaller, rare classes.",
      },
      {
        title: 'Data Pipeline Automation',
        body: 'Build version-controlled data pipelines that automate ingestion and preprocessing stages safely. In professional ML workflows, data changes just as frequently as code, meaning manual data patching leads to untraceable model degradation. You will implement a data versioning strategy (using tools like DVC or structured manifest locking) to track the exact state of your image repository for every training run.\n\nYou will optimize the underlying data loaders to prevent CPU bottlenecks from stalling your GPU compute cycles. This involves setting up multi-threaded image decoding, pre-fetching batches, and utilizing optimized binary formats (like TFRecords or serialized tensor tensors) so that your training loop spends its time processing neural weights rather than waiting for slow disk I/O operations.',
      },
      {
        title: 'Training',
        body: 'Train a detection model and track metrics, artifacts, and experiment configuration. You will configure and initiate training for a modern, single-stage object detector (such as YOLO or a lightweight SSD variant) optimized for execution speed. Rather than treating the training loop as a black box, you will hook into intermediate steps using custom callbacks to monitor learning rate schedules, gradient clipping, and loss convergence in real time.\n\nTo ensure absolute reproducibility across your engineering team, you will integrate an experiment tracking platform (like Weights & Biases or MLflow). This setup will automatically log hyperparameter configurations, capture training loss curves (bounding box regression vs. classification losses), and securely archive your model weights (`.pt` or `.ckpt` files) into a centralized artifact registry after every successful run.',
      },
      {
        title: 'Evaluation',
        body: 'Measure precision, recall, mAP, latency, and error cases on held-out samples. Evaluating an object detection model goes far beyond checking simple accuracy percentages. You will implement a comprehensive evaluation suite that calculates mean Average Precision (mAP) at various Intersection over Union (IoU) thresholds, mapping out how precisely your bounding boxes align with ground truth labels.\n\nIn addition to statistical metrics, you will build a diagnostic visualization tool that extracts and plots worst-performing edge cases, such as false positives and false negatives. This allows you to understand whether your model fails due to low illumination, occlusions, or background clutter. Finally, you will establish a benchmarking baseline to measure hardware latency (milliseconds per frame) and memory consumption during evaluation loops.',
      },
      {
        title: 'Model Quantization & Optimization',
        body: 'Convert heavy model checkpoints into optimized runtime formats tailored for fast target hardware acceleration. Standard deep learning weights are saved using 32-bit floating-point precision (FP32), which is often too computationally heavy and memory-intensive for real-time edge processing. You will implement post-training quantization (PTQ) or export routines to transform your model into lightweight formats like ONNX, TensorRT, or TFLite.\n\nYou will experiment with converting weights to 16-bit floating-point (FP16) or 8-bit integer (INT8) precisions, learning how to balance the massive gains in inference speed against potential drops in localization accuracy. This optimization stage ensures that your neural network can leverage dedicated hardware accelerators like GPU Tensor Cores or Edge TPUs effectively.',
      },
      {
        title: 'Deployment',
        body: 'Package an optimized model for edge inference with reproducible runtime setup. The final step of the vision pipeline is encapsulating your optimized model into a predictable, highly portable deployment container. You will build an inference engine wrapper that handles real-time video stream decoding, image resizing, normalization preprocessing, and critical Non-Maximum Suppression (NMS) post-processing to clean up duplicate bounding boxes.\n\nYou will package this entire inference application using Docker, creating lightweight image footprints that isolate system-level dependencies like CUDA, OpenCV, and deep learning runtimes. This guarantees that whether your object detection gateway is running on a high-powered cloud VM or a small, remote edge device like an NVIDIA Jetson, its runtime execution remains entirely deterministic and free from dependency conflicts.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 70000.0,
    currency: 'IDR',
  },
  // Item 07
  {
    id: '550e8400-e29b-41d4-a716-446655440307',
    mentorId: '950e8400-e29b-41d4-a716-446655440003',
    authorId: mockMentorUsers[2].id,
    categoryId: 2,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440216', // Connects to: kafka-analytics.webp
    title: 'Predictive Analytics Model with Kafka',
    slug: 'predictive-analytics-model-kafka',
    description: 'Construct continuous data stream inference servers connecting real-time event topics',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Build a streaming inference pipeline that consumes events and produces low-latency predictions. Traditional batch-based machine learning pipelines are no longer sufficient for modern applications that demand instantaneous decision-making, such as real-time fraud detection, dynamic pricing, and personalized recommendation engines. This project focuses on bridging the gap between stream processing and real-time machine learning deployment.\n\nYou will design an event-driven system that shifts the prediction boundary from passive, on-demand HTTP requests to proactive, continuous stream consumption. By the end of this milestone, you will have constructed a highly resilient and scale-out architecture capable of processing thousands of incoming events per second and emitting predictions with sub-second latency.',
      },
      {
        title: 'Topics',
        body: 'Design Kafka topics, keys, partitions, and retention policies for analytics events. The foundation of any robust streaming architecture lies in its message broker design. You will structure Apache Kafka topics to isolate raw event streams from downstream prediction outputs, establishing clear boundaries for data compliance, security, and access controls.\n\nYou will deep dive into the engineering semantics of Kafka partitioning and message key design, learning how to guarantee strict, in-order event delivery for individual entities (such as a single user or transaction ID). Furthermore, you will configure data retention policies and compaction settings to balance disk space utilization with data recovery capabilities, ensuring your system can safely recover from infrastructure crashes without losing active state records.',
      },
      {
        title: 'Schema Registry',
        body: 'Integrate a centralized schema tracking layer to enforce data serialization standards and guarantee evolutionary backward compatibility. In an event-driven system, unexpected changes to the upstream message payload structure can instantly break downstream machine learning models and corrupt the inference pipeline. To mitigate this operational risk, you will implement a schema management layer using tools like Confluent Schema Registry.\n\nYou will design strict serialization schemas using formats like Apache Avro or Protocol Buffers (Protobuf). By enforcing automated schema validation and strict backward-compatibility rules, you ensure that upstream development teams cannot publish malformed or breaking event payloads, keeping your streaming pipeline stable and predictable throughout application updates.',
      },
      {
        title: 'Stream Processing',
        body: 'Transform incoming messages into model-ready feature payloads with fault tolerance. Raw events from Kafka topics rarely match the exact structural format required by machine learning models. You will build a stateful or stateless stream processing layer (using frameworks like Kafka Streams, Flink, or Faust) to ingest events, clean up missing values, and calculate real-time aggregations.\n\nYou will handle the technical challenges of windowing operations (such as tumbling or sliding time windows) to capture recent behavioral patterns, such as "number of transactions in the last 5 minutes". To ensure high availability, you will implement fault-tolerant state stores that leverage local rocksdb instances backed by Kafka changelog topics, allowing your processing workers to recover their in-memory state instantly during a node failover.',
      },
      {
        title: 'Model Serving',
        body: 'Expose prediction logic behind a stable service boundary with clear response contracts. Once raw streams are transformed into clean feature vectors, they must be processed by the machine learning model. You will encapsulate your trained model weights inside a high-performance inference engine, optimizing the execution path to minimize memory footprints and serialization overhead.\n\nYou will design a clear separation of concerns by decoupling the stream processor from the model executor, evaluating trade-offs between embedding the model directly inside the processing thread vs. calling an external microservice via low-latency gRPC or optimized HTTP/2 boundaries. You will also enforce strict response contracts to guarantee that prediction results—including confidence scores and metadata—are published cleanly back into a dedicated Kafka egress topic for downstream consuming applications.',
      },
      {
        title: 'Backpressure & Scaling',
        body: 'Implement flow control mechanisms and dynamic partition scaling to handle unpredictable traffic spikes without system degradation. Real-world streaming data is highly volatile, with massive bursts occurring during specific events like flash sales or marketing campaigns. If your model inference layer runs slower than the incoming ingestion rate, your consumer workers risk running out of memory or lagging far behind reality.\n\nYou will design a proactive backpressure management system that throttles processing limits based on downstream model performance and worker resource allocation. You will also implement horizontal consumer scaling within a unified consumer group, learning how to dynamically rebalance Kafka partitions across multiple container nodes to distribute the heavy computational workload of neural net inference evenly.',
      },
      {
        title: 'Monitoring',
        body: 'Track lag, throughput, model errors, and prediction quality over time. Maintaining visibility over a stateful streaming pipeline requires an advanced, multi-dimensional monitoring strategy. You will configure metrics collection systems (such as Prometheus and Grafana) to track critical operational indicators, with a heavy emphasis on Consumer Lag—the exact delta between the latest message produced and the last message processed.\n\nIn addition to infrastructure metrics like throughput and memory usage, you will implement a data observability layer to monitor ML-specific degradation. You will track model exception rates, output confidence distribution shifts, and latency percentiles (p95, p99), giving your engineering team the precise telemetry data needed to detect data drift and identify performance bottlenecks before they degrade the core user experience.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 85000.0,
    currency: 'IDR',
  },

  // Internet of Things Category (id: 3 -> "550e8400-e29b-41d4-a716-446655440308")
  // Item 08
  {
    id: '550e8400-e29b-41d4-a716-446655440308',
    mentorId: '950e8400-e29b-41d4-a716-446655440004',
    authorId: mockMentorUsers[3].id,
    categoryId: 3,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440217', // Connects to: solar-inverter-logger.png
    title: 'Solar Inverter Telemetry Logger',
    slug: 'solar-inverter-telemetry-logger',
    description: 'Build a Modbus-to-Wi-Fi gateway monitoring energy metrics and pushing states to cloud registries',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Create a telemetry gateway that reads inverter values and publishes reliable energy metrics. In solar and industrial energy automation, continuous data extraction from physical assets is critical for grid optimization, preventive maintenance, and real-time power distribution analysis.\n\nThrough this project, you will build an edge-focused telemetry ingestion layer that interfaces with heavy-duty power electronics. You will learn to navigate hardware-software communication barriers, design high-efficiency data aggregation pipelines, and guarantee system durability under intermittent network conditions across remote field installations.',
      },
      {
        title: 'Modbus',
        body: 'Implement Modbus polling with register maps, validation, and timeout handling. Industrial solar inverters expose operational diagnostics through the standard Modbus RTU or TCP protocols, requiring precise bitwise manipulation to parse binary payloads. You will construct a robust polling engine that safely maps raw 16-bit register slices into human-readable configuration data.\n\nYou will build strict connection management routines to handle physical hardware noise, signal attenuation, and transient timeouts gracefully. This layer will incorporate automated error checking—such as validating Cyclic Redundancy Check (CRC) bytes and handling Modbus exception responses—ensuring bad packets are discarded before they pollute your analytical pipelines.',
      },
      {
        title: 'Telemetry',
        body: 'Normalize raw readings into timestamped voltage, current, power, and status events. Raw register points like unsigned integers must be scaled, transformed, and calculated into proper floating-point electrical metrics. You will build a deterministic normalization mapper that handles bit-shifting, sign extensions, and multiplier coefficients to yield accurate Voltage (V), Current (A), and Active Power (W) readouts.\n\nYou will bind these normalized values to precise, monotonic hardware timestamps at the exact moment of ingestion rather than when processing happens. This design guarantees accurate chronological logging, allowing upstream systems to evaluate phase synchronization and compute cumulative total energy metrics ($kWh$) cleanly.',
      },
      {
        title: 'Storage',
        body: 'Persist readings locally or remotely with retention and backfill behavior. Because edge gateways are frequently deployed in environments with unstable cellular or satellite networks, your system cannot rely entirely on cloud availability. You will implement a high-efficiency local Time-Series Database (TSDB) store, like SQLite or embedded rocksdb, to preserve historical continuity during internet blackouts.\n\nYou will design an automated log-rotation and retention manager to prevent edge storage drives from filling up. Furthermore, you will build an asynchronous data-backfill engine that detects when network connectivity is fully restored, gracefully streaming queued historical records back to a centralized cloud warehouse without overwhelming communication bandwidth.',
      },
      {
        title: 'Alerts',
        body: 'Detect abnormal states and emit alerts for connectivity or power anomalies. Guarding physical hardware infrastructure requires rapid, local anomaly evaluation to trigger immediate safety alerts. You will implement an in-memory sliding window analysis loop to check incoming telemetry fields against strict operating thresholds, such as over-voltage limits, thermal boundaries, or unexpected frequency drops.\n\nYou will also implement logical rules to detect silent hardware failures, such as spotting flatlining data signals or calculating the complete loss of Modbus connection frames. The alerting system will instantly emit standardized alarm packets to external paging networks or MQTT emergency channels while enforcing smart alarm de-duplication rules to prevent alert storms.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 75000.0,
    currency: 'IDR',
  },
  // Item 09
  {
    id: '550e8400-e29b-41d4-a716-446655440309',
    mentorId: '950e8400-e29b-41d4-a716-446655440004',
    authorId: mockMentorUsers[3].id,
    categoryId: 3,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440218', // Connects to: secure-esp32.webp
    title: 'Secure Cryptographic ESP32 Authenticator',
    slug: 'secure-esp32-authenticator',
    description: 'Program secure hardware root-of-trust token storage configurations using ESP32 hardware security elements',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Build an ESP32 authenticator that protects secrets and validates device identity. In the Internet of Things (IoT) ecosystem, physical security is often the weakest link, as devices deployed in the field are highly susceptible to physical tampering, side-channel attacks, and reverse engineering.\n\nThrough this project, you will build a hardware-anchored authentication module using the ESP32 microcontroller. You will learn how to transform consumer-grade silicon into a secure cryptographic node capable of guarding sensitive application credentials, securing communication channels, and serving as an unforgeable root of trust for cloud-connected environments.',
      },
      {
        title: 'Secure Boot',
        body: "Configure boot verification so only trusted firmware can run on the device. Physical access to an unsecured microcontroller allows attackers to flash malicious code that can leak secrets or hijack connected networks. You will configure the ESP32 Secure Boot mechanism (V2) to build a multi-stage chain of trust, locking down the chip bootloader against unauthorized alterations.\n\nYou will manage the creation of asymmetric signing keys (RSA-3072 or ECDSA) to sign firmware binaries before compilation. You will program the hardware to burn public key hashes into the chip's one-time programmable (eFuse) blocks, ensuring that the hardware permanently rejects any executable binary that lacks a matching, verified digital signature.",
      },
      {
        title: 'Key Storage',
        body: "Store cryptographic material using hardware-backed protection where available. Storing plaintext encryption keys in standard flash memory leaves them exposed to memory extraction tools or firmware dumping techniques. You will utilize the ESP32's hardware Flash Encryption module to scramble the entire external SPI flash payload transparently.\n\nYou will configure the internal cryptographic hardware accelerator to manage system keys using an AES key generated randomly by the chip's hardware True Random Number Generator (TRNG) during factory initialization. This approach isolates the root keys completely within the silicon block, ensuring that even if an attacker desolders the flash chip from the PCB, the extracted data remains completely unreadable.",
      },
      {
        title: 'Attestation',
        body: 'Implement a challenge-response flow that proves device authenticity to a server. To prevent clone devices or rogue emulators from accessing your backend infrastructure, the server must dynamically verify the physical authenticity of the hardware module. You will implement a cryptographically secure challenge-response remote attestation protocol over HTTPS or MQTT.\n\nThe server will emit a unique, time-bounded cryptographic nonce to the ESP32 instance. The device must then ingest this nonce, sign it internally using its hardware-protected private identity key, and return the signature payload along with its hardware manufacturing certificate for server-side validation before receiving access tokens.',
      },
      {
        title: 'Deployment',
        body: 'Document provisioning, firmware update, and recovery steps for field installation. A secure device is only useful if it can be safely initialized, deployed, and updated at scale without creating systemic security loopholes. You will establish a secure factory provisioning workflow that handles burning eFuses, generating unique device serials, and injecting unique certificates safely.\n\nYou will also implement an encrypted Over-The-Air (OTA) firmware update mechanism that validates candidate binary signatures before writing them to the passive flash partition. This operational workflow will include safe rollback guard rails, ensuring that if a newly deployed firmware block crashes or fails verification checks, the ESP32 automatically falls back to the previous known-good executable state.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 90000.0,
    currency: 'IDR',
  },

  // Home Automation Category (id: 4 -> "550e8400-e29b-41d4-a716-446655440310")
  // Item 10
  {
    id: '550e8400-e29b-41d4-a716-446655440310',
    mentorId: '950e8400-e29b-41d4-a716-446655440005',
    authorId: mockMentorUsers[4].id,
    categoryId: 4,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440219', // Connects to: smart-thermostart.jpg
    title: 'Smart Thermostat Controller Core',
    slug: 'smart-thermostat-controller-core',
    description: 'Develop local closed-loop dynamic state relays syncing with private MQTT brokers directly',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Implement a thermostat controller that reads local state and adjusts heating or cooling behavior. Building climate control systems requires a deep understanding of hardware abstraction, precise environment sensing, and real-time decision-making engines to bridge physical environments with digital logical structures.\n\nThrough this project, you will develop an embedded climate controller runtime. You will learn to integrate raw environmental data streams, design stabilization algorithms to handle real-world physical properties, and expose secure IoT interfaces to allow seamless remote monitoring and remote control operations.',
      },
      {
        title: 'Sensors',
        body: 'Collect temperature, humidity, and relay state with calibration and validation. Embedded environmental sensors are prone to electrical noise, placement heating, and physical inaccuracies that can skew temperature readings. You will write robust driver interfaces (such as I2C or SPI protocols) to poll environmental data at precise, deterministic intervals.\n\nYou will implement digital filtering techniques, such as moving average or exponential smoothing filters, to clean up high-frequency sensor jitter. Additionally, you will build a calibration layer to apply linear offsets ($y = mx + c$) and create strict range validation checks to instantly detect and flag disconnected or malfunctioning sensor hardware before the data reaches the control logic.',
      },
      {
        title: 'Control Loop',
        body: 'Design a control loop that avoids rapid switching while maintaining target comfort. Directly toggling a high-voltage compressor or heater the exact millisecond temperature crosses a threshold causes short-cycling, which destroys physical relays and HVAC hardware. You will implement a professional bang-bang controller embedded with dynamic hysteresis boundaries.\n\nThis control loop will enforce strict anti-short-cycle timers and minimum-run-time constraints to guarantee structural hardware protection. You will also explore advanced closed-loop options, analyzing how integrating a Proportional-Integral-Derivative (PID) algorithm can smooth out temperature oscillations and optimize energy consumption compared to basic threshold switching.',
      },
      {
        title: 'MQTT',
        body: 'Publish state and receive commands through private MQTT topics. A modern smart thermostat must communicate its state reliably to broader home automation systems or cloud analytics dashboards. You will implement a lightweight, event-driven MQTT client capable of managing persistent TCP connections and executing graceful reconnection routines over unstable Wi-Fi.\n\nYou will structure a clean, semantic JSON topic hierarchy (e.g., `devices/id/telemetry` and `devices/id/commands`) to isolate telemetry publishing from incoming setpoint updates. You will configure strict Quality of Service (QoS) levels and set up an explicit Last Will and Testament (LWT) payload to ensure the central broker instantly alerts the network if the physical thermostat goes offline abruptly.',
      },
      {
        title: 'Safety',
        body: 'Add fallback modes, bounds checks, and watchdog handling for unsafe states. When dealing with physical heating elements, software hangs or network lockups can pose significant real-world safety hazards or freeze infrastructure. You will implement an independent hardware Watchdog Timer (WDT) that triggers a full system reset if the main application loop freezes or becomes non-responsive.\n\nYou will design an immutable, hardware-level fallback mode that takes over if sensors fail completely, forcing all heating and cooling relays into a guaranteed safe, open state. Finally, you will write defensive upper and lower bounds checks directly into the variable parsing routines to prevent remote attackers or overflow glitches from setting extreme, dangerous temperature thresholds.',
      },
    ]),
    accessType: ContentAccessType.FREE,
    status: ContentStatus.DRAFT,
    price: 0.0,
    currency: 'IDR',
  },
  // Item 11
  {
    id: '550e8400-e29b-41d4-a716-446655440311',
    mentorId: '950e8400-e29b-41d4-a716-446655440005',
    authorId: mockMentorUsers[4].id,
    categoryId: 4,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440220', // Connects to: centralized-monitoring-dashboard.jpg
    title: 'Centralized Domestic Access Matrix Dashboard',
    slug: 'domestic-access-matrix-dashboard',
    description: 'Architect high-performance web dashboard consoles handling custom dynamic smart locks and security relays',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Build a domestic access dashboard for monitoring locks, relays, and security state in one place. Managing modern home security infrastructure requires consolidating isolated hardware signals—ranging from smart deadbolts to magnetic relay contacts—into a unified, low-latency operator interface.\n\nThrough this project, you will construct a centralized access management dashboard tailored for residential and commercial property security operations. You will focus on orchestrating complex state updates, ensuring high-concurrency data rendering, and providing operators with real-time operational visibility over every entry point across the physical infrastructure.',
      },
      {
        title: 'Panels',
        body: 'Create focused panels for device status, access events, and administrative actions. A security dashboard must present critical information rapidly without causing cognitive overload during critical security incidents. You will design a modular user interface split into specialized, high-performance monitoring components.\n\nThe status panel will utilize efficient polling or persistent data streams to display live hardware states, while the events panel will render a high-throughput, chronological feed of access logs. You will optimize rendering routines (such as virtualized lists or component memoization) to ensure that rapid incoming state updates do not freeze the browser or degrade user responsiveness.',
      },
      {
        title: 'Authentication',
        body: 'Protect dashboard operations with role-aware authentication and session checks. Because this control plane interfaces directly with physical door locks and building entry relays, implementing ironclad access control is paramount. You will implement a secure authentication layer using JSON Web Tokens (JWT) or HTTP-only session cookies.\n\nYou will build a strict Role-Based Access Control (RBAC) framework to differentiate between basic users, who can only view states, and administrators, who possess hardware control privileges. The system will incorporate continuous session validity checks, automatic token rotation, and rapid session revocation capabilities to neutralize compromised accounts instantly.',
      },
      {
        title: 'Controls',
        body: "Send lock, unlock, and relay commands with confirmations and audit records. Triggering physical changes in the real world demands highly deterministic action confirmation patterns to prevent accidental activations. You will design an optimistic UI pattern or explicit loading states that wait for real-time hardware acknowledgement before updating toggle switch indicators.\n\nEvery administrative command sent from the dashboard will pass through an automated backend auditing interceptor. This interceptor will generate immutable audit logs containing the operator's user ID, target device ID, action type, IP address, and server response metadata, creating a clear chain of custody that cannot be altered or deleted by standard system users.",
      },
      {
        title: 'Analytics',
        body: 'Summarize access patterns, device health, and unusual activity for operators. Beyond real-time monitoring, a security command plane must provide intelligence regarding long-term hardware operational health and environmental anomalies. You will write data aggregation layers to compute daily access distributions, peak operational hours, and historical lock usage.\n\nYou will implement baseline behavioral tracking to flag potential security anomalies, such as multiple failed access attempts on a specific door or unexpected relay activations during off-hours. These summaries will be visualized through optimized charting libraries, allowing property managers to quickly identify battery drain issues, structural hardware wear, or unusual activity patterns.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 125000.0,
    currency: 'IDR',
  },
  // Item 12
  {
    id: '550e8400-e29b-41d4-a716-446655440312',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440221',
    title: 'GraphQL Subscriptions Scaling Layer',
    slug: 'graphql-subscriptions-scaling',
    description: 'Implement explicit Redis orchestration mechanics to synchronize stateless schema clusters',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Scale real-time telemetry pipelines via robust pub-sub transport boundaries. While GraphQL mutations and queries follow a standard, short-lived HTTP request-response cycle, subscriptions establish persistent, stateful WebSocket connections between the client and server. Managing thousands of these concurrent open sockets on a single server node quickly exhausts memory limits and maxes out available file descriptors.\n\nThrough this project, you will bridge the gap between application-level GraphQL design and high-performance distributed systems. You will learn how to transition from local in-memory event emitters to an external, horizontally scalable message architecture. By the end of this milestone, you will have constructed a resilient orchestration layer capable of broadcasting high-throughput data streams across an elastic cluster without dropping messages.',
      },
      {
        title: 'Pub-Sub Architecture',
        body: 'Integrate an external Redis Pub/Sub adapter to decouple GraphQL execution engines from active WebSocket sessions. When a cluster scales horizontally, an event triggered by a user mutation on Server A will naturally fail to reach subscribers connected to Server B. To resolve this synchronization bottleneck, you will replace the default application-level event bus with a unified Redis abstraction layer.\n\nYou will deep dive into the engineering semantics of Redis channels and message payload serialization, ensuring minimal latency overhead during packet distribution. You will configure your GraphQL subscription resolvers to subscribe directly to these external Redis backends, transforming your stateless application instances into a highly coordinated real-time distribution cluster.',
      },
      {
        title: 'Connection Lifecycle & Presence',
        body: 'Manage high-concurrency connection states, transport handshakes, and ghost session cleanups across the cluster. Establishing a reliable real-time layer requires strict control over how connections are initialized and discarded. You will implement robust WebSocket handshake interceptors to validate user authentication tokens prior to upgrading the protocols, preventing anonymous resource exploitation.\n\nYou will also construct automated heartbeat tracking patterns—utilizing persistent ping/pong frames—to actively discover silent network drops and stale client interfaces. When a disconnection occurs, your gateway will instantly clean up local internal event listeners and update global Redis presence hashes, protecting your infrastructure from memory leaks and ghost subscription sessions.',
      },
      {
        title: 'Query Optimization & Filtering',
        body: 'Implement server-side filtering mechanisms to minimize payload overhead and protect clients from over-fetching data. Broadcasting raw, unfiltered data frames to every active socket results in massive network egress costs and degrades client-side application performance. You will build dynamic, arguments-aware filter hooks into your GraphQL subscription schema to validate message relevance before delivery.\n\nThese filters will evaluate incoming event payloads against specific parameters provided by the client during their initial subscription request (e.g., matching a specific device ID or severity threshold). By computing these evaluation rules directly within the server runtime, you ensure that network frames are only pushed to legitimate, interested subscribers, drastically optimizing overall system throughput.',
      },
      {
        title: 'Backpressure & Scaling Guardrails',
        body: "Design strict rate limits, message buffering, and execution queue parameters to shield workers from high-volume spikes. Real-time telemetry clusters are highly vulnerable to sudden event storms that can easily overwhelm the internal event-loop execution queue of your GraphQL engine. You will design proactive backpressure handling within your subscription transport layer to throttle message dispatching velocities.\n\nYou will build internal memory buffers and chunking mechanisms to safely queue updates when a client's network connection experiences temporary head-of-line blocking. By establishing upper thresholds on queue sizes and enforcing strict payload size limitations, you prevent slow network clients from destabilizing the memory pool of your core subscription gateways.",
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 99000.0,
    currency: 'IDR',
  },
  // Item 13
  {
    id: '550e8400-e29b-41d4-a716-446655440313',
    mentorId: '950e8400-e29b-41d4-a716-446655440002',
    authorId: mockMentorUsers[1].id,
    categoryId: 2,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440222',
    title: 'Distributed Hyperparameter Search Grid',
    slug: 'distributed-hyperparameter-search-grid',
    description: 'Coordinate standalone edge execution tasks returning neural network training weight summaries',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Optimize deep learning convergence rates across distributed nodes. Finding the absolute best combination of hyperparameters—such as learning rates, batch sizes, and network architectures—is one of the most computationally expensive phases of machine learning engineering. Running these experiments sequentially on a single machine stalls development pipelines and underutilizes cloud capabilities.\n\nThrough this project, you will build a distributed hyperparameter tuning coordinator from scratch. You will learn how to orchestrate a cluster of stateless worker nodes, map out complex search spaces, and aggregate experimental outputs across different physical boundaries. By the end of this milestone, you will have constructed a resilient grid engine capable of training dozens of model variants simultaneously, dramatically accelerating deep learning convergence cycles.',
      },
      {
        title: 'Search Strategies',
        body: 'Implement grid search, random search, and early-stopping algorithms to explore the hyperparameter space efficiently. Broad search spaces contain millions of potential parameter permutations, making exhaustive evaluation mathematically impractical. You will implement deterministic grid search and stochastic random search algorithms to generate diverse parameter combinations systematically.\n\nTo save expensive GPU and CPU compute cycles, you will build advanced early-stopping policies such as the Median Stopping Rule or Hyperband. Your coordination engine will evaluate intermediate validation losses from active workers at regular epoch intervals; if a specific parameter trial performs significantly worse than the historical median running trials, the coordinator will instantly kill the worker task, shifting resources to more promising configurations.',
      },
      {
        title: 'Task Orchestration',
        body: 'Design a resilient master-worker scheduling architecture with atomic task distribution and stateless execution. You will build a centralized coordinator that tracks the global state of the search grid, maintains a queue of pending hyperparameter trials, and dispatches them to available worker nodes. This architecture requires a robust connection layer to handle network partitions and worker node crashes without corrupting the entire grid experiment.\n\nYou will implement a leasing mechanism to ensure that when a worker claims a specific trial configuration, that trial is marked as active and hidden from other nodes. If a worker stops reporting heartbeat signals mid-training, the coordinator will automatically revoke the lease and re-queue the trial parameter set, ensuring 100% completion reliability even in unstable spot-instance environments.',
      },
      {
        title: 'Artifact & Weight Aggregation',
        body: "Collect, serialize, and store cross-node training summaries, validation metrics, and model checkpoints safely. As worker nodes complete their assigned hyperparameter trials, they generate substantial amounts of metadata, including training loss arrays, precision-recall logs, and heavy binary model weight files. You will design a structured serialization contract to stream these results back to a centralized registry.\n\nYou will build an asynchronous ingestion pipeline that handles concurrent worker payloads without blocking the coordinator's main scheduling loop. This layer will write numerical performance metrics into a central datastore for comparative analysis while offloading heavy binary checkpoints (`.bin` or `.safetensors` files) to an object storage layer using structured, easily queryable path naming conventions (e.g., `experiments/trial_id/weights.bin`).",
      },
      {
        title: 'Analytics & Visualization',
        body: 'Expose comprehensive multi-dimensional data models to evaluate parameter importance and convergence behaviors. The value of a hyperparameter search grid depends heavily on how clearly engineers can interpret the results. You will build an aggregation layer that structures raw multi-node experiment histories into relational records ready for multi-dimensional analysis.\n\nYou will implement calculations for tracking hyperparameter importance distributions and coordinate parallel coordinates data models. This telemetry allows engineers to instantly isolate exactly which parameters—such as an aggressive weight decay or a specific activation function—correlate highest with top-tier model convergence, turning chaotic distributed metrics into actionable machine learning insights.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 145000.0,
    currency: 'IDR',
  },
  // Item 14
  {
    id: '550e8400-e29b-41d4-a716-446655440314',
    mentorId: '950e8400-e29b-41d4-a716-446655440003',
    authorId: mockMentorUsers[2].id,
    categoryId: 3,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440223',
    title: 'Industrial Modbus TCP Protocol Bridge',
    slug: 'industrial-modbus-tcp-bridge',
    description: 'Parse low-level binary data packets from field sensors into secure JSON streaming pipes',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Construct deterministic transactional byte stream mapping strategies safely. In industrial automation and SCADA ecosystems, legacy operational technology (OT) reliance on bare binary networking protocols creates a massive barrier for modern cloud and analytics ingestion layers. Bridge applications solve this by acting as a highly deterministic translator between deterministic field buses and flexible enterprise data networks.\n\nThrough this project, you will build a production-grade, asynchronous protocol bridge that interfaces with Modbus TCP server devices. You will learn how to manage low-level TCP sockets, orchestrate concurrent connection pooling, and implement strict memory safety boundaries to continuously convert volatile raw byte arrays into structured, validated JSON data payloads in real time.',
      },
      {
        title: 'Frame Parsing & Bit Extraction',
        body: 'Deconstruct raw TCP Application Protocol (MBAP) headers and Protocol Data Unit (PDU) binary payloads. Modbus TCP encapsulates data within specialized binary packets containing transaction identifiers, protocol flags, length indicators, unit IDs, and explicit function codes. You will implement custom buffer parsers to split incoming TCP stream packets exactly at message boundaries.\n\nYou will master low-level bitwise operations—such as bit shifting, byte-swapping to correct Big-Endian network byte order anomalies, and applying scale-factor arithmetic. This ensures that raw hexadecimal blocks representing discrete coils, holding registers, or inputs are accurately unpacked into native integer or floating-point application variables without risking data corruption.',
      },
      {
        title: 'Transaction Manager & Concurrency',
        body: 'Orchestrate an asynchronous request-response pipeline matching asynchronous TCP packets to distinct protocol queries. Modbus TCP operates strictly on a synchronous master-slave model over stateful TCP sockets, meaning that multiplexing multiple concurrent data queries down a single network connection can easily jumble packet ordering if not controlled.\n\nYou will design an internal transaction registry utilizing unique 16-bit Transaction IDs attached to the MBAP header. By mapping outbound command promises to these transaction markers inside an event-driven concurrency loop, your bridge will safely process interleaved responses, enforce strict per-request timeouts, and isolate slow field hardware from blocking the main execution path.',
      },
      {
        title: 'JSON Stream Mapping & Validation',
        body: 'Normalize parsed register states into strongly-typed JSON records backed by structural data contract validations. Once raw bytes are transformed into native values, they must be converted into standardized JSON telemetry schemas containing explicit variable keys, unit attributes, and device metadata namespaces.\n\nYou will build runtime schema validators into the egress stream boundary to guard against abnormal register states or transient floating-point outliers. The bridge will automatically attach accurate system timestamps at the exact instant the TCP packet is digested, framing each metric within an immutable JSON structure that is instantly ready for ingestion by downstream message brokers like Kafka or MQTT.',
      },
      {
        title: 'Fault Isolation & Error Recovery',
        body: 'Implement industrial-grade connection retry policies, circuit breakers, and explicit Modbus exception decoding. Industrial field networks are highly prone to physical line noise, electromagnetic interference, and temporary hardware blackouts. Your bridge must handle these connection dropouts gracefully without leaking memory or crashing the container runtime.\n\nYou will implement a robust exception handling layer that parses explicit Modbus exception frames (such as illegal function codes or illegal data addresses) into actionable application-level alerts. Additionally, you will integrate an exponential backoff connection manager equipped with active TCP keep-alive checks to automatically rebuild socket pipelines the moment a remote PLC or gateway becomes reachable again.',
      },
    ]),
    accessType: ContentAccessType.FREE,
    status: ContentStatus.PUBLISHED,
    price: 0.0,
    currency: 'IDR',
  },
  // Item 15
  {
    id: '550e8400-e29b-41d4-a716-446655440315',
    mentorId: '950e8400-e29b-41d4-a716-446655440004',
    authorId: mockMentorUsers[3].id,
    categoryId: 4,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440224',
    title: 'RS485 HVAC Mesh Network Controller',
    slug: 'rs485-hvac-mesh-controller',
    description: 'Build a non-volatile relay driver system interacting with home automation backbones locally',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Manage complex hardware thermal profiles through automated packet boundaries. Industrial and domestic climate infrastructure often depends on distributed HVAC units that must coordinate operations to balance thermal loads, optimize power grids, and maintain strict environmental targets. Communicating across these spread-out hardware nodes requires moving away from fragile point-to-point wiring toward resilient, low-level serial mesh routing systems.\n\nThrough this project, you will develop an embedded mesh controller runtime designed to operate over physical RS485 differential serial buses. You will learn how to interface application-layer climate commands with bare silicon transceivers, design robust local packet framing layers, and manage non-volatile hardware state drivers that safely survive power drops without resetting system configurations.',
      },
      {
        title: 'RS485 Physical Layer & Transceiver Control',
        body: "Manage half-duplex serial communication lines by orchestrating explicit Driver Enable (DE) and Receiver Enable (RE) hardware pins. Unlike full-duplex systems where transmission and reception happen on independent channels, RS485 relies on a shared two-wire differential bus. This half-duplex architecture means that if two nodes attempt to drive the bus lines simultaneously, a physical collision occurs, corrupting the electrical signals.\n\nYou will write precision driver routines to switch your microcontroller's transceiver pins into transmit mode immediately before sending a packet, and drop back into receive mode the exact microsecond the last stop bit clears the UART internal shift register. You will calculate transmission propagation delays based on different baud rates, ensuring your timing boundaries prevent signal reflections and wire contention across long cable runs.",
      },
      {
        title: 'Packet Framing & Network Mesh Routing',
        body: 'Design a deterministic binary packet wrapper containing explicit routing nodes, payload types, and error check fields. To transmit complex thermal parameters and relay commands across a multi-node mesh structure, you must encapsulate raw numbers within structured data frames. You will implement custom frame formats bounded by unique Start-of-Frame (SOF) and End-of-Frame (EOF) magic bytes.\n\nEach packet will contain source and destination address bytes, a function descriptor, data payloads, and an 8-bit or 16-bit Cyclic Redundancy Check (CRC) checksum. You will implement a software routing matrix allowing nodes to act as repeater stations, parsing incoming packets and forward-propagating them along the RS485 chain if the destination identifier points to a remote HVAC unit further down the network segment.',
      },
      {
        title: 'Thermal Profile Management & State Control',
        body: "Build a non-volatile state machine that translates incoming network mesh packets into real-world relay adjustments safely. Receiving commands over a network is only half the battle; the controller must map these instructions to physical heating, ventilation, and cooling stages. You will design a structured state machine that monitors ambient temperatures against configured thermal profiles.\n\nTo safeguard heavy hardware components—such as expensive multi-stage AC compressors—your logic will strictly enforce physical runtime boundaries, including minimum cycle runtimes, compressor anti-short timers, and inter-stage delays. These state profiles and active setpoints will be mirrored to the microcontroller's non-volatile EEPROM or flash storage sectors using wear-leveling algorithms, guaranteeing that if the building experiences a sudden power blackout, the controller reboots instantly back into its exact pre-crash operational state.",
      },
      {
        title: 'Fault Tolerant Collision Avoidance',
        body: 'Implement asynchronous listen-before-talk (LBT) mechanisms and randomized exponential backoffs to mitigate bus collisions. Because nodes in an HVAC mesh function autonomously, multiple controllers may independently decide to broadcast thermal status alerts or relay state modifications at the same time. Without coordination, this behavior degrades network throughput via packet collisions.\n\nYou will build a Carrier-Sense Multiple Access (CSMA) layer tailored for serial environments. Before initiating a transmission, your controller will sample the RS485 rx line to verify the bus is completely idle. If data activity is detected, the controller will execute an asynchronous backoff algorithm, multiplying a base delay timeout by a pseudo-random scalar to spread out subsequent retry attempts and prevent recursive network lockups.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 88000.0,
    currency: 'IDR',
  },
  // Item 16
  {
    id: '550e8400-e29b-41d4-a716-446655440316',
    mentorId: '950e8400-e29b-41d4-a716-446655440005',
    authorId: mockMentorUsers[4].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440225',
    title: 'Redis Distributed Lock Manager Core',
    slug: 'redis-distributed-lock-manager',
    description: 'Implement redundant semaphore orchestration mechanics ensuring strict isolation across race conditions',
    ...createProjectScope([
      {
        title: 'Overview',
        body: "Build an explicit resource locking engine using script execution layers safely. In distributed cloud environments, multiple independent application nodes often need to modify a single, non-atomic shared resource—such as adjusting inventory counts, updating a user's balance, or generating unique serial invoices. Without an external synchronization barrier, race conditions inevitably trigger severe data corruption and state inconsistencies.\n\nThrough this project, you will build a robust, production-grade Distributed Lock Manager (DLM) using Redis. You will move past naive locking patterns to design an enterprise-ready concurrency engine. By the end of this milestone, you will understand how to orchestrate strict resource mutual exclusion safely across independent microservices while preventing system-wide deadlocks.",
      },
      {
        title: 'Atomic Mutex & Key Design',
        body: 'Implement single-node mutual exclusion using atomic string operations and strict unique token identifier generation. The core requirement of a distributed lock is guaranteeing that exactly one worker can acquire ownership of a resource at any given moment. You will implement this behavior by utilizing the Redis `SET` command accompanied by the `NX` (Set if Not Exists) and `PX` (Expire in milliseconds) parameters.\n\nTo prevent the critical flaw of a worker accidentally releasing a lock that has already expired and been acquired by another node, you will generate a cryptographically secure, unique token (such as a UUID) for every lock acquisition request. This token acts as a digital ownership signature, ensuring your lock manager validates that the caller executing the release operation is the legitimate holder of that specific resource lease.',
      },
      {
        title: 'Lua Script Injection',
        body: "Design atomic verification and release pathways using embedded server-side Lua scripts. Releasing a lock requires a multi-step evaluation: first, checking if the key exists; second, verifying that the value matches the caller's unique token; and third, deleting the key if the validation succeeds. If these steps are executed as separate network commands, a context switch could happen mid-execution, causing a race condition.\n\nYou will solve this fundamental synchronization challenge by writing and embedding atomic Lua scripts that execute directly inside the single-threaded Redis kernel. This ensures that the check-and-delete routine runs as a single, uninterrupted transaction block. You will optimize execution speed by pre-loading these scripts into the Redis cache using SHA-1 script evaluation commands (`EVALSHA`), minimizing network overhead per lock release operation.",
      },
      {
        title: 'Lock Renewal & Watchdog',
        body: 'Implement a background auto-renewal loop to extend lock lifetimes during long-running application tasks. Setting a lock timeout (TTL) is necessary to prevent deadlocks if a worker crashes, but choosing the right duration is difficult; if a database query or external API call runs slower than expected, the lock might expire prematurely, allowing a concurrent worker to enter the critical section.\n\nYou will construct an asynchronous "watchdog" or heartbeat routine within your lock manager library. Once a lock is acquired successfully, this background task will spawn and automatically poll Redis at regular intervals (e.g., at one-third of the lock TTL duration) to extend the lease expiration window. If the worker thread crashes or freezes entirely, the watchdog loop terminates, allowing the lock to naturally expire and free the blocked resource pipeline.',
      },
      {
        title: 'Fencing Tokens & Out-of-Order Mitigation',
        body: 'Incorporate monotonic fencing tokens to protect downstream databases from delayed or slow-running worker execution. Even with an optimal watchdog mechanism, severe network pauses, garbage collection freezes, or hypervisor stalls can stop a worker long enough for its lock to expire globally before it finishes executing internal database updates.\n\nYou will build a fencing token pattern to guard long-running transactional writes against these out-of-order execution anomalies. Your lock manager will generate an increasing, monotonic sequence number along with every successful lock acquisition. Downstream resource stores will cross-reference this token against a local tracking registry, automatically rejecting any incoming write operation that contains an older or out-of-date fencing token value.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 85000.0,
    currency: 'IDR',
  },
  // Item 17
  {
    id: '550e8400-e29b-41d4-a716-446655440317',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 2,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440226',
    title: 'Time-Series Financial Forecasting Engine',
    slug: 'timeseries-financial-forecasting',
    description: 'Construct recurrent regression networks predicting rolling margin analytics from streaming transaction feeds',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Develop deterministic tensor compilation blocks modeling market behavior. Quantitative financial systems rely heavily on the ability to extract predictive signals from high-velocity data streams. Moving from static, historical batch evaluations to real-time rolling margin forecasts requires a specialized pipeline that tightly couples financial domain logic with optimized deep learning architectures.\n\nThrough this project, you will construct an end-to-end time-series forecasting framework designed to ingest continuous transaction feeds. You will learn how to handle asynchronous data streams, transform volatile pricing events into stationary mathematical inputs, and orchestrate recurrent regression models to output highly accurate, time-bounded market forecasts under tight latency limits.',
      },
      {
        title: 'Feature Engineering & Stationarity',
        body: 'Transform raw, non-stationary transactional metrics into mathematical representations optimized for neural network stability. Raw financial data—such as absolute stock prices, currency values, or gross transaction amounts—is inherently non-stationary, meaning its mean and variance drift constantly over time. Feeding raw, trending prices directly into a recurrent network causes gradient saturation and catastrophic prediction failures.\n\nYou will build a deterministic preprocessing pipeline to convert raw transactions into stationary fractional log returns and rolling volatility metrics. You will implement sliding window feature aggregates, such as Exponential Moving Averages (EMA), Relative Strength Indicators (RSI), and rolling variance blocks. These features will be packed into strongly-typed tensor inputs, ensuring your input variables are normalized and scale-invariant before reaching the matrix multiplication layers.',
      },
      {
        title: 'Recurrent Model Architecture',
        body: 'Construct and compile deep recurrent networks utilizing LSTM or GRU cells tailored for sequence regression tasks. Standard feed-forward networks treat incoming samples independently, making them completely blind to sequential structures and temporal dependencies. You will implement a deep recurrent neural network using Long Short-Term Memory (LSTM) or Gated Recurrent Unit (GRU) gates to map complex, historical market patterns.\n\nYou will compile these neural architectures using optimized deep learning engines (like PyTorch or TensorFlow/XLA), explicitly defining tensor dimensions ($Batch, TimeStep, Feature$). You will configure custom regression loss boundaries—such as Mean Squared Error ($MSE$) combined with Directional Accuracy penalties—forcing the network to optimize not just for absolute margin values, but also for predicting the correct directional vector of market shifts.',
      },
      {
        title: 'Streaming Inference Pipeline',
        body: 'Integrate real-time stream ingestion with tensor execution blocks to calculate rolling margin analytics with minimal latency. A financial forecasting engine is only as valuable as its speed; predictions delivered after a market window closes are useless. You will build an in-memory streaming gateway that buffers incoming transaction packets into rolling temporal queues matching the exact historical window depth required by your model.\n\nYou will optimize the inference execution loop to prevent thread blocking, utilizing model evaluation workers that execute predictions asynchronously. This layer will consume messages from live event buses, pass the structured sliding-window tensors through the compiled model checkpoint, and instantly broadcast the outputting rolling margin forecasts back into downstream trading or risk management pipelines within sub-second thresholds.',
      },
      {
        title: 'Backtesting & Drift Detection',
        body: 'Implement a rigorous historical backtesting matrix and automated telemetry to flag model degradation over time. Financial markets are highly volatile systems subject to sudden structural breaks, regime shifts, and unexpected black swan events that cause model features to drift from their training baselines. You will build a simulated backtesting engine that replays historical market crashes to validate model robustness.\n\nYou will also implement data drift trackers within your live production pipeline, continuously monitoring statistical distributions of incoming features against the original baseline training matrices using metrics like the Population Stability Index (PSI). If the incoming transaction behavior shifts significantly outside normal bounds or prediction errors spike beyond a strict threshold, the engine will trigger automated alerts to isolate the model and queue a rolling hyperparameter retraining sequence.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 160000.0,
    currency: 'IDR',
  },
  // Item 18
  {
    id: '550e8400-e29b-41d4-a716-446655440318',
    mentorId: '950e8400-e29b-41d4-a716-446655440002',
    authorId: mockMentorUsers[1].id,
    categoryId: 3,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440227',
    title: 'CAN Bus Automotive Diagnostic Logger',
    slug: 'can-bus-automotive-logger',
    description: 'Write structural controller interfaces capturing real-time telemetry frames over vehicle internal lines',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Filter hexadecimal message streams avoiding buffer overflow errors. Controller Area Network (CAN) networks form the critical backbone of modern automotive electronics, connecting engine control units (ECUs), transmission modules, and sensory clusters across a shared, high-speed broadcast bus. Capturing this continuous stream of data demands specialized real-time interfaces capable of parsing raw binary payloads under microsecond constraints.\n\nThrough this project, you will build an embedded diagnostic logging engine that interfaces directly with automotive hardware layers. You will learn how to parse raw hexadecimal packets, configure hardware-level filtering matrices, and design resilient circular memory ring buffers. By the end of this milestone, you will possess a deep understanding of standard vehicle protocols and the skills needed to isolate high-velocity telemetry without dropping frames.',
      },
      {
        title: 'CAN Controller Interface & Bit Timing',
        body: 'Configure low-level peripheral drivers and establish precise bit-timing parameters for asynchronous automotive lines. Unlike standard desktop serial links, a CAN controller handles communications asynchronously across a differential physical wire pair ($CAN_H$ and $CAN_L$). You will write low-level driver initialization routines to configure internal SPI or memory-mapped CAN controllers (like the MCP2515 or embedded ESP32 TWAI peripherals).\n\nYou will calculate exact bit-timing variables, balancing propagation segments, phase segments, and synchronization jump widths ($SJW$) to match standard automotive speeds (typically 500 kbps for high-speed powertrain lines). Properly configuring these register structures ensures your microcontroller samples incoming bits exactly at the optimal physical sample point, eliminating synchronization drift caused by cable attenuation or temperature fluctuations.',
      },
      {
        title: 'Hardware Acceptance Filtering',
        body: 'Design and apply bitwise mask-and-filter arrays to eliminate irrelevant network frames at the hardware boundary. Vehicle buses are flooded with hundreds of periodic messages containing everything from trivial steering angles to engine RPM frames. If your embedded CPU attempts to process every single inbound message via software interrupts, it will quickly trigger severe interrupt starvation and lock up the system.\n\nYou will implement precise hardware acceptance filters using binary bitmask operations directly on the CAN controller registers. By defining explicit identifier targets (standard 11-bit or extended 29-bit CAN IDs), you will configure the silicon to instantly drop irrelevant traffic at the transceiver level. This ensures that only high-priority diagnostic or telemetry frames trigger CPU wake cycles, dramatically reducing software processing overhead.',
      },
      {
        title: 'Frame Parsing & OBD-II/UDS Contracts',
        body: 'Deconstruct raw 8-byte hexadecimal payload arrays into structural parameter metrics using standard automotive protocol maps. Once a filtered CAN frame passes the hardware barrier, its raw data fields must be unpacked. You will write custom decoding logic to unpack specific Parameter Identifiers (PIDs) matching standard OBD-II or Unified Diagnostic Services (UDS / ISO 14229) structures.\n\nYou will master low-level bit shifting, bitwise masking, and algebraic linear scaling ($y = mx + c$) to transform raw hexadecimal slices into actual human-readable diagnostics, such as engine coolant temperature, throttle positions, or diagnostic trouble codes (DTCs). You will encapsulate these parsed values into strongly-typed data contracts, ensuring they are prepared for local storage or immediate diagnostic streaming.',
      },
      {
        title: 'Ring Buffer Architecture & Overflow Mitigation',
        body: 'Construct a highly optimized, lock-free circular ring buffer to decouple rapid packet ingestion from slower storage layers. Automotive networks emit data blocks in rapid, high-density bursts, creating a structural bottleneck when your code tries to write records to a slow physical medium like an SD card or flash chip. Writing data synchronously inside an interrupt service routine ($ISR$) will drop frames instantly.\n\nYou will design an in-memory circular ring buffer utilizing atomic head and tail index pointers to establish a completely thread-safe, lock-free FIFO queue. The CAN receiver interrupt will rapidly push raw frames into the buffer tail and instantly return to listening, while a lower-priority application thread continuously drains packets from the head to handle storage serialization. This architecture absorbs heavy data bursts smoothly, preventing volatile memory overflows during intensive logging cycles.',
      },
    ]),
    accessType: ContentAccessType.FREE,
    status: ContentStatus.PUBLISHED,
    price: 0.0,
    currency: 'IDR',
  },
  // Item 19
  {
    id: '550e8400-e29b-41d4-a716-446655440319',
    mentorId: '950e8400-e29b-41d4-a716-446655440003',
    authorId: mockMentorUsers[2].id,
    categoryId: 4,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440228',
    title: 'RF 433MHz Smart Blind Synchronizer',
    slug: 'rf-433mhz-blind-synchronizer',
    description: 'Build custom sub-GHz radio transmission modules emulating proprietary domestic rolling-code controllers',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Isolate precise signal boundaries using digital pattern captures. Standard motorized home blinds and window shutters often communicate over unencrypted sub-GHz radio frequencies, making them prime candidates for localized automation. However, interacting with these systems from a modern microcontoller requires moving away from regular Wi-Fi architectures and dealing directly with raw physical radio waves.\n\nThrough this project, you will develop an embedded RF synchronization gateway operating on the 433.92MHz ISM band. You will learn how to interface hardware radio transceivers, reverse-engineer proprietary over-the-air protocols, and construct a software-defined transmitter capable of injecting well-formed control packets to automate legacy domestic hardware safely.',
      },
      {
        title: 'Signal Capture & Demodulation',
        body: "Analyze raw radio frequency signals using Logic Analyzers or Software Defined Radio (SDR) tools to isolate pulse boundaries. Before your microcontroller can emit a valid command, you must capture and visualize an official remote controller's transmission frame. You will utilize a 433MHz superheterodyne receiver module wired to a digital logic analyzer to sample the physical radio wave transitions.\n\nYou will isolate the modulation strategy used by the manufacturer, which is typically Amplitude Shift Keying ($ASK$) or On-Off Keying ($OOK$). By analyzing the captured digital wave patterns down to the microsecond level, you will measure the exact length of high and low pulses, allowing you to extract the fundamental clock tick duration ($T$) that defines the underlying protocol.",
      },
      {
        title: 'Protocol Unpacking & Bit Streaming',
        body: 'Reconstruct raw timing waveforms into discrete binary data streams by decoding Pulse Width Modulation (PWM) or Manchester encodings. Once you have isolated the raw pulse patterns, you will write custom firmware routines to translate these time durations into logical ones and zeros. You will map out standard packet architectures, which usually consist of a long preamble or AGC training pulse, a distinct synchronization bit, followed by the actual command payload.\n\nYou will build a software bit-streamer that handles the specific bit-encoding rules of the target blinds. If the remote uses a Tri-state or Manchester structure, your code will accurately map paired pulse transitions into valid bytes, allowing you to identify which segments of the radio frame correspond to the unique remote ID, the channel number, and the action code (Up, Down, or Stop).',
      },
      {
        title: 'Rolling Code Emulation',
        body: "Implement dynamic cryptographic sequence tracking to bypass rolling-code security counters safely. Modern domestic RF systems utilize rolling-code technologies (such as Microchip KeeLoq or custom proprietary alternatives) to prevent simple replay attacks. In these advanced setups, every button press increments an internal counter and passes the payload through an encryption algorithm, rendering past radio captures completely invalid.\n\nYou will reverse-engineer or implement the sequence tracking logic used by the blind controller. Your system will maintain an independent non-volatile sequence counter within the microcontroller's EEPROM. When a command is triggered, your firmware will calculate the next valid pseudo-random encrypted block, attach it to the frame header, and format the final dynamic payload to ensure the physical blind receiver accepts the instruction as a legitimate, sequential command.",
      },
      {
        title: 'Hardware Transmission & Timing Control',
        body: "Drive a 433MHz RF transmitter peripheral using precise microsecond delays and hardware timer interrupts. Emulating a radio remote requires strict control over execution timing, as standard application loops introduce too much jitter, which corrupts the radio frame. You will write hardware-level code that utilizes the microcontroller's internal high-resolution hardware timers.\n\nYou will disable interrupts during the critical bit-banging transmission phase or utilize Direct Memory Access (DMA) paired with PWM peripherals to stream the binary waveform directly to the transmitter's data pin. By enforcing strict microsecond timing accuracy, your custom module will emit an uncorrupted, perfectly formed sub-GHz radio signal that perfectly mirrors an authentic factory-made hardware controller.",
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 95000.0,
    currency: 'IDR',
  },
  // Item 20
  {
    id: '550e8400-e29b-41d4-a716-446655440320',
    mentorId: '950e8400-e29b-41d4-a716-446655440004',
    authorId: mockMentorUsers[3].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440229',
    title: 'RBAC Token Exchange Gateway Middleware',
    slug: 'rbac-token-exchange-gateway',
    description: 'Design low-latency structural token interception logic mapping dynamic downstream corporate claims',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Deploy cryptographically sound verification pipelines inside edge gateways. In enterprise microservice ecosystems, downstream services often require specialized, fine-grained identity contexts that differ from the monolithic authorization tokens provided by central Identity Providers (IdPs). Forcing internal backends to repeatedly validate heavy external signatures creates unnecessary latency and tight architectural coupling.\n\nThrough this project, you will construct an edge-optimized token exchange gateway middleware layer. You will learn how to intercept incoming public authorization tokens (such as external OAuth2/OIDC JWTs), validate their cryptographic signatures at the reverse proxy boundary, and dynamically translate them into internal Role-Based Access Control (RBAC) claims tailored for your private service mesh.',
      },
      {
        title: 'Cryptographic Verification',
        body: 'Implement high-performance signature validation using asymmetric public key rotation and JSON Web Key Sets (JWKS). Before extracting or mutating token payloads, the gateway must prove that the incoming token is authentic and untampered. You will build an in-memory cryptographic verification engine that fetches and caches public signing keys dynamically from trusted corporate authority endpoints.\n\nYou will implement robust JWKS caching mechanisms, including automated cache-control headers, background token eviction, and lazy-loading fallback strategies to handle sudden key rotation events seamlessly. By optimizing the cryptographic path with hardware-accelerated asymmetric algorithms (like RSA-256 or ECDSA), your middleware will perform token verification inside the edge routing thread within low-millisecond parameters.',
      },
      {
        title: 'Token Exchange Mechanics',
        body: 'Design an RFC 8693 compliant token exchange pipeline translating public identity states into localized downstream claims. Once the external token passes cryptographic validation, the gateway must perform the core exchange routine. You will construct an internal token factory that ingests the authenticated user context, drops external metadata, and mints a short-lived internal token.\n\nThis architecture follows the Token Exchange standard, allowing the gateway to act as an internal security token service (STS). The newly minted downstream token will be stripped of heavy user profile details and optimized for rapid internal transport. You will configure the token factory to enforce strict time-bounded expirations ($TTL$), keeping internal sessions valid for only a few minutes to reduce the operational risk of token leakage.',
      },
      {
        title: 'Dynamic Claim Mapping',
        body: "Build a low-latency metadata resolution engine to map corporate organizational units to granular microservice permissions. External tokens typically provide broad corporate scopes (e.g., `department: engineering`), which are too abstract for specific internal endpoints requiring granular access permissions (e.g., `write:billing-records`). You will design a fast claim mapping interceptor within the gateway logic.\n\nThis mapping layer will cross-reference the user's corporate identity against high-speed in-memory data structures or Redis lookup tables to append microservice-scoped RBAC permissions dynamically into the internal token payload. You will write highly optimized string matching and bitmask evaluation routines to ensure this transformation happens instantly, avoiding any head-of-line blocking inside the high-throughput gateway routing layer.",
      },
      {
        title: 'Context Propagation & Isolation',
        body: 'Inject the translated token context into downstream HTTP headers while enforcing strict boundary security isolation. The final responsibility of the gateway middleware is passing the newly minted internal token down to the target microservice cluster. You will build a header propagation mechanism that securely binds the token to downstream requests using standard formats like `X-Internal-Identity` or customized authorization headers.\n\nYou will implement defensive stripping rules to guarantee that no unauthenticated or untrusted headers sent by external clients can bypass the gateway and reach internal applications. Finally, you will write automated testing suites to simulate edge-case scenarios, such as expired external signatures, missing claims, and high-concurrency token requests, ensuring the gateway maintains absolute isolation boundaries under heavy production traffic.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 115000.0,
    currency: 'IDR',
  },
  // Item 21
  {
    id: '550e8400-e29b-41d4-a716-446655440321',
    mentorId: '950e8400-e29b-41d4-a716-446655440005',
    authorId: mockMentorUsers[4].id,
    categoryId: 2,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440230',
    title: 'Anomaly Detection Video Security Analytics',
    slug: 'anomaly-detection-video-security',
    description: 'Train foundational frame autoencoders identifying unexpected trajectory paths on perimeter cameras',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Isolate motion matrix deviations from baseline environmental noise levels. Traditional video surveillance relies heavily on human operators or basic motion sensors that trigger false alarms for every passing shadow, rustling tree, or changing light condition. Automating perimeter security requires moving to deep learning spatial-temporal models that understand the normal behavioral baseline of a camera view.\n\nThrough this project, you will build an end-to-end computer vision anomaly detection pipeline. You will learn how to extract optical flow fields from raw video streams, compress high-dimensional frame data using deep neural networks, and isolate structural trajectory deviations from regular background activity under strict, real-time edge processing constraints.',
      },
      {
        title: 'Frame Preprocessing & Motion Matrix Extraction',
        body: 'Decode raw RTSP video streams and compute dense optical flow matrices to capture temporal motion vectors. Video streams are highly redundant across consecutive frames, containing complex textures that can distract anomaly detection models from actual motion anomalies. You will build a hardware-accelerated decoding pipeline using OpenCV or FFmpeg to sample streams at deterministic frame rates.\n\nYou will implement dense optical flow algorithms (such as Farneback or Dual TV-L1) to convert raw RGB frames into localized horizontal and vertical velocity matrices ($Vx, Vy$). This processing stage isolates pure directional movement from static structural backgrounds. You will normalize these vector fields and apply Gaussian smoothing filters to eliminate high-frequency environmental noise like rain, lens jitter, or foliage pixel flickering.',
      },
      {
        title: 'Autoencoder Architecture & Spatial-Temporal Training',
        body: 'Construct and train a Convolutional Autoencoder (CAE) or Convolutional LSTM to learn normal video representations. Unlike supervised classification networks that require explicit labels for every type of crime or accident, anomaly detection models are trained unsupervised using only normal, routine video footage. You will design an autoencoder network architecture optimized for spatial-temporal compression.\n\nThe model will compress the incoming motion matrix into a compact latent bottleneck space and then attempt to reconstruct the original input perfectly. You will compile the training loop using deep learning frameworks (PyTorch or TensorFlow), leveraging Reconstruction Loss (Mean Squared Error) as your core optimization metric. Over multiple epochs, the network will learn to efficiently reconstruct normal trajectories while losing the ability to reconstruct abnormal patterns.',
      },
      {
        title: 'Inference Engine & Reconstruction Score Tracking',
        body: "Deploy the trained model checkpoint into an inference pipeline to calculate real-time frame reconstruction errors. During the live surveillance deployment phase, new frame sequences are continuously passed through the trained autoencoder. You will build an in-memory scoring engine that calculates the structural difference between the input motion frame and the model's reconstructed output.\n\nWhen a normal event occurs (such as a person walking along a designated sidewalk), the reconstruction error remains low. However, if an unexpected trajectory path appears (such as a vehicle driving through a pedestrian zone or someone climbing a fence), the model fails to reconstruct the unfamiliar motion matrix pattern. This spike in the reconstruction error metric becomes the mathematical indicator used to isolate anomalies.",
      },
      {
        title: 'Dynamic Thresholding & Alert Ingestion',
        body: 'Implement adaptive statistical thresholding to minimize false alarms and emit structured anomaly payloads safely. Environmental noise baselines fluctuate naturally between bright daylight, harsh shadows, and low-light night conditions, meaning a static alert threshold will cause excessive false triggers. You will implement a rolling statistical scoring window utilizing the macro-average and standard deviation of historical reconstruction errors.\n\nYou will design an adaptive thresholding algorithm (such as a dynamic Z-score filter) that automatically tunes its sensitivity bounds based on temporal context. When an anomaly score breaches this dynamic limit consistently across multiple frames, the pipeline will capture the offending video segment frame indices, wrap the metadata into a strongly-typed JSON alert contract, and immediately publish the event to downstream security notification channels.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 180000.0,
    currency: 'IDR',
  },
  // Item 22
  {
    id: '550e8400-e29b-41d4-a716-446655440322',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 3,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440231',
    title: 'LoRaWAN Livestock Location Geo-Tracker',
    slug: 'lorawan-livestock-geo-tracker',
    description: 'Configure low-power hardware microcontrollers encoding coordinates via compact binary packet architectures',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Deploy edge coordinate reduction formulas optimizing transmission runtime. Tracking livestock over vast, remote agricultural landscapes requires moving away from cellular telemetry options, which suffer from poor coverage and high power draw. LoRaWAN provides the long-range, low-power communication infrastructure needed to bridge large geographic regions effectively.\n\nThrough this project, you will build an embedded geolocation tracking node designed to operate on constrained hardware platforms. You will learn to parse hardware satellite streams, develop custom serialization formats to squeeze geospatial points into tiny radio frames, and implement smart edge-filtering algorithms to maximize the physical battery life of devices deployed in deep field locations.',
      },
      {
        title: 'GPS Ingestion & NMEA Parsing',
        body: 'Interface with GNSS hardware modules to extract, validate, and extract raw geospatial coordinate sentences. Tracking locations begins by communicating with a satellite hardware peripheral (such as a u-blox module) using standard serial UART connections. You will write robust, asynchronous ring buffer drivers to catch the high-volume stream of characters emitted by the chip.\n\nYou will build custom text parsers to capture specific National Marine Electronics Association (NMEA) sentences, targeting `$GPRMC` or `$GPGGA` frames. Your code will extract raw latitude, longitude, and altitude variables, validate the data integrity using sentence checksums, and verify the physical fix precision quality (HDOP/VDOP) to reject inaccurate, drifting coordinates before they enter the processing pipeline.',
      },
      {
        title: 'Edge Coordinate Reduction',
        body: "Implement local geospatial filtering algorithms to drop redundant coordinates and minimize radio transmission wake cycles. The most power-hungry operations on an agricultural tracking node are booting the GPS receiver and firing the LoRaWAN radio transmitter. Broadcasting identical location points while an animal is sleeping or resting wastes valuable battery capacity.\n\nYou will implement edge-filtering algorithms—such as a delta-distance threshold or a basic Kalman filter—directly within the microcontroller runtime. By evaluating the Haversine formula locally, the device can compute the exact distance shift since the last successful transmission. If the animal hasn't moved past a designated boundary, the coordinate is dropped, forcing the system back into deep sleep and preserving battery lines.",
      },
      {
        title: 'Binary Payload Serialization',
        body: 'Compress text-based decimal coordinates into tightly packed binary payloads matching strict LoRaWAN Maximum Transmission Unit (MTU) limits. Standard JSON or ASCII coordinate strings (e.g., `"lat": -6.2088, "lng": 106.8456`) consume too many bytes, exceeding optimal LoRaWAN airtime regulations and accelerating battery drain. You will design a highly compact binary serialization format.\n\nYou will utilize bit-packing techniques, coordinate scaling, and sign-extension mappings to compress a 64-bit floating-point coordinate into a compact 24-bit or 32-bit signed integer block. By fitting latitude, longitude, battery percentage, and status flags into a tiny, single-digit byte array, you will minimize time-on-air ($ToA$), stay well within regional duty-cycle limits, and maximize signal propagation across rural valleys.',
      },
      {
        title: 'LoRaWAN Stack & Session Management',
        body: "Configure network join states, regional frequencies, and persistent session storage to maintain reliable field links. Connecting a tracking node to a LoRaWAN gateway network requires strict compliance with regional radio profiles (such as US915, AU915, or AS923). You will write firmware routines to manage the LoRaWAN MAC layer using Over-The-Air Activation (OTAA) handshakes.\n\nYou will configure critical MAC settings, including the Adaptive Data Rate (ADR) mechanism, which dynamically adjusts transmission power and spreading factors ($SF$) based on local link budget telemetry. Finally, you will save active session parameters (such as Device Address, Network Session Keys, and Frame Counters) directly into the microcontroller's non-volatile EEPROM, preventing the device from wasting power on expensive re-join procedures if a hardware watchdog reboot occurs in the field.",
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 130000.0,
    currency: 'IDR',
  },
  // Item 23
  {
    id: '550e8400-e29b-41d4-a716-446655440323',
    mentorId: '950e8400-e29b-41d4-a716-446655440002',
    authorId: mockMentorUsers[1].id,
    categoryId: 4,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440232',
    title: 'Zigbee Smart Power Metering Matrix',
    slug: 'zigbee-power-metering-matrix',
    description: 'Construct real-time electrical current analysis switches sending dynamic load values over low-power meshes',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Map precision current transform telemetry arrays directly into flash storage tables. Monitoring electrical distribution channels across smart facilities demands a decentralized grid of sensors capable of tracking consumption patterns right at the break-point circuitry. Legacy metering solutions introduce heavy installation overhead and rely on high-power consumption footprints that are impractical for modular, localized retrofitting.\n\nThrough this project, you will develop an embedded Zigbee-enabled power metering matrix module. You will learn how to sample alternating current outputs using non-invasive sensors, convert analog wave metrics into precise electrical calculations, and manage local flash storage banks to preserve consumption history before dispatching dense telemetry frames across a low-power wireless mesh network.',
      },
      {
        title: 'ADC Sampling & Current Transform Drivers',
        body: 'Interface with Current Transformer (CT) sensor hardware through high-resolution Analog-to-Digital Converters (ADCs) to capture raw alternating current waveforms. Tracking AC electrical loads requires continuous, high-frequency sampling of the physical voltage output produced by a magnetic clamp sensor around a live wire. You will configure internal microcontroller ADC peripherals or external high-precision chips using direct memory access (DMA) buffers.\n\nYou will calculate precision calibration variables to map raw voltage steps back into true, physical amperage values. To account for varying component tolerances and thermal drift, you will build automated software calibration routines that establish stable zero-crossing reference baselines ($2.5V$ virtual ground offsets), ensuring that low-level ambient electrical noise is not incorrectly interpreted as active household current draw.',
      },
      {
        title: 'Electrical Metrics & True RMS Math',
        body: 'Implement mathematical aggregation routines to compute True Root Mean Square (RMS) current, real power, and cumulative energy consumption arrays. Raw ADC wave samples represent momentary peaks and troughs that must be integrated to determine actual electrical performance. You will write code to calculate True RMS current ($I_{rms}$) by squaring continuous wave samples over a full 50Hz or 60Hz mains cycle, averaging the sum, and extracting the square root.\n\nYou will combine these values with phase-aligned voltage references to compute Real Power (Watts) and Apparent Power (VA). Finally, you will design a floating-point accumulation engine that continuously translates real-time power updates into precise, long-term energy consumption records (Watt-hours), protecting against variable rounding errors and float overflows over months of continuous uptime.',
      },
      {
        title: 'Flash Storage Matrix & Wear Leveling',
        body: 'Design structured non-volatile telemetry tables inside local flash memory sectors using wear-leveling algorithms. To survive unexpected power failures or localized Zigbee network blackouts without losing historical billing data, the metering node must commit its cumulative energy tables to persistent memory. You will build a sequential, structured storage matrix directly over raw flash blocks.\n\nBecause flash memory blocks can only withstand a limited number of write-erase cycles before physical failure, you will implement a customized wear-leveling layout or utilize a fault-tolerant file system like LittleFS. You will log consumption deltas circularly across different memory locations, updating a master index pointer using metadata tracking flags to distribute structural flash degradation evenly across the entire silicon storage space.',
      },
      {
        title: 'Zigbee Cluster Configuration & Mesh Publishing',
        body: "Configure specialized Zigbee Home Automation profiles and cluster endpoints to broadcast load events efficiently over low-power meshes. Once telemetry is calculated and backed up locally, it must be propagated to a central smart building gateway. You will integrate the Zigbee cluster architecture, explicitly targeting the Smart Energy or Simple Metering cluster specifications ($0x0702$).\n\nYou will configure device routing parameters, establishing standard reporting configurations to trigger wireless transmissions based on attribute modifications—such as publishing a telemetry frame immediately if the active load shifts by more than 5%. You will optimize network packet footprints, packaging multi-variable electrical matrices into lightweight Application Support Sublayer (APS) payloads to minimize radio on-time and preserve the node's operational link budget.",
      },
    ]),
    accessType: ContentAccessType.FREE,
    status: ContentStatus.PUBLISHED,
    price: 0.0,
    currency: 'IDR',
  },
  // Item 24
  {
    id: '550e8400-e29b-41d4-a716-446655440324',
    mentorId: '950e8400-e29b-41d4-a716-446655440003',
    authorId: mockMentorUsers[2].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440233',
    title: 'S3 Chunked Multi-part Upload Coordinator',
    slug: 's3-chunked-multipart-upload',
    description: 'Write parallel buffering streams verifying cryptographic payload hashes before assembly finalization',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Control memory allocation pools strictly during large payload execution. Uploading massive binary objects—such as multi-gigabyte media assets, database backups, or machine learning datasets—directly over a single standard HTTP POST request is highly unstable. Any transient network disruption or socket timeout will corrupt the transmission, forcing the client to restart the entire transfer from zero.\n\nThrough this project, you will build a production-grade AWS S3 multi-part upload orchestration coordinator. You will focus on managing concurrent asynchronous chunk workflows, optimizing memory allocation pools, and implementing strict end-to-end cryptographic integrity checks. By the end of this milestone, you will have constructed a high-throughput upload engine that maximizes network bandwidth while strictly safeguarding application server stability.',
      },
      {
        title: 'Memory Management & Buffer Pooling',
        body: "Implement fixed-size byte allocation pools to ingest file streams without triggering high-frequency garbage collection spikes. If your application reads chunked file streams naively by allocating new memory buffers for every incoming packet, a sudden influx of concurrent large uploads will quickly exhaust the server's heap space, causing Out-Of-Memory (OOM) crashes.\n\nYou will design an in-memory buffer pool mechanism that pre-allocates a fixed number of byte arrays matching the exact S3 minimum chunk threshold (typically 5MB). Incoming upload streams will lease a reusable block from this pool, fill it with network data, and return it to the pool immediately after the chunk is successfully dispatched. This structured reuse pattern ensures your memory footprint remains entirely flat and predictable, even under intense concurrent operational loads.",
      },
      {
        title: 'Parallel Stream Orchestration',
        body: 'Orchestrate an asynchronous workers queue to upload multiple data parts concurrently while managing transmission rate limits. To fully saturate available network pipelines, your coordinator must split a file into discrete chunks and upload them in parallel rather than sequentially. You will implement a concurrent task worker queue equipped with adjustable throttling limits.\n\nYou will leverage advanced concurrency primitives (such as Promise pools or worker channel configurations) to dispatch a limited number of parallel S3 upload commands simultaneously. Your coordinator will track the upload state of individual segments, automatically catch transient network exceptions, and execute localized exponential backoff retry cycles on failed parts without impacting other active chunk streams across the network.',
      },
      {
        title: 'Cryptographic Integrity Verification',
        body: "Calculate incremental MD5 and SHA-256 hashes for each independent part to guarantee byte-level data fidelity before finalizing the object assembly. In high-volume data operations, silent data corruption can occur over the wire due to routing glitches or packet drops. You will integrate streaming cryptographic hashers directly into the data pipe boundary.\n\nAs bytes pass through the allocation buffers toward S3, your engine will calculate the block's MD5 checksum on the fly. You will attach this hash value to the `Content-MD5` header of the S3 `UploadPart` API call, forcing Amazon's servers to reject the block if even a single bit mismatches. Your coordinator will also store these part checksums locally to generate a composite ETag string required for final verification checks.",
      },
      {
        title: 'Assembly Finalization & Cleanup',
        body: 'Execute atomic multipart completion requests and construct robust cleanup routines to purge orphan chunks during execution aborts. Once all parallel chunk workers report successful uploads, the coordinator must formally assemble the object. You will build a finalization layer that compiles the complete manifest of Part Numbers and matching ETags, transmitting a structured `CompleteMultipartUpload` command to S3.\n\nYou will also build defensive exception guardrails to handle aborted or failed uploads. If a multi-part sequence drops permanently or is cancelled by the user, your engine will automatically trigger an `AbortMultipartUpload` sequence to command S3 to delete all partially uploaded binary blocks immediately, preventing invisible, orphan storage chunks from generating unexpected cloud billing overhead.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 90000.0,
    currency: 'IDR',
  },
  // Item 25
  {
    id: '550e8400-e29b-41d4-a716-446655440325',
    mentorId: '950e8400-e29b-41d4-a716-446655440004',
    authorId: mockMentorUsers[3].id,
    categoryId: 2,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440234',
    title: 'Document Graph RAG Optimization Core',
    slug: 'document-graph-rag-optimization',
    description: 'Build semantic structure maps indexing cross-referenced technical text fragments into unified node layers',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Inject vectorized token references into operational runtime contexts cleanly. Standard Retrieval-Augmented Generation (RAG) systems rely on linear flat-file chunking, which often shatters the structural context of complex technical documentation. When highly cross-referenced text fragments are separated across arbitrary token boundaries, traditional vector search algorithms fail to synthesize the holistic relationship between distinct document sections.\n\nThrough this project, you will build a production-grade Graph RAG optimization core. You will transition from basic vector databases to an advanced, multi-dimensional knowledge graph infrastructure. By the end of this milestone, you will have constructed an intelligent ingestion and retrieval runtime that maps semantic document hierarchies into unified node layers, significantly improving LLM generation accuracy and minimizing factual hallucinations.',
      },
      {
        title: 'Semantic Ingestion & Graph Mapping',
        body: 'Deconstruct unstructured documentation into semantic entities and map cross-referenced dependencies using a graph data schema. In order to build a structured network of technical knowledge, your ingestion pipeline must look beyond simple sentence counts. You will build an analytical parsing engine that scans technical files (such as PDFs, Markdown specifications, or API documentations) to extract explicit hierarchical structures.\n\nYou will define a clear graph schema composed of standardized entities (e.g., Document, Chapter, Section, CodeSnippet, and Concept) linked together by directed semantic edges (e.g., `CONTAINS`, `REFERENCES`, or `DEPENDS_ON`). This structural map forms the architectural backbone of your retrieval layer, ensuring that when an entity is accessed, its entire surrounding conceptual neighborhood is preserved for context extraction.',
      },
      {
        title: 'Vector Embedding Integration',
        body: 'Generate multi-scale mathematical token representations and bind raw vector points directly to graph nodes. A true Graph RAG core requires matching high-dimensional semantic search vectors with discrete structural relationship paths. You will integrate high-performance embedding models (such as OpenAI Ada, Cohere, or local HuggingFace transformers) into your data pipeline.\n\nYou will compute embeddings at multiple granularities—generating independent vectors for small text chunks, code blocks, and entire parent sections. You will store these mathematical arrays directly within the attributes of your graph nodes, enabling your system to execute hybrid queries that simultaneously leverage mathematical cosine similarities and explicit topological graph linkages during execution loops.',
      },
      {
        title: 'Sub-Graph Retrieval & Context Synthesis',
        body: 'Implement multi-hop traversal algorithms to extract relevant sub-graphs and assemble cohesive context payloads for LLM inference. When a user submits a complex technical prompt, a naive vector search only fetches top-K independent text fragments. You will write optimized graph traversal queries (using languages like Cypher or Gremlin) to pull comprehensive, connected sub-graphs instead.\n\nYour retrieval engine will execute a hybrid search: first locating the closest matching seed nodes via vector similarity, and then executing a localized multi-hop breadth-first search (BFS) to gather adjacent contextual nodes. You will build a context synthesizer that flattens this multi-dimensional sub-graph structure into an ordered, token-efficient prompt payload, providing the downstream Large Language Model with a perfectly mapped lineage of facts.',
      },
      {
        title: 'Graph Pruning & Drift Mitigation',
        body: 'Design automated structural pruning pipelines and topology validations to clean noisy edge associations and protect generation paths. Over time, automated graph construction can suffer from "semantic drift," where loose relationship mappings cross-contaminate unrelated subjects, leading to inflated prompt windows and degraded model accuracy.\n\nYou will build an asynchronous graph maintenance layer that runs topological clustering algorithms (such as Louvain community detection) to identify and isolate tightly bound knowledge domains. You will implement statistical edge filtering based on relationship weights and cosine similarity thresholds, automatically pruning weak or irrelevant semantic links. This defensive pruning ensures that your production operational database remains lean, fast, and cryptographically clear of noisy structural hallucinations.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 155000.0,
    currency: 'IDR',
  },
  // Item 26: Belonging to Learning Path 'Advanced Enterprise Architecture' (Sequence 1)
  {
    id: '550e8400-e29b-41d4-a716-446655440326',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440213',
    title: 'CQRS Pattern Implementation with Event Sourcing',
    slug: 'cqrs-pattern-implementation-event-sourcing',
    description: 'Design isolated read-write infrastructure models utilizing continuous message stream replication cleanly',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Construct deterministic aggregate storage states emitting explicit system events. Traditional enterprise architectures often force reading and writing operations through a single, shared database model. As systems grow, this unified data mapping pattern creates severe performance bottlenecks, complex lock contentions, and highly fragile transactional boundary definitions.\n\nThrough this project, you will decouple your state management by implementing the Command Query Responsibility Segregation (CQRS) pattern coupled with Event Sourcing. You will learn how to design isolated read-write infrastructure tracks, transform business logic into atomic event logs, and construct a highly resilient system where state is not merely overwritten, but chronologically replayed from an immutable historical stream.',
      },
      {
        title: 'Command Model & Aggregate Roots',
        body: 'Design domain aggregate roots that process incoming state-changing operations and emit explicit, immutable domain events. The write side of a CQRS architecture must focus solely on business rule validation and transactional safety. You will construct domain aggregates that act as the gatekeepers of your business rules.\n\nWhen an administrative or operational command hits your write boundary, the aggregate root will evaluate the request against its internal state. Instead of executing immediate database `UPDATE` statements, the aggregate will yield a series of strongly-typed domain events (e.g., `OrderCreated`, `InventoryReserved`). You will implement strict deterministic state mutations within the aggregate, ensuring that its snapshot updates are driven exclusively by applying these generated events locally.',
      },
      {
        title: 'Immutable Event Store',
        body: 'Build an append-only event ledger with optimistic concurrency controls to guarantee a permanent audit trail of state transitions. Standard relational schemas lose historical context by preserving only the final snapshot of an object. You will design a custom append-only Event Store database schema to record every historical mutation permanently.\n\nYou will utilize strict optimistic concurrency mechanics (such as tracking incremental aggregate version numbers) to prevent race conditions when multiple concurrent workers attempt to append events to the same stream. This architectural layer treats your data stream as the single source of truth, creating an absolute audit ledger that can be replayed from sequence zero to reconstruct the exact system state at any precise millisecond in history.',
      },
      {
        title: 'Projection Engine & Read Models',
        body: 'Construct an asynchronous projection layer to ingest event streams and populate optimized read-side databases. The read side of CQRS requires denormalized data models designed explicitly for lightning-fast queries and reporting, completely separated from the write-side logic. You will build an event-driven projection engine that listens closely to the Event Store stream.\n\nAs events are appended, the projection handlers will instantly parse the payloads and update optimized read stores (such as ElasticSearch for full-text exploration or PostgreSQL tables indexed specifically for user interface panels). You will handle the realities of eventual consistency, ensuring that network projection latency is kept to a minimum and that your system can handle out-of-order or duplicate message frames safely via idempotent processing rules.',
      },
      {
        title: 'Aggregate Snapshots & Optimization',
        body: "Implement periodic snapshotting strategies to maintain constant-time aggregate hydration velocities as event streams lengthen. While event sourcing provides an incredible historical record, reading a stream with thousands of events to rebuild an aggregate's current operational state degrades performance linearly ($O(N)$) over time.\n\nYou will build an automated snapshotting interceptor that takes a flat state snapshot of an aggregate root at fixed intervals (e.g., every 100 events) and writes it to a high-speed cache layer. When a new command arrives, your hydration engine will instantly pull the latest snapshot ($O(1)$) and only replay the remaining delta events generated after the snapshot sequence marker, ensuring near-instantaneous execution times regardless of the event stream's total depth.",
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 125000.0,
    currency: 'IDR',
  },
  // Item 27: Belonging to Learning Path 'Advanced Enterprise Architecture' (Sequence 2)
  {
    id: '550e8400-e29b-41d4-a716-446655440327',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440216',
    title: 'Saga Orchestration Workflow in Distributed Clusters',
    slug: 'saga-orchestration-distributed-clusters',
    description: 'Build stateful rollbacks mapping local transaction failures using centralized automation states',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Manage continuous compensated commands across independent network nodes. In microservice architectures, executing a single business process—such as booking a holiday package involving flights, hotels, and car rentals—frequently spans multiple independent databases. Since traditional two-phase commit (2PC) protocols introduce blocking dependencies and degrade performance across network boundaries, systems require an alternative pattern to maintain eventual consistency without sacrificing scalability.\n\nThrough this project, you will build a stateful, centralized Saga Orchestrator engine. You will learn how to coordinate complex multi-service workflows, handle distributed network failures, and execute structured compensating transactions. By the end of this milestone, you will have constructed a resilient orchestration layer that ensures data consistency across isolated clusters even when individual nodes experience hard operational faults.',
      },
      {
        title: 'Saga Definition & State Machine',
        body: 'Design a centralized state machine that maps out forward execution paths and backward compensation steps for distributed workflows. A saga consists of a series of localized transactions, where each step must have a corresponding reversing action designed to undo its side-effects. You will construct a strongly-typed DSL or JSON-based workflow definition schema to model these steps clearly.\n\nYou will build an internal state machine runtime that tracks the current lifecycle of an active saga instance (e.g., `Started`, `Processing`, `Compensating`, `Failed`, or `Completed`). The orchestrator will act as a centralized brain, evaluating the exact order of execution steps, tracking which local actions have succeeded, and dynamically determining the next logical node destination based on incoming transaction results.',
      },
      {
        title: 'Message Transport & Outbox Pattern',
        body: 'Implement reliable message delivery between the orchestrator and distributed services using the Transactional Outbox pattern. Orchestration requires sending commands to remote services over unstable networks. If your orchestrator modifies its state database and tries to publish a network message in a non-atomic manner, a network failure mid-execution will cause severe state desynchronization.\n\nYou will eliminate this vulnerability by integrating the Transactional Outbox pattern within your orchestrator architecture. When the state machine progresses, it will write both the updated state and the outbound service command into the same local database within a single database transaction. A separate, high-frequency polling worker or CDC (Change Data Capture) loop will pick up these outbox records and guarantee at-least-once message publishing down your message broker pipelines.',
      },
      {
        title: 'Compensating Transactions & Rollbacks',
        body: "Design explicit inverse execution logic to roll back previously completed steps when a downstream transaction fails. When a step in a saga fails—such as a payment service rejecting a card authorization—the orchestrator must stop forward progress immediately and trigger an automated backward recovery routine.\n\nYou will build a compensation runner loop that reads the saga's history log backwards, executing the precise reversing commands for every transaction that had previously succeeded (e.g., executing a `RefundPayment` action for a successful `ChargePayment` step). You will design these compensation endpoints to be highly defensive, ensuring they can execute safely even if the original forward transaction was partially processed or incomplete.",
      },
      {
        title: 'Idempotency & Deduplication',
        body: 'Enforce strict message idempotency frameworks across downstream workers to mitigate network-induced duplicate commands safely. Because distributed message transports operate under at-least-once delivery guarantees, network retries and transient timeouts will inevitably cause services to receive the exact same command multiple times.\n\nYou will build an idempotency interceptor layer within your downstream microservice handlers. Every saga command will carry a unique, globally traceable Saga Instance ID and Step ID payload. Downstream workers will validate these tokens against a local database deduplication ledger before processing any business logic. If a duplicate command is caught, the worker will bypass execution and immediately return the original cached response, preventing catastrophic errors like charging a customer twice.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 145000.0,
    currency: 'IDR',
  },
  // Item 28: Belonging to Learning Path 'Advanced Enterprise Architecture' (Sequence 3)
  {
    id: '550e8400-e29b-41d4-a716-446655440328',
    mentorId: '950e8400-e29b-41d4-a716-446655440001',
    authorId: mockMentorUsers[0].id,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440212',
    title: 'Zero-Downtime Database Migration Core Mechanics',
    slug: 'zero-downtime-database-migration',
    description: 'Write dynamic multi-phase expand and contract schema layers running alongside live production traffic',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Deploy safe dual-write transaction modules keeping remote systems synchronised. Modifying core database schemas—such as splitting tables, altering primary keys, or transitioning column types—presents a severe operational risk for high-velocity applications. Executing a standard, destructive migration script requires a maintenance window that locks tables, bringing user-facing production traffic to a complete standstill.\n\nThrough this project, you will construct a highly resilient Zero-Downtime Database Migration pipeline. You will master the evolutionary "Expand and Contract" pattern to change databases incrementally without taking the system offline. By the end of this milestone, you will know how to decouple schema changes from application deployment cycles, ensuring that your data layers can upgrade fluidly under heavy concurrent user workloads.',
      },
      {
        title: 'The Expand Phase & Dual-Writing',
        body: 'Implement parallel schema structures and write concurrent application dual-write modules to update both old and new layouts simultaneously. The foundation of zero-downtime migrations is never mutating or deleting active data fields in a single step. Instead, you enter the "Expand" phase by adding new columns or tables alongside the legacy structures, leaving the original data pipelines completely untouched.\n\nYou will write defensive dual-write interceptors into your application\'s database abstraction layer or ORM lifecycle hooks. When a user executes a state change, your repository layer will orchestrate a unified transaction that writes the updated data to both the old schema location and the new schema location. You will handle database exceptions gracefully, ensuring that any transient write error on the unproven new schema column does not roll back or corrupt the primary legacy application pathway.',
      },
      {
        title: 'Historical Data Backfill & Reconciliation',
        body: 'Design an asynchronous, rate-limited background worker to backfill historical records into the newly expanded schema targets. While dual-writing captures every live transaction moving forward, all historical records created prior to the migration remain formatted in the old schema layout. You will build an independent, idempotent data migration worker to bridge this historical delta.\n\nYou will implement cursor-based batching mechanisms to scan historical blocks sequentially, converting and copying records into the new schema structures. To prevent your backfill script from saturating database I/O and starving live production queries, you will integrate dynamic rate limiting and configurable sleep intervals. Your backfill loop will include strict "upsert" check logic to guarantee that if a background worker overwrites a row currently being modified by a live dual-write, the live application state always wins.',
      },
      {
        title: 'Read Cutover & Verification Testing',
        body: 'Deploy shadow-reading verification layers to compare schema data fidelity before formally redirecting application query traffic. Once the backfill worker catches up to the live dual-write horizon, you must verify the complete data integrity of the new schema before trusting it with production lookups. You will implement a shadow-reading middleware layer within your application routing.\n\nThis middleware will execute data fetch requests against both the legacy and the new schema layouts simultaneously. It will run an in-memory bitwise comparison of the returned records, logging any structural deviations or formatting discrepancies to an external alert log without exposing these checks to the end user. Once your telemetry proves a 100% data mismatch rate of zero over millions of shadow evaluations, you will safely flip a feature flag to officially cut over your primary application read queries to the new schema.',
      },
      {
        title: 'The Contract Phase & Schema Cleanup',
        body: 'Remove legacy code dependencies and execute destructive schema drops safely to conclude the migration lifecycle. After your application has run reliably on the new schema for a designated observation period, you enter the final "Contract" phase. This phase cleans up the obsolete infrastructure, preventing your code and database from suffering from permanent technical debt.\n\nYou will first deploy a code update that completely strips out the old dual-write pathways and removes legacy structural definitions from your application models. Once the old schema columns or tables are completely decoupled from active codebases, you will execute a final database migration script to formally drop the legacy structures. This definitive cleanup releases unused disk space, cleans indexing tables, and completes the structural evolution with absolute zero application downtime.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 95000.0,
    currency: 'IDR',
  },
  // Item 29: Publicly Discoverable Independent Project (No Associated Learning Class)
  {
    id: '550e8400-e29b-41d4-a716-446655440329',
    mentorId: '950e8400-e29b-41d4-a716-446655440002',
    authorId: mockMentorUsers[1].id,
    categoryId: 2,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440229',
    title: 'Deep Dive: Linux eBPF Kernel Network Filtering',
    slug: 'linux-ebpf-kernel-network-filtering',
    description: 'Write structural sandboxed programs capturing real-time hardware ring buffer frames directly',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Compile native instruction bytecode matching low-latency system security policies. Traditional Linux network filtering and security auditing historically required modifying core kernel code or deploying heavy, out-of-tree kernel modules. These older approaches introduce severe risks, as a single null-pointer exception or memory corruption bug within a kernel-space module will instantly trigger a full system panic and crash the entire host machine.\n\nThrough this project, you will develop an advanced network monitoring and filtering utility powered by eBPF (Extended Berkeley Packet Filter). You will learn how to write isolated, sandboxed programs that run directly inside the Linux kernel space safely. By the end of this milestone, you will understand how to bypass expensive context switches between user and kernel domains, allowing you to intercept, analyze, and drop network traffic at the absolute lowest layers of the operating system.',
      },
      {
        title: 'eBPF Program Structure & Toolchains',
        body: 'Write sandboxed C code compiled via LLVM/Clang into native eBPF bytecode targeting specific kernel tracepoints. An eBPF program begins as a specialized subset of the C programming language, stripped of standard userspace libraries and loops that cannot be deterministically validated. You will configure an enterprise-grade compilation toolchain utilizing Clang to target the eBPF architecture backend (`-target bpf`).\n\nYou will define your program entry functions using explicit section macros (such as `SEC("xdp")` or `SEC("tc")`) to notify the operating system exactly where your code must attach within the kernel network subsystem. You will master the restricted programming constraints of the kernel, learning how to leverage direct memory pointers from socket buffers while adhering strictly to the security limits enforced by the system runtime.',
      },
      {
        title: 'The Kernel Verifier & Safety Bounds',
        body: "Pass strict static analysis checks performed by the in-kernel eBPF verifier to guarantee loop boundaries and memory access safety. Before an eBPF bytecode array is permitted to load into the live kernel, it must pass through an ultra-strict, defensive verification gate. The verifier performs virtual path execution analysis to prove that the code cannot destabilize the operating system.\n\nYou will learn how to satisfy the verifier's strict constraints by implementing explicit pointer bounds checks before reading any dynamic packet offsets. You will structure your parsing loops using fixed, predictable termination bounds or modern bounded loops supported by recent kernels. By decoding complex verifier log errors, you will gain deep visibility into how the kernel tracks register states and ensures that your program can never execute an out-of-bounds memory read or fall into an infinite execution trap.",
      },
      {
        title: 'Packet Parsing & XDP Datapath Actions',
        body: 'Deconstruct raw ethernet frames at the Express Data Path (XDP) layer and execute rapid verdict mutations directly inside the network driver. To achieve maximum throughput, your code must intercept packets before the kernel allocates heavy socket metadata wrappers like `sk_buff`. You will write custom frame parsers that slice directly through nested protocol layers, traversing from the raw Ethernet header down through IPv4/IPv6 blocks and into TCP/UDP payload signatures.\n\nBased on your custom security policies, your program will return instantaneous datapath verdicts. You will implement standard XDP actions, including `XDP_PASS` to allow traffic through, `XDP_DROP` to silently discard malicious packets at the network interface card (NIC) boundary without consuming CPU cycles, and `XDP_TX` to bounce modified traffic right back out of the same physical network interface port.',
      },
      {
        title: 'eBPF Maps & Userspace Synchronisation',
        body: 'Orchestrate high-performance shared memory data structures to stream telemetry data from kernel space to userspace control controllers. An isolated kernel program cannot perform standard file writing or console logging directly. Instead, communication across the kernel-userspace boundary is handled through specialized, highly efficient data structures called eBPF Maps.\n\nYou will configure synchronous Ring Buffers (`BPF_MAP_TYPE_RINGBUF`) and high-speed Hash Arrays (`BPF_MAP_TYPE_HASH`) to track networking statistics, block lists, and anomaly logs. You will write a companion userspace control daemon (in C, Go, or Rust) that polls these shared memory blocks asynchronously. This ensures that your userspace visualization tools and threat mitigation dashboards receive real-time, microsecond-accurate network telemetry without interfering with the lightning-fast execution of the kernel filter loop.',
      },
    ]),
    accessType: ContentAccessType.FREE,
    status: ContentStatus.PUBLISHED,
    price: 0.0,
    currency: 'IDR',
  },
  // Item 30: Shared Project (Belongs to multiple Learning Path paths)
  {
    id: '550e8400-e29b-41d4-a716-446655440330',
    mentorId: '950e8400-e29b-41d4-a716-446655440003',
    authorId: mockMentorUsers[2].id,
    categoryId: 3,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440221',
    title: 'High-Throughput Protobuf gRPC Transport Layer',
    slug: 'high-throughput-protobuf-grpc-transport',
    description: 'Configure explicit binary serialization streams replacing traditional heavy JSON HTTP payload arrays',
    ...createProjectScope([
      {
        title: 'Overview',
        body: 'Optimize connection reuse mechanics handling parallel message transfers. Traditional REST architectures relying on verbose text-based JSON over HTTP/1.1 introduce heavy serialization bottlenecks and severe network overhead in high-concurrency microservice environments. Parsing strings, handling large payload arrays, and initializing repeated TCP handshakes quickly degrades infrastructure capacity and drives up compute latency.\n\nThrough this project, you will replace legacy REST paradigms with a highly optimized gRPC transport layer. You will learn how to design strongly-typed protocol definitions, manage multiplexed HTTP/2 streaming pipes, and build a high-performance network interface capable of moving massive binary workloads across internal clusters with sub-millisecond serialization overhead.',
      },
      {
        title: 'Protocol Buffer Defs & Compilation',
        body: 'Design strongly-typed interfaces using Protobuf IDL syntax and compile explicit binary serialization schemas. Unlike schema-less JSON environments where payload mutations can cause silent runtime failures downstream, gRPC enforces a strict, explicit API contract. You will author custom Protocol Buffer (`.proto`) files to formalize your service definitions, RPC methods, and structured message properties.\n\nYou will master Protobuf data types, field tagging mechanics, and backward-compatible versioning rules. Using the `protoc` compiler paired with language-specific plugins, you will generate native stub files containing heavily optimized binary encoders and decoders. These compiled blocks serialize data into highly compressed byte streams, cutting network packet footprints significantly compared to standard minified JSON strings.',
      },
      {
        title: 'HTTP/2 Multiplexing & Stream Control',
        body: 'Configure persistent HTTP/2 connection pooling to execute concurrent requests over a single shared TCP socket safely. HTTP/1.1 architectures suffer from Head-of-Line (HoL) blocking, where a slow network request blocks all subsequent traffic behind it on that specific connection thread. You will configure your gRPC client and server nodes to maximize the throughput benefits of the underlying HTTP/2 protocol transport.\n\nYou will manage persistent, stateful connections that multiplex hundreds of parallel data requests simultaneously over a single, long-lived TCP pipe. You will configure frame-level transport parameters—including custom settings for concurrent stream thresholds, maximum frame sizes, and automated connection keep-alives—ensuring your infrastructure maintains exceptional connection reuse metrics under volatile request spikes.',
      },
      {
        title: 'Streaming RPC Implementation',
        body: 'Build bi-directional and server-side streaming pipelines to handle continuous data feeds without memory exhaustion. Moving large blocks of real-time telemetry or processing batch data arrays over standard unary request-response calls forces application nodes to buffer entire payloads directly in memory. You will break this performance bottleneck by implementing advanced gRPC streaming primitives.\n\nYou will write custom handlers for `stream` keyword RPC parameters, enabling client-side streaming, server-side streaming, and full bi-directional data pipelines. Your code will read and write messages sequentially as discrete, lightweight binary frames flowing across the multiplexed transport channel. This streaming approach lets your applications process infinite data pipelines while maintaining an entirely flat, low-overhead memory consumption footprint.',
      },
      {
        title: 'Interceptors & Transport Security',
        body: 'Design structured middleware interceptors to enforce high-throughput metadata authentication and strict TLS transport wrapping. A production-grade communication bus requires ironclad security boundaries that do not degrade core network velocity. You will build highly efficient gRPC Interceptors that function as low-overhead middleware blocks wrapping your RPC execution loops.\n\nThese interceptors will extract identity credentials directly from HTTP/2 metadata headers, validating authorization states before exposing core application code. Additionally, you will wrap your entire transport layer in Application-Layer Protocol Negotiation (ALPN) enabled HTTP/2 over Mutual TLS (mTLS). This ensures that all inter-service binary packets are completely encrypted over the wire with minimal processing friction, safeguarding enterprise communication paths against unauthorized snooping or injection.',
      },
    ]),
    accessType: ContentAccessType.PREMIUM,
    status: ContentStatus.PUBLISHED,
    price: 80000.0,
    currency: 'IDR',
  },

  // Item E2E
  // Item 31-35 => Explicit E2E Data (Multiple Sections & Multi-paragraph Body)
  {
    id: '550e8400-e29b-41d4-a716-44665544e101',
    mentorId: MENTOR_PROFILE_ID,
    authorId: MENTOR_ID,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440229',
    title: 'Project 1: Product Foundation API',
    slug: 'e2e-product-foundation-api',
    description: 'Build the first backend boundary with authentication, domain models, and health checks.',
    ...createProjectScope([
      {
        title: 'Overview',
        body: `
        Kita memulai perjalanan End-to-End dengan membangun fondasi API produk yang kuat. Pada project pertama ini, Anda akan mendefinisikan kontrak REST utama, merancang domain models yang bersih, serta menyiapkan authentication boundary dan health check endpoint pertama.
        
        Project ini menjadi fondasi bagi seluruh sistem classroom yang akan dibangun. Semua project berikutnya akan bergantung pada struktur, kontrak, dan pola yang kita tetapkan di sini. Dengan fondasi yang solid, kita dapat menghindari perubahan besar di tahap-tahap selanjutnya.
      `,
      },
      {
        title: 'Architecture',
        body: `
        Desain arsitektur pada tahap ini fokus pada pemisahan yang jelas antar lapisan. Kita akan memisahkan route handlers, authentication middleware, domain models, dan response contracts dengan tegas.
        
        Penerapan strict separation of concerns ini sangat penting agar business logic tidak tercampur dengan detail framework. Pola ini akan memudahkan kita ketika menambahkan persistence layer, frontend integration, dan progress automation di project-project mendatang.
      `,
      },
      {
        title: 'Implementation',
        body: `
        Pada tahap implementasi, Anda akan membangun health check endpoint, protected route pertama, sistem token signing, serta validation rules yang ketat.
        
        Anda juga akan mendefinisikan response models yang konsisten dan reusable. Semua komponen yang dibuat di project ini akan langsung digunakan sebagai dasar di Project 2 (Persistence) dan Project 3 (Frontend).
      `,
      },
      {
        title: 'Challenges',
        body: `
        Beberapa tantangan yang umum dihadapi adalah bagaimana mendesain kontrak API yang future-proof dan menjaga konsistensi response format sejak awal.
        
        Anda juga perlu memikirkan error handling strategy yang baik agar tidak perlu refactoring besar saat integrasi dengan frontend nanti.
      `,
      },
      {
        title: 'Best Practices',
        body: `
        Selalu definisikan interface dan DTO terlebih dahulu sebelum implementasi. Gunakan dependency injection untuk memudahkan testing.
        
        Buat dokumentasi kontrak API yang jelas, karena ini akan menjadi acuan utama untuk seluruh tim dan project selanjutnya.
      `,
      },
    ]),
    objectives: [
      'Model the product API contract before implementation.',
      'Prepare the first authenticated backend endpoint.',
      'Validate the foundation against the full classroom flow.',
    ],
    accessType: ContentAccessType.FREE,
    status: ContentStatus.PUBLISHED,
    price: 0.0,
    currency: 'IDR',
    publishedAt: new Date(),
  },

  {
    id: '550e8400-e29b-41d4-a716-44665544e102',
    mentorId: MENTOR_PROFILE_ID,
    authorId: MENTOR_ID,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440229',
    title: 'Project 2: Persistence and Query Layer',
    slug: 'e2e-persistence-query-layer',
    description: 'Connect durable storage and implement reliable query patterns for classroom data.',
    ...createProjectScope([
      {
        title: 'Overview',
        body: `
        Melanjutkan dari fondasi API di Project 1, sekarang kita menghubungkan sistem dengan lapisan persistence yang durable. Anda akan mendesain schema database, repository pattern, dan query layer yang reliable untuk data classroom, lesson, dan progress.
        
        Project ini mengubah API yang sebelumnya menggunakan mock data menjadi sistem yang benar-benar terhubung dengan database. Ini menjadi titik krusial karena semua data yang ditampilkan di frontend bergantung pada layer ini.
      `,
      },
      {
        title: 'Architecture',
        body: `
        Kita menerapkan Repository Pattern dan Data Access Object (DAO) yang bersih untuk mengisolasi infrastruktur database dari domain logic.
        
        Arsitektur ini memastikan perubahan pada database tidak mempengaruhi business logic di Project 1. Pemisahan ini juga memudahkan proses testing dan skalabilitas di masa depan.
      `,
      },
      {
        title: 'Implementation',
        body: `
        Anda akan membuat database migrations, entity models, repository implementations, serta data seeding awal yang konsisten.
        
        Semua query yang dibutuhkan oleh frontend di Project 3 sudah dipersiapkan di sini agar integrasi berjalan mulus.
      `,
      },
      {
        title: 'Challenges',
        body: `
        Tantangan utama adalah menjaga konsistensi antara database schema dengan domain model, serta mengoptimasi query untuk performa yang baik sejak awal.
        
        Anda juga perlu merancang data seeding yang repeatable untuk keperluan development dan testing.
      `,
      },
      {
        title: 'Best Practices',
        body: `
        Gunakan migration tools dan version control untuk schema. Selalu buat repository interface terlebih dahulu sebelum implementasi konkret.
        
        Terapkan query optimization dan indexing sejak dini untuk menghindari performance issue di tahap berikutnya.
      `,
      },
    ]),
    objectives: [
      'Create durable relational records for classroom data.',
      'Implement deterministic repository-backed query paths.',
      'Prepare persistence contracts for frontend integration.',
    ],
    accessType: ContentAccessType.FREE,
    status: ContentStatus.PUBLISHED,
    price: 0.0,
    currency: 'IDR',
    publishedAt: new Date(),
  },

  {
    id: '550e8400-e29b-41d4-a716-44665544e103',
    mentorId: MENTOR_PROFILE_ID,
    authorId: MENTOR_ID,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440229',
    title: 'Project 3: Frontend Learning Shell',
    slug: 'e2e-frontend-learning-shell',
    description: 'Slice the learner-facing UI with a classroom shell, navigation, and content panel.',
    ...createProjectScope([
      {
        title: 'Overview',
        body: `
        Setelah backend foundation dan persistence layer siap, saatnya membangun tampilan learner-facing. Pada project ini Anda akan membuat classroom shell lengkap beserta navigation, lesson content area, dan responsive layout.
        
        Frontend ini akan terhubung langsung dengan API yang telah dibangun di Project 1 dan 2, sehingga learner dapat merasakan pengalaman belajar yang sesungguhnya.
      `,
      },
      {
        title: 'Architecture',
        body: `
        Kita menerapkan component hierarchy yang jelas, state management yang terpisah antara UI state dan API state, serta strategi data fetching yang efisien.
        
        Pemisahan yang baik antara presentation layer dan data layer memastikan UI tetap responsif dan mudah di-maintain.
      `,
      },
      {
        title: 'Implementation',
        body: `
        Anda akan membangun responsive grid layout, lesson player shell, navigation antar project dan lesson, serta integrasi dengan backend API.
        
        Mock data sementara juga disiapkan agar pengembangan UI dapat berjalan paralel dengan backend.
      `,
      },
      {
        title: 'Challenges',
        body: `
        Tantangan terbesar adalah menjaga performa UI saat fetching data dan mengelola state yang kompleks antara berbagai komponen.
        
        Anda juga perlu memastikan desain responsive yang baik di berbagai ukuran layar.
      `,
      },
      {
        title: 'Best Practices',
        body: `
        Gunakan custom hooks untuk data fetching dan state management. Pisahkan UI components dari business logic sebanyak mungkin.
        
        Terapkan loading states, error boundaries, dan optimistic updates untuk meningkatkan user experience.
      `,
      },
    ]),
    objectives: [
      'Slice the classroom shell around real API state.',
      'Build responsive lesson navigation and content panels.',
      'Keep learner UI state isolated from backend integration details.',
    ],
    accessType: ContentAccessType.FREE,
    status: ContentStatus.PUBLISHED,
    price: 0.0,
    currency: 'IDR',
    publishedAt: new Date(),
  },

  {
    id: '550e8400-e29b-41d4-a716-44665544e104',
    mentorId: MENTOR_PROFILE_ID,
    authorId: MENTOR_ID,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440229',
    title: 'Project 4: Progress Automation',
    slug: 'e2e-progress-automation',
    description: 'Persist lesson status changes and recalculate project and class progress.',
    ...createProjectScope([
      {
        title: 'Overview',
        body: `
        Project ini menghubungkan semua layer yang telah dibangun sebelumnya dengan fitur inti pembelajaran: otomatisasi progress tracking. Anda akan mengimplementasikan mekanisme untuk menyimpan event lesson open, lesson complete, serta menghitung progress project dan class secara otomatis.
        
        Fitur ini sangat penting untuk memberikan pengalaman belajar yang seamless bagi user.
      `,
      },
      {
        title: 'Architecture',
        body: `
        Kita menerapkan pendekatan event-driven untuk progress calculation dan real-time synchronization antara frontend dan backend.
        
        Desain ini memastikan konsistensi data progress meskipun user mengakses dari multiple device.
      `,
      },
      {
        title: 'Implementation',
        body: `
        Anda akan membuat event handlers, background triggers untuk recalculasi progress, serta endpoint API yang mendukung sync progress.
        
        Frontend dari Project 3 akan memanggil endpoint ini setiap kali user berinteraksi dengan lesson.
      `,
      },
      {
        title: 'Challenges',
        body: `
        Tantangan utama adalah menjaga konsistensi progress di berbagai kondisi (multiple tab, device, atau saat offline).
        
        Anda juga perlu merancang perhitungan progress yang akurat dan efisien.
      `,
      },
      {
        title: 'Best Practices',
        body: `
        Gunakan webhook atau background job untuk recalculasi progress. Terapkan idempotency pada endpoint progress update.
        
        Selalu update UI secara real-time menggunakan WebSocket atau polling strategy yang efisien.
      `,
      },
    ]),
    objectives: [
      'Persist lesson open and completion events.',
      'Recalculate project and class progress after progress mutations.',
      'Support resume behavior without manual save actions.',
    ],
    accessType: ContentAccessType.FREE,
    status: ContentStatus.PUBLISHED,
    price: 0.0,
    currency: 'IDR',
    publishedAt: new Date(),
  },

  {
    id: '550e8400-e29b-41d4-a716-44665544e105',
    mentorId: MENTOR_PROFILE_ID,
    authorId: MENTOR_ID,
    categoryId: 1,
    coverAssetId: '550e8400-e29b-41d4-a716-446655440229',
    title: 'Project 5: Release Readiness',
    slug: 'e2e-release-readiness',
    description: 'Finalize the end-to-end flow with verification, failure states, and release checks.',
    ...createProjectScope([
      {
        title: 'Overview',
        body: `
        Ini adalah tahap akhir dari seluruh rangkaian E2E tutorial. Kita akan menjalankan keseluruhan classroom flow dari awal hingga akhir, menguji berbagai skenario, termasuk edge cases dan empty states.
        
        Project ini memastikan bahwa semua yang telah dibangun di Project 1 sampai 4 berintegrasi dengan baik dan siap digunakan di lingkungan production.
      `,
      },
      {
        title: 'Architecture',
        body: `
        Kita menyusun strategi testing E2E yang komprehensif, error handling yang matang, serta observability untuk memantau seluruh sistem.
        
        Pendekatan ini membantu mengidentifikasi potensi masalah sebelum aplikasi benar-benar dirilis ke user.
      `,
      },
      {
        title: 'Implementation',
        body: `
        Anda akan melengkapi data seeding untuk testing, menangani berbagai failure scenarios, membuat verification checklist, dan memastikan semua integrasi antar layer berjalan lancar.
        
        Pada akhir project ini, Anda akan memiliki satu sistem classroom lengkap yang production-ready.
      `,
      },
      {
        title: 'Challenges',
        body: `
        Tantangan terbesar adalah menguji semua kemungkinan edge case dan memastikan sistem tetap stabil di berbagai kondisi.
        
        Anda juga perlu mempersiapkan monitoring dan logging yang baik untuk production environment.
      `,
      },
      {
        title: 'Best Practices',
        body: `
        Buat comprehensive test suite (unit, integration, dan E2E). Selalu gunakan environment variables untuk konfigurasi production.
        
        Lakukan final security review dan performance testing sebelum release.
      `,
      },
    ]),
    objectives: [
      'Verify the complete classroom journey end to end.',
      'Handle no-lesson and empty-state failure modes.',
      'Prepare the seeded class for repeatable frontend testing.',
    ],
    accessType: ContentAccessType.FREE,
    status: ContentStatus.PUBLISHED,
    price: 0.0,
    currency: 'IDR',
    publishedAt: new Date(),
  },
];
