import React, { useState } from 'react';
import { FilePlus2, FileSpreadsheet, ExternalLink, X, FileCheck, ShieldCheck } from 'lucide-react';
import { formatDate } from '../utils/helpers';

export default function Documents({ documents, projects, teamMembers, onAddDocument }) {
  const [filterProj, setFilterProj] = useState('ALL');
  const [showAddModal, setShowAddModal] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);

  const [form, setForm] = useState({
    title: '',
    projectId: projects[0]?.id || 'p1',
    type: 'PDF Schedule',
    uploader: teamMembers[0]?.name || 'Ananya Sen',
    summary: ''
  });

  const getProjectName = (id) => projects.find(p => p.id === id)?.name || 'General Initiative';
  const filtered = documents.filter(d => filterProj === 'ALL' || d.projectId === filterProj);

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title || !form.summary) return;
    onAddDocument(form);
    setForm({ ...form, title: '', summary: '' });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Project Document Repository</h3>
          <p className="text-xs text-slate-500">Organize schedules, exam syllabi, budgets, artist lists, and circulars by project.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select value={filterProj} onChange={e => setFilterProj(e.target.value)} className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50">
            <option value="ALL">All Projects</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 rounded-xl bg-maroon-800 hover:bg-maroon-900 text-white text-xs sm:text-sm font-medium flex items-center gap-1.5 shadow-sm"
          >
            <FilePlus2 className="w-4 h-4 text-amber-300" />
            <span>Add Document</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(doc => (
          <div key={doc.id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold">{doc.type}</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 mt-3 break-words">{doc.title}</h4>
              <p className="text-xs text-amber-800 font-medium mt-1">{getProjectName(doc.projectId)}</p>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">{doc.summary}</p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>By <strong className="text-slate-700">{doc.uploader}</strong> • {formatDate(doc.date)}</span>
              <button onClick={() => setPreviewDoc(doc)} className="text-maroon-800 hover:text-amber-700 font-bold flex items-center gap-1">
                <span>Open</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Document Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-maroon-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-base flex items-center gap-2">
                <FilePlus2 className="w-4 h-4 text-amber-400" />
                <span>Register Project Document</span>
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-amber-200 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Document Title *</label>
                <input required placeholder="e.g., Rabindra_Jayanti_Cue_Sheet.pdf" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Associated Project *</label>
                  <select value={form.projectId} onChange={e => setForm({ ...form, projectId: e.target.value })} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 bg-white">
                    {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Document Type</label>
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 bg-white">
                    <option value="PDF Schedule">PDF Schedule</option>
                    <option value="Budget Sheet (XLSX)">Budget Sheet (XLSX)</option>
                    <option value="Syllabus / Circular">Syllabus / Circular</option>
                    <option value="Notation / Script">Notation / Script</option>
                    <option value="Vendor Contract">Vendor Contract</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Uploaded By *</label>
                <select value={form.uploader} onChange={e => setForm({ ...form, uploader: e.target.value })} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 bg-white">
                  {teamMembers.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Summary / Contents *</label>
                <textarea rows="3" required value={form.summary} onChange={e => setForm({ ...form, summary: e.target.value })} className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300" />
              </div>
              <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-slate-100">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-maroon-800 hover:bg-maroon-900 text-white text-sm font-semibold">Save Document</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Document Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">{previewDoc.type}</span>
              </div>
              <button onClick={() => setPreviewDoc(null)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <h4 className="text-lg font-bold text-slate-900">{previewDoc.title}</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Project: {getProjectName(previewDoc.projectId)} • Uploaded by {previewDoc.uploader} on {formatDate(previewDoc.date)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/70 text-sm text-slate-700 leading-relaxed">
                {previewDoc.summary}
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-emerald-700 font-medium flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> Verified Institutional Record
                </span>
                <button onClick={() => setPreviewDoc(null)} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold">Close Preview</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
