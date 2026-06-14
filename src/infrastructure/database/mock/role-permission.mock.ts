export const mockRolePermissions = [
  // ==========================================
  // ROLE 1: ADMIN (Full Unrestricted System Authorization)
  // ==========================================
  { id_role: 1, id_permission: 1 }, // user:create
  { id_role: 1, id_permission: 2 }, // user:read
  { id_role: 1, id_permission: 3 }, // user:update
  { id_role: 1, id_permission: 4 }, // user:delete
  { id_role: 1, id_permission: 5 }, // role:create
  { id_role: 1, id_permission: 6 }, // role:read
  { id_role: 1, id_permission: 7 }, // role:update
  { id_role: 1, id_permission: 8 }, // role:delete
  { id_role: 1, id_permission: 9 }, // role:assign-permission
  { id_role: 1, id_permission: 10 }, // role:assign-user
  { id_role: 1, id_permission: 11 }, // class:create
  { id_role: 1, id_permission: 12 }, // class:read
  { id_role: 1, id_permission: 13 }, // class:update
  { id_role: 1, id_permission: 14 }, // class:delete
  { id_role: 1, id_permission: 15 }, // project:create
  { id_role: 1, id_permission: 16 }, // project:read
  { id_role: 1, id_permission: 17 }, // project:update
  { id_role: 1, id_permission: 18 }, // project:delete
  { id_role: 1, id_permission: 19 }, // enrollment:read
  { id_role: 1, id_permission: 20 }, // enrollment:create
  { id_role: 1, id_permission: 21 }, // enrollment:update
  { id_role: 1, id_permission: 22 }, // enrollment:delete

  // ==========================================
  // ROLE 2: MENTOR (Content Creation & Management)
  // ==========================================
  { id_role: 2, id_permission: 2 }, // user:read (to view mentor profiles)
  { id_role: 2, id_permission: 11 }, // class:create
  { id_role: 2, id_permission: 12 }, // class:read
  { id_role: 2, id_permission: 13 }, // class:update
  { id_role: 2, id_permission: 15 }, // project:create
  { id_role: 2, id_permission: 16 }, // project:read
  { id_role: 2, id_permission: 17 }, // project:update
  { id_role: 2, id_permission: 18 }, // project:delete
  { id_role: 2, id_permission: 19 }, // enrollment:read
  { id_role: 2, id_permission: 20 }, // enrollment:create
  { id_role: 2, id_permission: 21 }, // enrollment:update

  // ==========================================
  // ROLE 3: STUDENT (Consumption & Learning)
  // ==========================================
  { id_role: 3, id_permission: 2 }, // user:read (to view own profile)
  { id_role: 3, id_permission: 12 }, // class:read
  { id_role: 3, id_permission: 16 }, // project:read
  { id_role: 3, id_permission: 19 }, // enrollment:read
  { id_role: 3, id_permission: 20 }, // enrollment:create
  { id_role: 3, id_permission: 21 }, // enrollment:update
];
