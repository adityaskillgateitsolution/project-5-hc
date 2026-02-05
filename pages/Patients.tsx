
import React, { useState, useMemo } from 'react';
import { Search, Filter, MoreHorizontal, UserPlus, FileText, Calendar, Edit3, X, Check, Clock, ShieldCheck } from 'lucide-react';
import { PermissionGuard } from '../components/PermissionGuard';
import { useStore } from '../lib/store';
import { hasPermission } from '../lib/permissions';
import { Modal } from '../components/Modal';

export const Patients: React.FC = () => {
  const { role, user, addNotification, globalSearchQuery, patients, addPatient } = useStore();
  const [localSearchTerm, setLocalSearchTerm] = useState('');
  const [isAdmitModalOpen, setIsAdmitModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    unit: 'Cardiology',
    dob: '',
    gender: 'Male' as any
  });

  const canEdit = hasPermission(role, 'WRITE_PATIENTS');

  const filteredPatients = useMemo(() => {
    const term = (localSearchTerm || globalSearchQuery).toLowerCase();
    return patients.filter(p => {
      const matchesSearch = `${p.firstName} ${p.lastName}`.toLowerCase().includes(term) || p.id.toLowerCase().includes(term);
      const matchesFilter = statusFilter === 'all' || p.status.toLowerCase() === statusFilter.toLowerCase();
      return matchesSearch && matchesFilter;
    });
  }, [localSearchTerm, globalSearchQuery, statusFilter, patients]);

  const handleAdmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `P${(patients.length + 1).toString().padStart(3, '0')}`;
    const newPatient = {
      id: newId,
      firstName: formData.firstName,
      lastName: formData.lastName,
      dob: formData.dob || '1990-01-01',
      gender: formData.gender,
      status: 'Observation' as any,
      admissionDate: new Date().toISOString().split('T')[0],
      primaryCare: `Dr. ${user.name.split(' ').pop()}`
    };

    addPatient(newPatient);
    setIsAdmitModalOpen(false);
    addNotification('Patient Admitted', `New record for ${formData.firstName} ${formData.lastName} (${newId}) generated.`, 'success', '/patients');
    setFormData({ firstName: '', lastName: '', unit: 'Cardiology', dob: '', gender: 'Male' });
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-black dark:text-white tracking-tighter">Clinical Records</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm md:text-base">Manage and monitor current inpatient and outpatient status.</p>
        </div>
        <div className="flex items-center gap-3 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide">
          <div className="flex p-1 bg-slate-200/50 dark:bg-slate-800/50 rounded-xl shrink-0">
             <button 
               onClick={() => setStatusFilter('all')}
               className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${statusFilter === 'all' ? 'bg-white dark:bg-slate-700 shadow-sm dark:text-white' : 'text-slate-500'}`}
             >
               All
             </button>
             <button 
               onClick={() => setStatusFilter('critical')}
               className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${statusFilter === 'critical' ? 'bg-rose-500 text-white shadow-sm' : 'text-slate-500'}`}
             >
               Critical
             </button>
             <button 
               onClick={() => setStatusFilter('stable')}
               className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${statusFilter === 'stable' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-500'}`}
             >
               Stable
             </button>
          </div>
          <PermissionGuard permission="WRITE_PATIENTS" fallback={null}>
            <button 
              onClick={() => setIsAdmitModalOpen(true)}
              className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-2xl text-sm font-black hover:bg-blue-700 transition-all shadow-lg shrink-0"
            >
              <UserPlus size={18} />
              New Admission
            </button>
          </PermissionGuard>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] overflow-hidden shadow-xl">
        <div className="p-4 md:p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between bg-slate-50/50 dark:bg-slate-900/50 gap-4">
          <div className="relative w-full max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name, UID, or physician..." 
              value={localSearchTerm}
              onChange={(e) => setLocalSearchTerm(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl pl-12 pr-4 py-3 text-sm font-medium outline-none focus:border-blue-500/50 transition-all dark:text-white"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 hover:text-blue-500 transition-colors shadow-sm flex items-center justify-center gap-2">
              <Filter size={20} />
              <span className="md:hidden text-xs font-bold uppercase tracking-widest">Filter</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                <th className="px-8 py-5">Verified Identity</th>
                <th className="px-8 py-5">Triage Status</th>
                <th className="px-8 py-5">Date of Birth</th>
                <th className="px-8 py-5">Medical Supervision</th>
                <th className="px-8 py-5 text-right">Settings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center font-black text-lg border border-slate-200 dark:border-slate-700 transition-all">
                        {patient.firstName[0]}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{patient.firstName} {patient.lastName}</p>
                        <p className="text-[10px] font-mono text-slate-400 uppercase tracking-tighter">UID: {patient.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border-2 ${
                      patient.status === 'Stable' 
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-100/50 dark:bg-emerald-900/20 dark:border-emerald-800 dark:text-emerald-400' 
                        : patient.status === 'Critical'
                        ? 'bg-rose-50 text-rose-600 border-rose-100/50 dark:bg-rose-900/20 dark:border-rose-800 dark:text-rose-400'
                        : 'bg-amber-50 text-amber-600 border-amber-100/50 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-400'
                    }`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm text-slate-600 dark:text-slate-400 font-bold">
                    {patient.dob}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-sm text-slate-900 dark:text-slate-300 font-semibold">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      {patient.primaryCare}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                      {canEdit && (
                        <button className="p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-blue-600 shadow-sm hover:scale-110 active:scale-95 transition-all">
                          <Edit3 size={18} />
                        </button>
                      )}
                      <button className="p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-400 shadow-sm hover:scale-110 active:scale-95 transition-all">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        isOpen={isAdmitModalOpen} 
        onClose={() => setIsAdmitModalOpen(false)}
        title="Institutional Admission Portal"
        footer={
          <>
            <button 
              onClick={() => setIsAdmitModalOpen(false)}
              className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors"
            >
              Discard
            </button>
            <button 
              onClick={handleAdmit}
              className="px-6 py-2.5 bg-blue-600 text-white text-sm font-black rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/20"
            >
              Sign & Authorize
            </button>
          </>
        }
      >
        <form className="space-y-6" id="admitForm" onSubmit={handleAdmit}>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div className="space-y-2">
               <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">First Name</label>
               <input 
                 required 
                 type="text" 
                 value={formData.firstName}
                 onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                 className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white" 
               />
             </div>
             <div className="space-y-2">
               <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Last Name</label>
               <input 
                 required 
                 type="text" 
                 value={formData.lastName}
                 onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                 className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white" 
               />
             </div>
           </div>
           <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
               <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">DOB</label>
               <input 
                 required 
                 type="date" 
                 value={formData.dob}
                 onChange={(e) => setFormData({...formData, dob: e.target.value})}
                 className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white text-xs" 
               />
             </div>
             <div className="space-y-2">
               <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Biological Gender</label>
               <select 
                 className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white text-xs"
                 value={formData.gender}
                 onChange={(e) => setFormData({...formData, gender: e.target.value as any})}
               >
                 <option value="Male">Male</option>
                 <option value="Female">Female</option>
                 <option value="Other">Other</option>
               </select>
             </div>
           </div>
           <div className="space-y-2">
             <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Designated Unit</label>
             <select 
               className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white"
               value={formData.unit}
               onChange={(e) => setFormData({...formData, unit: e.target.value})}
             >
               <option>Cardiology</option>
               <option>ICU / Critical Care</option>
               <option>Emergency</option>
               <option>Pediatrics</option>
             </select>
           </div>
           <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800 flex items-start gap-3">
             <ShieldCheck size={20} className="text-blue-500 flex-shrink-0 mt-0.5" />
             <p className="text-[10px] text-blue-700 dark:text-blue-400 leading-relaxed font-bold uppercase tracking-tight">
               By proceeding, you verify that all HIPAA compliance checks are passed.
             </p>
           </div>
        </form>
      </Modal>
    </div>
  );
};
