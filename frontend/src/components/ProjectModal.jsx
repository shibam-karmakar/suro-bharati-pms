import React, { useState } from 'react';
import { FolderPlus, X } from 'lucide-react';
import { TODAY_STR } from '../utils/helpers';

export default function ProjectModal({ teamMembers, onClose, onSave }) {
  const [form, setForm] = useState({
    name: '',
    category: 'Cultural Events',
    lead: teamMembers[0]?.name || 'Ananya Sen',
    startDate: TODAY_STR,
    deadline: '2027-01-30',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.description) return;
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 bg-maroon-900 text-white flex items-center justify-between">
          <h3 className="font-bold text-base flex items-center gap-2">
            <FolderPlus className="w-4 h-4 text-amber-400" />
            <span>Create New Project</span>
          </h3>
          <button onClick={onClose} className="text-amber-200 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Project Name *</label>
            <input
              required
              placeholder="e.g., Basanta Utsav Cultural Evening 2027"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Department / Category</label>
              <select
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 bg-white"
              >
                <option value="Cultural Events">Cultural Events</option>
                <option value="Academic & Exams">Academic & Exams</option>
                <option value="Workshops & Seminars">Workshops & Seminars</option>
                <option value="Administration & IT">Administration & IT</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Project Lead *</label>
              <select
                value={form.lead}
                onChange={e => setForm({ ...form, lead: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 bg-white"
              >
                {teamMembers.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Start Date *</label>
              <input type="date" required value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Target Deadline *</label>
              <input type="date" required value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Project Objectives & Scope *</label>
            <textarea
              rows="3"
              required
              placeholder="Briefly describe goals, venue, and key deliverables..."
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-maroon-800 hover:bg-maroon-900 text-white text-sm font-semibold">Create Project</button>
          </div>
        </form>
      </div>
    </div>
  );
}
