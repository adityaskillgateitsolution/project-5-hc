
import React, { useState } from 'react';
import { ShieldCheck, Lock, Globe, FileCheck, CheckCircle2, CircleDashed, AlertCircle, Download, FileText, Clock, UserPlus } from 'lucide-react';
import { MOCK_COMPLIANCE } from '../lib/mock-data';
import { PermissionGuard } from '../components/PermissionGuard';
import { useStore } from '../lib/store';

const CategoryIcon = ({ category }: { category: string }) => {
  switch (category) {
    case 'HIPAA': return <Lock size={20} className="text-blue-500" />;
    case 'GxP': return <ShieldCheck size={20} className="text-purple-500" />;
    case 'GDPR': return <Globe size={20} className="text-emerald-500" />;
    default: return <FileCheck size={20} />;
  }
};

export const Compliance: React.FC = () => {
  const { addNotification } = useStore();
  const [activeTab, setActiveTab] = useState<'status' | 'history'>('status');

  const handleGenerateReport = () => {
    addNotification('PDF Report Generated', 'Enterprise Compliance Audit Summary (v2023.Q4) ready for download.', 'success', '/compliance');
  };

  const handleAssignAuditor = (itemTitle: string) => {
    addNotification('Auditor Assigned', `Senior Auditor Alaric Saltzman assigned to "${itemTitle}".`, 'info', '/users');
  };

  const handleViewEvidence = (itemTitle: string) => {
    addNotification('Vault Accessed', `Evidence package for "${itemTitle}" retrieved and decrypted.`, 'info');
    alert(`[SECURE VAULT] Displaying encrypted evidence for: ${itemTitle}\n\n1. AES-256 Validation Log\n2. PHI Access Audit\n3. Quarterly Patch Cert`);
  };

  return (
    <PermissionGuard permission="MANAGE_COMPLIANCE">
      <div className="space-y-8 animate-in zoom-in-95 duration-500">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black dark:text-white tracking-tighter">Governance Vault</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Monitoring enterprise risk and regulatory alignment.</p>
          </div>
          <button 
            onClick={handleGenerateReport}
            className="flex items-center gap-3 px-8 py-4 bg-slate-950 text-white dark:bg-blue-600 rounded-[1.5rem] font-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-500/10"
          >
            <FileText size={20} />
            Generate Compliance PDF
          </button>
        </div>

        <div className="flex border-b border-slate-200 dark:border-slate-800 gap-8 mb-4">
           <button 
             onClick={() => setActiveTab('status')}
             className={`pb-4 text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === 'status' ? 'text-blue-600' : 'text-slate-400'}`}
           >
             Checklist Status
             {activeTab === 'status' && <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded-full" />}
           </button>
           <button 
             onClick={() => setActiveTab('history')}
             className={`pb-4 text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === 'history' ? 'text-blue-600' : 'text-slate-400'}`}
           >
             Audit History
             {activeTab === 'history' && <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded-full" />}
           </button>
        </div>

        {activeTab === 'status' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold dark:text-white flex items-center gap-2 tracking-tight">
                  <FileCheck size={24} className="text-blue-600" />
                  Active Regulatory Roadmap
                </h2>
                <span className="text-[10px] font-black uppercase text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-lg">Last verified: Today, 08:30 AM</span>
              </div>
              {MOCK_COMPLIANCE.map((item) => (
                <div key={item.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 flex items-start gap-6 hover:border-blue-500/30 transition-all shadow-sm group relative overflow-hidden">
                  <div className="mt-1 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 transition-colors group-hover:bg-blue-50 group-hover:border-blue-100 flex-shrink-0">
                    <CategoryIcon category={item.category} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-black text-xl dark:text-white group-hover:text-blue-600 transition-colors tracking-tight">{item.title}</h3>
                      <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.1em] border-2 ${
                        item.status === 'Compliant' ? 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-800 dark:text-emerald-400' :
                        item.status === 'Non-Compliant' ? 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-900/10 dark:border-rose-800 dark:text-rose-400' :
                        'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/10 dark:border-blue-800 dark:text-blue-400'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed font-medium mb-4">{item.description}</p>
                    <div className="flex gap-3">
                       <button 
                         onClick={() => handleViewEvidence(item.title)}
                         className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline"
                       >
                         View Evidence (3)
                       </button>
                       <span className="text-slate-200 dark:text-slate-700">|</span>
                       <button 
                         onClick={() => handleAssignAuditor(item.title)}
                         className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 flex items-center gap-1"
                       >
                         <UserPlus size={10} /> Assign Auditor
                       </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-8">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
                <h3 className="font-black text-lg dark:text-white mb-8 tracking-tight">Security Aggregate</h3>
                <div className="space-y-8">
                  {[
                    { label: 'HIPAA Readiness', value: 100, color: 'bg-emerald-500' },
                    { label: 'GxP Validation', value: 85, color: 'bg-blue-500' },
                    { label: 'SOC2 Type II', value: 62, color: 'bg-amber-500' },
                  ].map((stat, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs font-black uppercase tracking-widest mb-3">
                        <span className="text-slate-400">{stat.label}</span>
                        <span className="dark:text-white">{stat.value}%</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
                        <div className={`${stat.color} h-full rounded-full transition-all duration-1000 shadow-lg`} style={{ width: `${stat.value}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-500/20 group">
                <div className="relative z-10 space-y-4">
                  <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-black uppercase tracking-widest">Board Audit</div>
                  <h4 className="font-black text-2xl tracking-tighter leading-none">Upcoming Federal Inspection</h4>
                  <p className="text-indigo-100 text-sm font-medium opacity-80">Site visit scheduled for Dec 15th, 2023. Ensure all clinical logs are sanitized.</p>
                  <button className="w-full py-4 bg-white text-indigo-700 font-black rounded-2xl text-sm hover:bg-indigo-50 transition-all hover:scale-105 active:scale-95 shadow-lg">
                    Final Prep Check
                  </button>
                </div>
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-indigo-400 rounded-full opacity-20 blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center">
             <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
               <Clock size={40} />
             </div>
             <h3 className="text-2xl font-black dark:text-white tracking-tight mb-2">Historical Audit Feed</h3>
             <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto font-medium">No previous historical reports found for the selected period. New reports will appear here after site validation.</p>
          </div>
        )}
      </div>
    </PermissionGuard>
  );
};
