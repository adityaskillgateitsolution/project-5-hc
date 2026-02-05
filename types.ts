
export enum UserRole {
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR',
  NURSE = 'NURSE',
  AUDITOR = 'AUDITOR'
}

export type Permission = 'READ_PATIENTS' | 'WRITE_PATIENTS' | 'MANAGE_USERS' | 'VIEW_AUDIT_LOGS' | 'MANAGE_COMPLIANCE' | 'VIEW_DASHBOARD';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  lastActive: string;
}

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  status: 'Stable' | 'Critical' | 'Observation';
  admissionDate: string;
  primaryCare: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  resource: string;
  status: 'Success' | 'Failure' | 'Warning';
}

export interface ComplianceItem {
  id: string;
  title: string;
  category: 'HIPAA' | 'GxP' | 'GDPR';
  status: 'Compliant' | 'Non-Compliant' | 'In Progress';
  description: string;
}
