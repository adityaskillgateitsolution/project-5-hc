
import React, { useState } from 'react';
import { Download, Search, Info, CheckCircle, AlertTriangle, Clock, RefreshCcw } from 'lucide-react';
import { MOCK_AUDIT_LOGS } from '../lib/mock-data';
import { PermissionGuard } from '../components/PermissionGuard';
import { useStore } from '../lib/store';

export const AuditLogs: React.FC = () => {
  const { addNotification } = useStore();
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      addNotification('Export Complete', 'Audit report (PDF/CSV) successfully generated and encrypted.', 'success');
    }, 1500);
  };

  return (
    <PermissionGuard permission="VIEW_AUDIT_LOGS">
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black dark:text-white tracking-tighter">System Audit</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Immutable sequence of all high-privilege system operations.</p>
          </div>
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className={`flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl text-slate-700 dark:text-slate-300 text-sm font-black transition-all shadow-sm ${isExporting ? 'opacity-70 cursor-not-allowed' : 'hover:border-blue-500 hover:text-blue-600'}`}
          >
            {isExporting ? <RefreshCcw size={18} className="animate-spin" /> : <Download size={18} />}
            {isExporting ? 'Generating...' : 'Export Security CSV'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl flex items-center gap-5 shadow-sm">
            <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center border border-emerald-200 dark:border-emerald-800">
              <CheckCircle size={28} />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Auth Success</p>
              <p className="text-2xl font-black dark:text-white">99.8%</p>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl flex items-center gap-5 shadow-sm">
            <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center border border-amber-200 dark:border-amber-800">
              <AlertTriangle size={28} />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Escalations</p>
              <p className="text-2xl font-black dark:text-white">12 Events</p>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl flex items-center gap-5 shadow-sm">
            <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center border border-blue-200 dark:border-blue-800">
              <Clock size={28} />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Archival Status</p>
              <p className="text-2xl font-black dark:text-white tracking-tighter">7Y Encrypted</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4">
             <div className="flex-1 relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Filter logs by User ID, Action, or Protocol..." 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl pl-12 pr-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white"
                />
             </div>
             <button className="flex items-center gap-2 px-6 py-3 bg-slate-100 dark:bg-slate-800 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-500 hover:bg-slate-200 transition-colors">
               <RefreshCcw size={14} /> Refresh Logs
             </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                  <th className="px-8 py-5">Event Timestamp</th>
                  <th className="px-8 py-5">Principal Actor</th>
                  <th className="px-8 py-5">Operation</th>
                  <th className="px-8 py-5">Target Resource</th>
                  <th className="px-8 py-5">Result</th>
                  <th className="px-8 py-5 text-right">Context</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {MOCK_AUDIT_LOGS.map((log) => (
                  <tr key={log.id} className="text-sm dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <td className="px-8 py-5 font-mono text-[11px] text-slate-400">{log.timestamp}</td>
                    <td className="px-8 py-5 font-bold tracking-tight">{log.user}</td>
                    <td className="px-8 py-5 font-medium">{log.action}</td>
                    <td className="px-8 py-5">
                      <span className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-lg font-mono text-[10px] uppercase font-bold border border-blue-100 dark:border-blue-800">{log.resource}</span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2 font-black text-[10px] uppercase tracking-widest">
                        <div className={`w-2 h-2 rounded-full ${
                          log.status === 'Success' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 
                          log.status === 'Warning' ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]'
                        }`} />
                        {log.status}
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-xl text-slate-400 hover:text-blue-500 transition-all shadow-sm">
                        <Info size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PermissionGuard>
  );
};
