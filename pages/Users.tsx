
import React, { useState } from 'react';
import { UserPlus, Shield, UserCog, MoreVertical, ShieldCheck, Mail, Building, Key } from 'lucide-react';
import { MOCK_USERS } from '../lib/mock-data';
import { PermissionGuard } from '../components/PermissionGuard';
import { Modal } from '../components/Modal';
import { useStore } from '../lib/store';

export const Users: React.FC = () => {
  const { addNotification } = useStore();
  const [isProvisionModalOpen, setIsProvisionModalOpen] = useState(false);

  const handleProvision = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProvisionModalOpen(false);
    addNotification('Identity Provisioned', 'New user account created and activation email dispatched.', 'success');
  };

  return (
    <PermissionGuard permission="MANAGE_USERS">
      <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black dark:text-white tracking-tighter">Access Management</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Control institutional identity and Role-Based Access Controls (RBAC).</p>
          </div>
          <button 
            onClick={() => setIsProvisionModalOpen(true)}
            className="flex items-center gap-2 px-8 py-3.5 bg-blue-600 text-white rounded-[1.5rem] text-sm font-black hover:bg-blue-700 transition-all shadow-xl hover:scale-105 active:scale-95"
          >
            <UserPlus size={18} />
            Provision User
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
          <div className="xl:col-span-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
               <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Directory Services</h3>
               <div className="flex gap-2">
                 <button className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-500">Active (4)</button>
                 <button className="px-3 py-1 border border-transparent rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600">Pending</button>
               </div>
            </div>
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-50 dark:border-slate-800">
                  <th className="px-8 py-5">Verified Identity</th>
                  <th className="px-8 py-5">Authorization</th>
                  <th className="px-8 py-5">Operational Unit</th>
                  <th className="px-8 py-5">Last Activity</th>
                  <th className="px-8 py-5 text-right">Settings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
                {MOCK_USERS.map((user) => (
                  <tr key={user.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-black dark:text-white border border-slate-200 dark:border-slate-700">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white tracking-tight">{user.name}</p>
                          <p className="text-[10px] font-mono text-slate-400 lowercase">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800 rounded-full text-[10px] font-black uppercase tracking-widest">
                        <Shield size={12} />
                        {user.role}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm font-bold text-slate-600 dark:text-slate-400">{user.department}</td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {user.lastActive}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="p-2.5 hover:bg-white dark:hover:bg-slate-700 rounded-xl text-slate-400 opacity-0 group-hover:opacity-100 transition-all shadow-sm border border-transparent hover:border-slate-200 dark:hover:border-slate-600">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-8">
            <div className="bg-slate-950 dark:bg-blue-900/10 border border-slate-800 dark:border-blue-900/30 rounded-3xl p-8 text-white shadow-2xl">
               <div className="flex items-center gap-3 mb-8">
                 <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/20"><ShieldCheck size={24} /></div>
                 <h3 className="font-black text-xl tracking-tighter leading-none">Global RBAC Matrix</h3>
               </div>
               <div className="space-y-6">
                 {[
                   { label: 'Clinical Writes', value: 'High' },
                   { label: 'System Logs', value: 'Auditor+' },
                   { label: 'Billing Data', value: 'None' },
                   { label: 'API Integrations', value: 'Limited' }
                 ].map((p, i) => (
                   <div key={i} className="flex justify-between items-center py-2 border-b border-slate-800 dark:border-blue-900/20 last:border-0">
                      <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">{p.label}</span>
                      <span className={`text-[10px] font-black uppercase tracking-widest ${p.value === 'High' ? 'text-blue-400' : 'text-slate-500'}`}>{p.value}</span>
                   </div>
                 ))}
               </div>
               <button className="w-full mt-10 flex items-center justify-center gap-2 py-4 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-white/20 transition-all active:scale-95">
                 <UserCog size={18} />
                 Reconfigure Matrix
               </button>
            </div>
            
            <div className="p-6 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-3xl">
               <h4 className="text-amber-800 dark:text-amber-400 font-black text-xs uppercase tracking-widest mb-2">Audit Alert</h4>
               <p className="text-amber-700 dark:text-amber-500 text-xs leading-relaxed font-medium">3 inactive accounts haven't been rotated in 90 days. Governance protocols recommend immediate deprovisioning.</p>
            </div>
          </div>
        </div>

        <Modal 
          isOpen={isProvisionModalOpen} 
          onClose={() => setIsProvisionModalOpen(false)}
          title="Identity Provisioning Hub"
          footer={
            <>
              <button onClick={() => setIsProvisionModalOpen(false)} className="px-6 py-2.5 text-sm font-bold text-slate-500">Cancel</button>
              <button onClick={handleProvision} className="px-8 py-3 bg-blue-600 text-white text-sm font-black rounded-xl hover:bg-blue-700 shadow-xl shadow-blue-500/10">Authorize Activation</button>
            </>
          }
        >
          <form className="space-y-6" onSubmit={handleProvision}>
             <div className="space-y-2">
               <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2"><Mail size={12} /> Institutional Email</label>
               <input required type="email" placeholder="user@healsecure.com" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white" />
             </div>
             <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2"><Key size={12} /> Access Level</label>
                 <select className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white font-bold text-xs uppercase">
                   <option>Doctor</option>
                   <option>Nurse</option>
                   <option>Admin</option>
                   <option>Auditor</option>
                 </select>
               </div>
               <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2"><Building size={12} /> Department</label>
                 <input required type="text" placeholder="Cardiology" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white" />
               </div>
             </div>
             <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center gap-4 text-slate-400">
                <Shield size={20} />
                <span className="text-[10px] font-black uppercase tracking-widest">Multi-Factor Auth (Enforced)</span>
             </div>
          </form>
        </Modal>
      </div>
    </PermissionGuard>
  );
};
