import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  ShieldCheck, 
  ClipboardList, 
  UserCog, 
  Bell, 
  Search,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Hospital,
  Clock,
  Check,
  User as UserIcon
} from 'lucide-react';
import { useStore, Notification } from '../lib/store';
import { hasPermission } from '../lib/permissions';

interface LayoutProps {
  children: React.ReactNode;
}

const SidebarLink = ({ 
  to, 
  icon: Icon, 
  label, 
  permission, 
  collapsed, 
  onClick 
}: { 
  to: string, 
  icon: any, 
  label: string, 
  permission?: any, 
  collapsed: boolean,
  onClick?: () => void
}) => {
  const { role } = useStore();
  const location = useLocation();
  const isActive = location.pathname === to;

  if (permission && !hasPermission(role, permission)) return null;

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 mb-1 group relative ${
        isActive 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/40 hover:text-blue-600 dark:hover:text-blue-400'
      }`}
    >
      <Icon size={22} className={`${isActive ? 'text-white' : 'group-hover:scale-110 transition-transform'}`} />
      {!collapsed && <span className="font-semibold whitespace-nowrap">{label}</span>}
      {collapsed && (
        <div className="absolute left-16 px-3 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-xl border border-slate-700">
          {label}
        </div>
      )}
    </Link>
  );
};

const NotificationItem = ({ note, onClick }: { note: Notification, onClick: () => void }) => {
  const bgColor = {
    info: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    warning: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
    success: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
    error: 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400',
  }[note.type];

  return (
    <div 
      onClick={onClick}
      className={`p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-100 dark:border-slate-800 last:border-0 cursor-pointer ${!note.read ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`}
    >
      <div className="flex gap-3">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${bgColor}`}>
          {note.type === 'success' ? <Check size={16} /> : <Clock size={16} />}
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{note.title}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{note.message}</p>
          <p className="text-[10px] text-slate-400 mt-2 uppercase font-semibold">{note.timestamp}</p>
        </div>
      </div>
    </div>
  );
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { role, user, notifications, markNotificationsRead, globalSearchQuery, setGlobalSearch, setRole } = useStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNoteClick = (path?: string) => {
    if (path) {
      navigate(path);
      setIsNotificationsOpen(false);
      setIsMobileMenuOpen(false);
    }
  };

  const SidebarContent = (collapsed: boolean, onLinkClick?: () => void) => (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 transition-colors">
      <div className={`p-6 flex items-center gap-3 border-b border-slate-200/60 dark:border-slate-800/60 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
          <Hospital size={24} />
        </div>
        {!collapsed && (
          <div className="flex flex-col">
            <h1 className="text-lg font-black dark:text-white tracking-tighter leading-none">HealSecure</h1>
            <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mt-1">Enterprise Cloud</span>
          </div>
        )}
      </div>

      <nav className="flex-1 p-4 overflow-y-auto space-y-1">
        <SidebarLink to="/" icon={LayoutDashboard} label="Dashboard" permission="VIEW_DASHBOARD" collapsed={collapsed} onClick={onLinkClick} />
        <SidebarLink to="/patients" icon={Users} label="Patients" permission="READ_PATIENTS" collapsed={collapsed} onClick={onLinkClick} />
        <SidebarLink to="/compliance" icon={ShieldCheck} label="Compliance" permission="MANAGE_COMPLIANCE" collapsed={collapsed} onClick={onLinkClick} />
        <SidebarLink to="/audit-logs" icon={ClipboardList} label="Audit Logs" permission="VIEW_AUDIT_LOGS" collapsed={collapsed} onClick={onLinkClick} />
        <SidebarLink to="/users" icon={UserCog} label="Management" permission="MANAGE_USERS" collapsed={collapsed} onClick={onLinkClick} />
      </nav>

      <div className="p-4 border-t border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/30">
        <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-white border border-white/10 shadow-sm">
            {user.name.charAt(0)}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate dark:text-white tracking-tight">{user.name}</p>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                <p className="text-[10px] uppercase font-black text-slate-500 tracking-widest">{user.role}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950 transition-colors overflow-x-hidden">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <Hospital size={18} />
          </div>
          <span className="font-black dark:text-white tracking-tighter">HealSecure</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all"
            aria-label="Open Navigation"
          >
            <Menu size={26} />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      <div 
        className={`md:hidden fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} 
        onClick={() => setIsMobileMenuOpen(false)}
      />
      <aside className={`md:hidden fixed top-0 right-0 h-full w-72 bg-white dark:bg-slate-900 z-[70] shadow-2xl transition-transform duration-300 ease-in-out flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">Governance Menu</h2>
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
          >
            <X size={26} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {SidebarContent(false, () => setIsMobileMenuOpen(false))}
        </div>

        <div className="p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 space-y-4">
           <div className="flex items-center gap-2 mb-2">
             <UserIcon size={14} className="text-slate-400" />
             <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Simulated Authority</p>
           </div>
           <div className="grid grid-cols-2 gap-2">
             {['ADMIN', 'DOCTOR', 'NURSE', 'AUDITOR'].map((r) => (
               <button 
                 key={r}
                 onClick={() => setRole(r as any)}
                 className={`px-3 py-2.5 text-[10px] font-black rounded-xl transition-all border ${
                   role === r 
                     ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/20' 
                     : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-blue-500/50'
                 }`}
               >
                 {r}
               </button>
             ))}
           </div>
        </div>
      </aside>

      {/* Desktop Sidebar */}
      <aside 
        className={`hidden md:block sticky top-0 h-screen transition-all duration-300 border-r border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900 z-40 ${
          isSidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        {SidebarContent(!isSidebarOpen)}
        
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute -right-4 top-20 bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 rounded-full p-1.5 shadow-lg hover:shadow-xl text-slate-600 dark:text-slate-400 transition-all hover:scale-110 active:scale-90"
        >
          {isSidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Desktop Header */}
        <header className="hidden md:flex h-16 border-b border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-8 sticky top-0 z-30 items-center justify-between transition-colors">
          <div className="flex items-center gap-4 bg-slate-100/50 dark:bg-slate-800/50 px-4 py-2 rounded-2xl w-full max-w-md transition-all focus-within:ring-2 focus-within:ring-blue-500/20 border border-transparent focus-within:border-blue-500/30">
            <Search size={18} className="text-slate-400" />
            <input 
              type="text" 
              placeholder="System search (Ctrl+K)..." 
              value={globalSearchQuery}
              onChange={(e) => setGlobalSearch(e.target.value)}
              className="bg-transparent border-none outline-none text-sm w-full dark:text-white placeholder:text-slate-400 font-medium"
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 border border-slate-200 dark:border-slate-700/50 rounded-xl p-1 bg-white/50 dark:bg-slate-800/30">
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="bg-transparent text-[10px] font-black uppercase tracking-widest px-2 py-1 outline-none dark:text-white cursor-pointer"
              >
                <option value="ADMIN">ADMIN</option>
                <option value="DOCTOR">DOCTOR</option>
                <option value="NURSE">NURSE</option>
                <option value="AUDITOR">AUDITOR</option>
              </select>
            </div>

            <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 mx-1"></div>
            
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => {
                  setIsNotificationsOpen(!isNotificationsOpen);
                  if (!isNotificationsOpen) markNotificationsRead();
                }}
                className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 relative transition-all active:scale-95 border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900 animate-pulse"></span>
                )}
              </button>

              {isNotificationsOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-[100]">
                  <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <h4 className="font-black text-slate-900 dark:text-white tracking-tighter">Enterprise Alerts</h4>
                    <span className="text-[10px] bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full font-black uppercase tracking-widest">{unreadCount} New</span>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map(note => (
                        <NotificationItem 
                          key={note.id} 
                          note={note} 
                          onClick={() => handleNoteClick(note.path)}
                        />
                      ))
                    ) : (
                      <div className="p-10 text-center text-slate-400 italic text-sm">No new alerts found</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 md:p-8 max-w-[1600px] mx-auto w-full flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};