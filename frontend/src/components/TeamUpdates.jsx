import React, { useState } from 'react';
import { Send, MessageCirclePlus } from 'lucide-react';

export default function TeamUpdates({ updates, projects, teamMembers, onPostUpdate }) {
  const [author, setAuthor] = useState(teamMembers[0]?.name || 'Ananya Sen');
  const [projectId, setProjectId] = useState(projects[0]?.id || 'p1');
  const [type, setType] = useState('Progress Update');
  const [message, setMessage] = useState('');
  const [filterProj, setFilterProj] = useState('ALL');

  const getProjectName = (id) => projects.find(p => p.id === id)?.name || 'General Initiative';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    onPostUpdate({ author, projectId, type, message });
    setMessage('');
  };

  const filtered = updates.filter(u => filterProj === 'ALL' || u.projectId === filterProj);

  const typeBadge = {
    'Progress Update': 'bg-blue-50 text-blue-700 border-blue-200',
    'Milestone Reached': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Review Request': 'bg-amber-50 text-amber-800 border-amber-200',
    'Announcement': 'bg-purple-50 text-purple-700 border-purple-200'
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Send className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Post Progress Update</h3>
              <p className="text-xs text-slate-500">Share milestones or coordination notes</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Team Member</label>
              <select value={author} onChange={e => setAuthor(e.target.value)} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white">
                {teamMembers.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Related Project</label>
              <select value={projectId} onChange={e => setProjectId(e.target.value)} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white">
                {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Update Category</label>
              <select value={type} onChange={e => setType(e.target.value)} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white">
                <option value="Progress Update">Progress Update</option>
                <option value="Milestone Reached">Milestone Reached</option>
                <option value="Review Request">Review Request</option>
                <option value="Announcement">Announcement</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Message / Status Note</label>
              <textarea
                rows="4"
                required
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Write update on rehearsals, exam sheets, vendor status..."
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200"
              />
            </div>
            <button type="submit" className="w-full py-2.5 px-4 rounded-xl bg-maroon-800 hover:bg-maroon-900 text-white text-sm font-semibold flex items-center justify-center gap-2">
              <MessageCirclePlus className="w-4 h-4 text-amber-300" />
              <span>Publish Team Update</span>
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-8 space-y-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">Organization Communication Stream</h3>
            <p className="text-xs text-slate-500">Real-time updates logged by Suro Bharati faculty and coordinators</p>
          </div>
          <select value={filterProj} onChange={e => setFilterProj(e.target.value)} className="px-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-slate-50">
            <option value="ALL">All Projects</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>

        <div className="space-y-4">
          {filtered.map(u => (
            <div key={u.id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-maroon-900 text-amber-300 flex items-center justify-center font-bold text-xs">
                    {u.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{u.author}</h4>
                    <p className="text-[11px] text-amber-800 font-medium">{getProjectName(u.projectId)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${typeBadge[u.type] || 'bg-slate-100'}`}>{u.type}</span>
                  <span className="text-[11px] text-slate-400">{u.timestamp}</span>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed pl-11">{u.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
