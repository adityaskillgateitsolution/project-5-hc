
import React from 'react';
import { 
  Users, 
  Activity, 
  ShieldCheck, 
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  ExternalLink
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip
} from 'recharts';
import { CHART_DATA } from '../lib/mock-data';
import { useStore } from '../lib/store';

const StatCard = ({ title, value, icon: Icon, color, trend, trendValue }: any) => (
  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden relative">
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className={`p-3.5 rounded-2xl ${color} shadow-lg shadow-current/20 group-hover:scale-110 transition-transform`}>
        <Icon size={24} className="text-white" />
      </div>
      <div className={`flex items-center gap-1 text-xs font-black uppercase tracking-widest ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
        {trendValue}
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
      </div>
    </div>
    <div className="relative z-10">
      <h3 className="text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest">{title}</h3>
      <p className="text-2xl md:text-3xl font-black dark:text-white mt-1 tracking-tighter">{value}</p>
    </div>
    <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full opacity-[0.03] ${color}`}></div>
  </div>
);

export const Dashboard: React.FC = () => {
  const { isDarkMode, addNotification } = useStore();

  const handleResolveAlert = () => {
    addNotification('Alert Resolved', 'The HIPAA Q4 backup alert has been cleared by administrative override.', 'success');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-5xl font-black dark:text-white tracking-tighter">Command Center</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium text-sm md:text-base">Real-time enterprise monitoring and clinical analytics.</p>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white dark:bg-slate-900 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm w-fit">
          <Clock size={14} className="text-blue-500" />
          System Pulse: Live
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard title="Patient Census" value="1,284" icon={Users} color="bg-blue-600" trend="up" trendValue="+12%" />
        <StatCard title="Active Protocols" value="48" icon={Activity} color="bg-indigo-600" trend="down" trendValue="-5%" />
        <StatCard title="Compliance Health" value="98.2%" icon={ShieldCheck} color="bg-emerald-600" trend="up" trendValue="+0.4%" />
        <StatCard title="Security Events" value="3" icon={AlertTriangle} color="bg-rose-600" trend="down" trendValue="-24%" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="xl:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div>
              <h3 className="font-black text-xl dark:text-white tracking-tight">Clinical Load Trends</h3>
              <p className="text-xs text-slate-500 font-medium">Admissions vs Discharges (Rolling 6 Months)</p>
            </div>
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl w-fit">
              <button className="px-4 py-1.5 text-[10px] font-black uppercase tracking-widest bg-white dark:bg-slate-700 rounded-lg shadow-sm dark:text-white transition-all">Monthly</button>
              <button className="px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-all">Weekly</button>
            </div>
          </div>
          <div className="h-[250px] md:h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorAdmissions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#1e293b' : '#f1f5f9'} />
                <XAxis 
                  dataKey="name" 
                  stroke="#94a3b8" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  dy={10} 
                  tick={{ fontWeight: 600 }}
                />
                <YAxis 
                  stroke="#94a3b8" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  dx={-10} 
                  tick={{ fontWeight: 600 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? '#0f172a' : '#fff', 
                    borderColor: isDarkMode ? '#334155' : '#e2e8f0',
                    borderRadius: '20px',
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                    border: 'none',
                    padding: '12px 16px'
                  }} 
                  itemStyle={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase' }}
                  labelStyle={{ fontSize: '10px', fontWeight: 900, marginBottom: '4px', color: '#94a3b8' }}
                />
                <Area type="monotone" dataKey="admissions" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorAdmissions)" />
                <Area type="monotone" dataKey="discharges" stroke="#94a3b8" strokeWidth={2} fillOpacity={0} strokeDasharray="6 6" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6 md:space-y-8">
          <div className="bg-slate-900 dark:bg-blue-900/10 border border-slate-800 dark:border-blue-900/30 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] text-white shadow-2xl overflow-hidden relative">
            <div className="flex justify-between items-start mb-6 relative z-10">
              <h3 className="font-black text-lg tracking-tight">Resource Flow</h3>
              <ExternalLink size={18} className="text-blue-400 cursor-pointer hover:text-blue-300 transition-colors" />
            </div>
            <div className="space-y-6 relative z-10">
              {[
                { label: 'ICU Capacity', value: 84, color: 'bg-blue-500' },
                { label: 'Operating Wings', value: 92, color: 'bg-indigo-500' },
                { label: 'Emergency Load', value: 42, color: 'bg-rose-500' },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2.5">
                    <span>{item.label}</span>
                    <span className="text-white">{item.value}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 dark:bg-slate-800/50 rounded-full overflow-hidden">
                    <div className={`${item.color} h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(59,130,246,0.3)]`} style={{ width: `${item.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-[80px] opacity-10"></div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-sm">
            <h3 className="font-black text-lg dark:text-white mb-6 tracking-tight">Hot Logs</h3>
            <div className="space-y-5">
              {[
                { actor: 'SY', event: 'Vault Backup', time: '2m', color: 'bg-blue-100 text-blue-600' },
                { actor: 'EB', event: 'Records Sync', time: '14m', color: 'bg-indigo-100 text-indigo-600' },
                { actor: 'DR', event: 'Auth Refresh', time: '1h', color: 'bg-slate-100 text-slate-600' },
              ].map((event, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black transition-all group-hover:scale-110 ${event.color} dark:bg-opacity-20`}>
                      {event.actor}
                    </div>
                    <div>
                      <p className="text-sm font-bold dark:text-white tracking-tight">{event.event}</p>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest opacity-60">System Log</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{event.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
