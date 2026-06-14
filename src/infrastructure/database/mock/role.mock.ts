import type { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import type { Role } from '~/modules/role-permissions/entities/role.entity';

export const mockRoles: QueryDeepPartialEntity<Role>[] = [
  { id: 1, name: 'Admin' },
  { id: 2, name: 'Mentor' },
  { id: 3, name: 'Student' },
];
