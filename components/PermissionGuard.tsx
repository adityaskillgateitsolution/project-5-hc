
import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useStore } from '../lib/store';
import { hasPermission } from '../lib/permissions';
import { Permission } from '../types';

interface PermissionGuardProps {
  permission: Permission;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const PermissionGuard: React.FC<PermissionGuardProps> = ({ permission, children, fallback }) => {
  const { role } = useStore();
  const allowed = hasPermission(role, permission);

  if (!allowed) {
    return fallback ? (
      <>{fallback}</>
    ) : (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center mb-4">
          <ShieldAlert size={32} />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Access Denied</h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-sm">
          You do not have the necessary permissions to view this section. Please contact your system administrator if you believe this is an error.
        </p>
      </div>
    );
  }

  return <>{children}</>;
};
