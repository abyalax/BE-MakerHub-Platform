import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity.js';
import { Permission } from '~/modules/auth/entities/permission.entity';

export const mockPermissions: QueryDeepPartialEntity<Permission>[] = [
  // User Management
  { id: 1, key: 'user:create', name: 'Create User Accounts', rolePermissions: [] },
  { id: 2, key: 'user:read', name: 'View User Accounts Profiles', rolePermissions: [] },
  { id: 3, key: 'user:update', name: 'Modify User Administrative Parameters', rolePermissions: [] },
  { id: 4, key: 'user:delete', name: 'Delete User Accounts', rolePermissions: [] },

  // Role Management
  { id: 5, key: 'role:create', name: 'Create Roles', rolePermissions: [] },
  { id: 6, key: 'role:read', name: 'View Roles', rolePermissions: [] },
  { id: 7, key: 'role:update', name: 'Update Roles', rolePermissions: [] },
  { id: 8, key: 'role:delete', name: 'Delete Roles', rolePermissions: [] },
  { id: 9, key: 'role:assign-permission', name: 'Assign Permissions to Roles', rolePermissions: [] },
  { id: 10, key: 'role:assign-user', name: 'Assign Roles to Users', rolePermissions: [] },

  // Learning/Class Management
  { id: 11, key: 'class:create', name: 'Publish New Learning Classes', rolePermissions: [] },
  { id: 12, key: 'class:read', name: 'Browse and Read Academic Catalog', rolePermissions: [] },
  { id: 13, key: 'class:update', name: 'Edit Existing Class Specifications', rolePermissions: [] },
  { id: 14, key: 'class:delete', name: 'Remove Classes From Showcase', rolePermissions: [] },

  // Project Management
  { id: 15, key: 'project:create', name: 'Design Practical Engineering Projects', rolePermissions: [] },
  { id: 16, key: 'project:read', name: 'View Assigned Development Challenges', rolePermissions: [] },
  { id: 17, key: 'project:update', name: 'Modify Project Criteria and Materials', rolePermissions: [] },
  { id: 18, key: 'project:delete', name: 'Remove Owned Project Content', rolePermissions: [] },

  // Enrollment Management
  { id: 19, key: 'enrollment:read', name: 'View Enrollments', rolePermissions: [] },
  { id: 20, key: 'enrollment:create', name: 'Create Enrollments', rolePermissions: [] },
  { id: 21, key: 'enrollment:update', name: 'Update Enrollments', rolePermissions: [] },
  { id: 22, key: 'enrollment:delete', name: 'Delete Enrollments', rolePermissions: [] },
];
