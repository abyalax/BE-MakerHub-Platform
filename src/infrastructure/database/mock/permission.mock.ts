import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity.js';
import { Permission } from '~/modules/auth/entities/permission.entity';

export const mockPermissions: QueryDeepPartialEntity<Permission>[] = [
  // Core Platform Security & RBAC Infrastructure
  { id: 1, key: 'rbac:manage', name: 'Manage System Roles and Permissions', rolePermissions: [] },

  // User Administration Matrix
  { id: 2, key: 'user:read', name: 'View User Accounts Profiles', rolePermissions: [] },
  { id: 3, key: 'user:write', name: 'Modify User Administrative Parameters', rolePermissions: [] },

  // Academic Content & Media Elements Engineering
  { id: 4, key: 'class:create', name: 'Publish New Learning Classes', rolePermissions: [] },
  { id: 5, key: 'class:read', name: 'Browse and Read Academic Catalog', rolePermissions: [] },
  { id: 6, key: 'class:update', name: 'Edit Existing Class Specifications', rolePermissions: [] },
  { id: 7, key: 'class:delete', name: 'Remove Classes From Showcase', rolePermissions: [] },

  // Laboratory Projects & Completion Evaluation Criteria
  { id: 8, key: 'project:create', name: 'Design Practical Engineering Projects', rolePermissions: [] },
  { id: 9, key: 'project:read', name: 'View Assigned Development Challenges', rolePermissions: [] },
  { id: 10, key: 'project:update', name: 'Modify Project Criteria and Materials', rolePermissions: [] },
  { id: 11, key: 'project:submit', name: 'Submit Project Solutions for Evaluation', rolePermissions: [] },

  // Commerce Order Pipelines & Invoicing Engines
  { id: 12, key: 'order:create', name: 'Initiate Checkout Purchase Pipelines', rolePermissions: [] },
  { id: 13, key: 'order:read', name: 'Track Order Checkout Invoices History', rolePermissions: [] },
  { id: 14, key: 'order:manage', name: 'Supervise Global Commerce Orders Operations', rolePermissions: [] },

  // Student Classroom Entitlements & Progress Trackers
  { id: 15, key: 'enrollment:access', name: 'Access Registered Course Content Workspaces', rolePermissions: [] },
  { id: 16, key: 'enrollment:manage', name: 'Supervise Student Enrolled Learning Timelines', rolePermissions: [] },

  // Financial Revenue Distribution Rules & Mentor Payouts
  { id: 17, key: 'payout:request', name: 'Initiate Earned Balance Disbursal Invoice requests', rolePermissions: [] },
  { id: 18, key: 'payout:audit', name: 'Review and Process Pending Corporate Disbursals', rolePermissions: [] },

  // System Analytical Monitors & Clickstream Behavioral Trackers
  { id: 19, key: 'analytics:read', name: 'View Platform Traffic Conversion Metrics', rolePermissions: [] },
];