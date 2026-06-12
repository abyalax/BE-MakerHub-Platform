export const mockRolePermissions = [
  // ==========================================
  // ROLE 1: ADMIN (Full Unrestricted System Authorization)
  // ==========================================
  { id_role: 1, id_permission: 1 },  // rbac:manage
  { id_role: 1, id_permission: 2 },  // user:read
  { id_role: 1, id_permission: 3 },  // user:write
  { id_role: 1, id_permission: 4 },  // class:create
  { id_role: 1, id_permission: 5 },  // class:read
  { id_role: 1, id_permission: 6 },  // class:update
  { id_role: 1, id_permission: 7 },  // class:delete
  { id_role: 1, id_permission: 8 },  // project:create
  { id_role: 1, id_permission: 9 },  // project:read
  { id_role: 1, id_permission: 10 }, // project:update
  { id_role: 1, id_permission: 14 }, // order:manage
  { id_role: 1, id_permission: 16 }, // enrollment:manage
  { id_role: 1, id_permission: 18 }, // payout:audit
  { id_role: 1, id_permission: 19 }, // analytics:read

  // ==========================================
  // ROLE 2: MENTOR (Content Creation & Personal Revenues)
  // ==========================================
  { id_role: 2, id_permission: 4 },  // class:create
  { id_role: 2, id_permission: 5 },  // class:read
  { id_role: 2, id_permission: 6 },  // class:update
  { id_role: 2, id_permission: 8 },  // project:create
  { id_role: 2, id_permission: 9 },  // project:read
  { id_role: 2, id_permission: 10 }, // project:update
  { id_role: 2, id_permission: 16 }, // enrollment:manage
  { id_role: 2, id_permission: 17 }, // payout:request

  // ==========================================
  // ROLE 3: STUDENT (Consumption & Learning Workspace Execution)
  // ==========================================
  { id_role: 3, id_permission: 5 },  // class:read
  { id_role: 3, id_permission: 9 },  // project:read
  { id_role: 3, id_permission: 11 }, // project:submit
  { id_role: 3, id_permission: 12 }, // order:create
  { id_role: 3, id_permission: 13 }, // order:read
  { id_role: 3, id_permission: 15 }, // enrollment:access
];