
import { UserRole, Permission } from '../types';

export const RolePermissions: Record<UserRole, Permission[]> = {
  [UserRole.ADMIN]: [
    'READ_PATIENTS',
    'WRITE_PATIENTS',
    'MANAGE_USERS',
    'VIEW_AUDIT_LOGS',
    'MANAGE_COMPLIANCE',
    'VIEW_DASHBOARD'
  ],
  [UserRole.DOCTOR]: [
    'READ_PATIENTS',
    'WRITE_PATIENTS',
    'VIEW_DASHBOARD',
    'MANAGE_COMPLIANCE'
  ],
  [UserRole.NURSE]: [
    'READ_PATIENTS',
    'WRITE_PATIENTS',
    'VIEW_DASHBOARD'
  ],
  [UserRole.AUDITOR]: [
    'READ_PATIENTS',
    'VIEW_AUDIT_LOGS',
    'MANAGE_COMPLIANCE',
    'VIEW_DASHBOARD'
  ]
};

export const hasPermission = (role: UserRole, permission: Permission): boolean => {
  return RolePermissions[role].includes(permission);
};
