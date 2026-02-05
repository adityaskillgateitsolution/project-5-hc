import { useState, useEffect, useCallback } from 'react';
import { UserRole, User, Patient } from '../types';
import { MOCK_USERS, MOCK_PATIENTS } from './mock-data';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: string;
  read: boolean;
  path?: string;
}

// Global scope state to persist across hook calls
let currentRole: UserRole = (localStorage.getItem('portal_role') as UserRole) || UserRole.ADMIN;
let currentUser: User = MOCK_USERS.find(u => u.role === currentRole) || MOCK_USERS[1];
let globalSearchQuery: string = '';
let patients: Patient[] = [...MOCK_PATIENTS];
let notifications: Notification[] = [
  { id: 'n1', title: 'System Update', message: 'HIPAA Compliance Engine v4.2 successfully deployed.', type: 'info', timestamp: '10m ago', read: false, path: '/compliance' },
  { id: 'n2', title: 'Security Alert', message: 'Unusual login attempt detected from IP 192.168.1.45', type: 'warning', timestamp: '1h ago', read: false, path: '/audit-logs' },
  { id: 'n3', title: 'Backup Successful', message: 'Nightly database backup completed with zero errors.', type: 'success', timestamp: '4h ago', read: true, path: '/' }
];

const listeners = new Set<() => void>();

export const useStore = () => {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handleChange = () => setTick(t => t + 1);
    listeners.add(handleChange);
    return () => { listeners.delete(handleChange); };
  }, []);

  const setRole = useCallback((role: UserRole) => {
    currentRole = role;
    currentUser = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[1];
    localStorage.setItem('portal_role', role);
    listeners.forEach(l => l());
  }, []);

  const setGlobalSearch = useCallback((query: string) => {
    globalSearchQuery = query;
    listeners.forEach(l => l());
  }, []);

  const addNotification = useCallback((title: string, message: string, type: Notification['type'] = 'info', path?: string) => {
    const newNote: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      type,
      timestamp: 'Just now',
      read: false,
      path
    };
    notifications = [newNote, ...notifications];
    listeners.forEach(l => l());
  }, []);

  const markNotificationsRead = useCallback(() => {
    notifications = notifications.map(n => ({ ...n, read: true }));
    listeners.forEach(l => l());
  }, []);

  const addPatient = useCallback((newPatient: Patient) => {
    patients = [newPatient, ...patients];
    listeners.forEach(l => l());
  }, []);

  return {
    role: currentRole,
    user: currentUser,
    isDarkMode: false, // Permanently set to light mode for stability after user request to remove toggle
    globalSearchQuery,
    notifications,
    patients,
    setRole,
    setGlobalSearch,
    addNotification,
    markNotificationsRead,
    addPatient
  };
};