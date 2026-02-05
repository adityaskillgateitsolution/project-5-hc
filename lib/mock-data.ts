
import { User, Patient, AuditLog, ComplianceItem, UserRole } from '../types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Dr. Sarah Connor', email: 's.connor@healsecure.com', role: UserRole.DOCTOR, department: 'Cardiology', lastActive: '2023-11-20 14:30' },
  { id: '2', name: 'Marcus Wright', email: 'm.wright@healsecure.com', role: UserRole.ADMIN, department: 'Operations', lastActive: '2023-11-20 15:00' },
  { id: '3', name: 'Elena Gilbert', email: 'e.gilbert@healsecure.com', role: UserRole.NURSE, department: 'ICU', lastActive: '2023-11-20 12:45' },
  { id: '4', name: 'Alaric Saltzman', email: 'a.saltzman@healsecure.com', role: UserRole.AUDITOR, department: 'Compliance', lastActive: '2023-11-20 09:15' }
];

export const MOCK_PATIENTS: Patient[] = [
  { id: 'P001', firstName: 'John', lastName: 'Doe', dob: '1985-05-12', gender: 'Male', status: 'Stable', admissionDate: '2023-11-15', primaryCare: 'Dr. Sarah Connor' },
  { id: 'P002', firstName: 'Jane', lastName: 'Smith', dob: '1992-08-22', gender: 'Female', status: 'Observation', admissionDate: '2023-11-18', primaryCare: 'Dr. Mike Ross' },
  { id: 'P003', firstName: 'Robert', lastName: 'Johnson', dob: '1960-01-30', gender: 'Male', status: 'Critical', admissionDate: '2023-11-19', primaryCare: 'Dr. Sarah Connor' },
  { id: 'P004', firstName: 'Emily', lastName: 'Davis', dob: '2005-04-10', gender: 'Female', status: 'Stable', admissionDate: '2023-11-10', primaryCare: 'Dr. Lisa Cuddy' },
  { id: 'P005', firstName: 'Michael', lastName: 'Wilson', dob: '1978-11-03', gender: 'Male', status: 'Observation', admissionDate: '2023-11-17', primaryCare: 'Dr. Sarah Connor' },
  { id: 'P006', firstName: 'Olivia', lastName: 'Brown', dob: '1995-12-14', gender: 'Female', status: 'Stable', admissionDate: '2023-11-21', primaryCare: 'Dr. Sarah Connor' },
  { id: 'P007', firstName: 'William', lastName: 'Taylor', dob: '1952-03-25', gender: 'Male', status: 'Critical', admissionDate: '2023-11-22', primaryCare: 'Dr. Sarah Connor' },
  { id: 'P008', firstName: 'Sophia', lastName: 'Anderson', dob: '1988-07-08', gender: 'Female', status: 'Observation', admissionDate: '2023-11-22', primaryCare: 'Dr. Lisa Cuddy' },
  { id: 'P009', firstName: 'James', lastName: 'Thomas', dob: '2001-09-12', gender: 'Male', status: 'Stable', admissionDate: '2023-11-23', primaryCare: 'Dr. Mike Ross' },
  { id: 'P010', firstName: 'Isabella', lastName: 'Martinez', dob: '1974-02-18', gender: 'Female', status: 'Stable', admissionDate: '2023-11-23', primaryCare: 'Dr. Sarah Connor' },
  { id: 'P011', firstName: 'Ethan', lastName: 'Hunt', dob: '1970-07-03', gender: 'Male', status: 'Stable', admissionDate: '2023-11-24', primaryCare: 'Dr. Mike Ross' },
  { id: 'P012', firstName: 'Natasha', lastName: 'Romanoff', dob: '1984-11-22', gender: 'Female', status: 'Observation', admissionDate: '2023-11-24', primaryCare: 'Dr. Lisa Cuddy' },
  { id: 'P013', firstName: 'Bruce', lastName: 'Wayne', dob: '1972-02-19', gender: 'Male', status: 'Stable', admissionDate: '2023-11-25', primaryCare: 'Dr. Sarah Connor' },
  { id: 'P014', firstName: 'Wanda', lastName: 'Maximoff', dob: '1989-02-10', gender: 'Female', status: 'Critical', admissionDate: '2023-11-25', primaryCare: 'Dr. Sarah Connor' },
  { id: 'P015', firstName: 'Tony', lastName: 'Stark', dob: '1970-05-29', gender: 'Male', status: 'Stable', admissionDate: '2023-11-25', primaryCare: 'Dr. Mike Ross' }
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: 'L001', timestamp: '2023-11-20 15:45:12', user: 'Marcus Wright', action: 'Login Success', resource: 'Auth System', status: 'Success' },
  { id: 'L002', timestamp: '2023-11-20 15:40:05', user: 'Elena Gilbert', action: 'Update Patient Records', resource: 'Patient P005', status: 'Success' },
  { id: 'L003', timestamp: '2023-11-20 15:35:50', user: 'Dr. Sarah Connor', action: 'Access Denied', resource: 'Audit Logs', status: 'Warning' },
  { id: 'L004', timestamp: '2023-11-20 15:30:22', user: 'Alaric Saltzman', action: 'Report Export', resource: 'Compliance Summary', status: 'Success' },
  { id: 'L005', timestamp: '2023-11-20 15:25:00', user: 'Marcus Wright', action: 'Create New User', resource: 'User ID: 15', status: 'Success' }
];

export const MOCK_COMPLIANCE: ComplianceItem[] = [
  { id: 'C1', title: 'Data Encryption at Rest', category: 'HIPAA', status: 'Compliant', description: 'All PHI data must be encrypted using AES-256.' },
  { id: 'C2', title: 'Access Control Logs', category: 'HIPAA', status: 'Compliant', description: 'Review logs for unauthorized access to patient data.' },
  { id: 'C3', title: 'Software Patch Management', category: 'GxP', status: 'In Progress', description: 'Quarterly patch updates for clinical systems.' },
  { id: 'C4', title: 'Disaster Recovery Plan', category: 'GDPR', status: 'Non-Compliant', description: 'Off-site backup verification pending for Q4.' }
];

export const CHART_DATA = [
  { name: 'Jan', admissions: 40, discharges: 24, alerts: 10 },
  { name: 'Feb', admissions: 30, discharges: 13, alerts: 15 },
  { name: 'Mar', admissions: 20, discharges: 98, alerts: 5 },
  { name: 'Apr', admissions: 27, discharges: 39, alerts: 20 },
  { name: 'May', admissions: 18, discharges: 48, alerts: 12 },
  { name: 'Jun', admissions: 23, discharges: 38, alerts: 8 },
];
