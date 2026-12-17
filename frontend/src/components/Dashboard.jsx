import React from 'react';
import { Layers, CheckCircle2, Clock, AlertTriangle, ArrowRight } from 'lucide-react';
import { isTaskOverdue, formatDate } from '../utils/helpers';

export default function Dashboard({ projects, tasks, updates, onSwitchTab, onQuickStatusChange }) {
  const totalProjects = projects.length;
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const pendingTasks = totalTasks - completedTasks;
  const overdueTasks = tasks.filter(isTaskOverdue);
  const compRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const getProjectName = (id) => projects.find(p => p.id === id)?.name || 'General Initiative';

  const statuses = [
    { label: 'To Do', color: 'bg-slate-400', badge: 'bg-slate-100 text-slate-700 border-slate-200', count: tasks.filter(t => t.status === 'To Do').length },
    { label: 'In Progress', color: 'bg-blue-500', badge: 'bg-blue-50 text-blue-700 border-blue-200', count: tasks.filter(t => t.status === 'In Progress').length },
    { label: 'Under Review', color: 'bg-amber-500', badge: 'bg-amber-50 text-amber-800 border-amber-200', count: tasks.filter(t => t.status === 'Under Review').length },
    { label: 'Completed', color: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', count: completedTasks }
  ];

  const prioColors = {
    Urgent: 'bg-rose-50 text-rose-700 border-rose-200',
    High: 'bg-amber-50 text-amber-800 border-amber-200',
    Medium: 'bg-blue-50 text-blue-700 border-blue-200',
    Low: 'bg-slate-100 text-slate-700 border-slate-200'
  };

  const attentionTasks = tasks
    .filter(t => t.status !== 'Completed' && (isTaskOverdue(t) || t.priority === 'Urgent' || t.priority === 'High'))
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Active Projects</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">{totalProjects}</h3>
              <p className="text-xs text-slate-500 mt-1.5"><span className="text-emerald-600 font-medium">100%</span> tracked across departments</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200/60 text-amber-600 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Completed Tasks</p>
              <h3 className="text-3xl font-bold text-emerald-600 mt-2">{completedTasks}</h3>
              <p className="text-xs text-slate-500 mt-1.5">{compRate}% overall completion rate</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/60 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Pending Tasks</p>
              <h3 className="text-3xl font-bold text-blue-600 mt-2">{pendingTasks}</h3>
              <p className="text-xs text-slate-500 mt-1.5">To Do, In Progress & Review</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200/60 text-blue-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-rose-200/80 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-rose-600">Overdue Tasks</p>
              <h3 className="text-3xl font-bold text-rose-600 mt-2">{overdueTasks.length}</h3>
              <p className="text-xs text-rose-600/80 mt-1.5 font-medium">Requires immediate attention</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-base font-bold text-slate-900">Task Status Breakdown</h3>
                <p className="text-xs text-slate-500">Live progress across the 4-stage workflow pipeline</p>
              </div>
              <button onClick={() => onSwitchTab('tasks')} className="text-xs font-semibold text-maroon-800 hover:text-amber-700 flex items-center gap-1">
                <span>Open Board</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="w-full h-4 rounded-full bg-slate-100 overflow-hidden flex mb-6">
              {statuses.map(s => (
                <div
                  key={s.label}
                  style={{ width: `${totalTasks > 0 ? (s.count / totalTasks) * 100 : 0}%` }}
                  className={`${s.color} h-full transition-all duration-500`}
                  title={`${s.label}: ${s.count}`}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {statuses.map(s => (
                <div key={s.label} className={`p-3.5 rounded-xl border ${s.badge} flex flex-col justify-between`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold">{s.label}</span>
                    <span className={`w-2 h-2 rounded-full ${s.color}`} />
                  </div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="text-2xl font-bold">{s.count}</span>
                    <span className="text-[11px] opacity-75">{totalTasks > 0 ? Math.round((s.count / totalTasks) * 100) : 0}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">Priority Load:</span>
            <div className="flex flex-wrap items-center gap-2">
              {['Urgent', 'High', 'Medium', 'Low'].map(p => {
                const cnt = tasks.filter(t => t.priority === p && t.status !== 'Completed').length;
                return (
                  <span key={p} className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${prioColors[p]}`}>
                    {p}: <strong>{cnt}</strong> active
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Project Completion</h3>
              <p className="text-xs text-slate-500">Departmental initiatives & milestones</p>
            </div>
            <button onClick={() => onSwitchTab('projects')} className="text-xs font-semibold text-maroon-800 hover:text-amber-700">View All</button>
          </div>
          <div className="space-y-4">
            {projects.map(proj => {
              const pTasks = tasks.filter(t => t.projectId === proj.id);
              const pDone = pTasks.filter(t => t.status === 'Completed').length;
              const pct = pTasks.length > 0 ? Math.round((pDone / pTasks.length) * 100) : 0;
              return (
                <div key={proj.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 truncate pr-2">{proj.name}</span>
                    <span className="font-bold text-maroon-800 shrink-0">{pct}% ({pDone}/{pTasks.length})</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-maroon-700" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Lead: {proj.lead}</span>
                    <span>Due: {formatDate(proj.deadline)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <h3 className="text-base font-bold text-slate-900">Attention Needed: Overdue & Urgent Tasks</h3>
            </div>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
              {overdueTasks.length} Overdue
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200/70">
                  <th className="py-3 px-4">Task & Project</th>
                  <th className="py-3 px-4">Assignee</th>
                  <th className="py-3 px-4">Deadline</th>
                  <th className="py-3 px-4">Quick Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {attentionTasks.map(t => {
                  const overdue = isTaskOverdue(t);
                  return (
                    <tr key={t.id} className="hover:bg-slate-50/80">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-800 text-xs sm:text-sm flex items-center gap-2">
                          <span>{t.title}</span>
                          {overdue && <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-rose-100 text-rose-700">Overdue</span>}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{getProjectName(t.projectId)}</div>
                      </td>
                      <td className="py-3 px-4 text-xs font-medium text-slate-700">{t.assignee}</td>
                      <td className={`py-3 px-4 text-xs ${overdue ? 'text-rose-600 font-bold' : 'text-slate-600'}`}>
                        {formatDate(t.deadline)}
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={t.status}
                          onChange={(e) => onQuickStatusChange(t.id, e.target.value)}
                          className="text-xs font-medium px-2.5 py-1 rounded-lg border border-slate-200 bg-white"
                        >
                          <option value="To Do">To Do</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Team Updates</h3>
              <p className="text-xs text-slate-500">Latest coordination notes from faculty & staff</p>
            </div>
            <button onClick={() => onSwitchTab('communication')} className="text-xs font-semibold text-maroon-800 hover:text-amber-700">Post Update</button>
          </div>
          <div className="space-y-3.5 flex-1">
            {updates.slice(0, 3).map(u => (
              <div key={u.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-800">{u.author}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">{u.type}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{u.message}</p>
                <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                  <span className="truncate max-w-[160px]">{getProjectName(u.projectId)}</span>
                  <span>{u.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
