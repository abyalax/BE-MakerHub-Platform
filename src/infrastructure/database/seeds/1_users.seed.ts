import type { DataSource } from 'typeorm';
import type { Seeder } from 'typeorm-extension';

import { Permission } from '~/modules/auth/entities/permission.entity';
import { Role } from '~/modules/role-permissions/entities/role.entity';
import { RolePermission } from '~/modules/role-permissions/entities/role-permissions.entity';
import { User } from '~/modules/users/entities/user.entity';

import * as mock from '../mock';

export default class UserSeeder implements Seeder {
  track = true;
  public async run(dataSource: DataSource): Promise<void> {
    const userRepo = dataSource.getRepository(User);
    const roleRepo = dataSource.getRepository(Role);
    const permRepo = dataSource.getRepository(Permission);
    const rolePermissionRepo = dataSource.getRepository(RolePermission);

    const { userRoles, users } = mock.mockUser();

    await userRepo.insert(users);
    console.log('✅ Seeded: users successfully');

    await roleRepo.insert(mock.mockRoles);
    console.log('✅ Seeded: roles successfully');

    await permRepo.insert(mock.mockPermissions);
    console.log('✅ Seeded: permissions successfully');

    const rolePermissionsData = mock.mockRolePermissions.map((rp) => ({
      idRole: rp.id_role,
      idPermission: rp.id_permission,
    }));
    await rolePermissionRepo.insert(rolePermissionsData);

    console.log('✅ Seeded: role_permissions successfully');

    for (const { id_user, id_role } of userRoles) {
      await dataSource.query('INSERT INTO user_roles (id_user, id_role) VALUES ($1, $2)', [id_user, id_role]);
    }
    console.log('✅ Seeded: user_roles successfully');
  }
}
