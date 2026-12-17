import React, { useState } from 'react';
import { Search, List, Kanban, Plus, Pencil, Trash2 } from 'lucide-react';
import { isTaskOverdue, formatDate } from '../utils/helpers';

export default function Tasks({
  tasks,
  projects,
  teamMembers,
  selectedProjectFilter,
  setSelectedProjectFilter,
  onStatusChange,
  onEditTask,
  onDeleteTask,
  onOpenNewTask
}) {
  const [viewMode, setViewMode] = useState('list');
  const [search, setSearch] = useState('');
  const [assigneeFilter, setAssigneeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const getProjectName = (id) => projects.find(p => p.id === id)?.name || 'General Initiative';

  const filtered = tasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || (t.notes && t.notes.toLowerCase().includes(search.toLowerCase()));
    const matchProj = selectedProjectFilter === 'ALL' || t.projectId === selectedProjectFilter;
    const matchAssignee = assigneeFilter === 'ALL' || t.assignee === assigneeFilter;
    const matchStatus =
      statusFilter === 'ALL' ? true :
      statusFilter === 'OVERDUE' ? isTaskOverdue(t) :
      t.status === statusFilter;
    return matchSearch && matchProj && matchAssignee && matchStatus;
  });

  const prioBadge = {
    Urgent: 'bg-rose-50 text-rose-700 border-rose-200',
    High: 'bg-amber-50 text-amber-800 border-amber-200',
    Medium: 'bg-blue-50 text-blue-700 border-blue-200',
    Low: 'bg-slate-100 text-slate-600 border-slate-200'
  };

  const columns = [
    { status: 'To Do', accent: 'border-t-slate-400', badge: 'bg-slate-200 text-slate-800' },
    { status: 'In Progress', accent: 'border-t-blue-500', badge: 'bg-blue-100 text-blue-800' },
    { status: 'Under Review', accent: 'border-t-amber-500', badge: 'bg-amber-100 text-amber-800' },
    { status: 'Completed', accent: 'border-t-emerald-500', badge: 'bg-emerald-100 text-emerald-800' }
  ];

  return (
    <div className="space-y-5">
      {/* Filter & Toggle Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex items-center gap-2.5 flex-1">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200"
            />
          </div>
          <select
            value={selectedProjectFilter}
            onChange={e => setSelectedProjectFilter(e.target.value)}
            className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white"
          >
            <option value="ALL">All Projects</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <select
            value={assigneeFilter}
            onChange={e => setAssigneeFilter(e.target.value)}
            className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white"
          >
            <option value="ALL">All Team Members</option>
            {teamMembers.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white"
          >
            <option value="ALL">All Statuses</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Under Review">Under Review</option>
            <option value="Completed">Completed</option>
            <option value="OVERDUE">Overdue Only</option>
          </select>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2.5">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                viewMode === 'list' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>List</span>
            </button>
            <button
              onClick={() => setViewMode('board')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                viewMode === 'board' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              <Kanban className="w-3.5 h-3.5" />
              <span>Kanban Board</span>
            </button>
          </div>

          <button
            onClick={onOpenNewTask}
            className="px-3.5 py-2 rounded-xl bg-maroon-800 hover:bg-maroon-900 text-white text-xs sm:text-sm font-medium flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4 text-amber-300" />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {/* List View */}
      {viewMode === 'list' ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                  <th className="py-3.5 px-4">Task Details</th>
                  <th className="py-3.5 px-4">Project</th>
                  <th className="py-3.5 px-4">Assigned To</th>
                  <th className="py-3.5 px-4">Timeline</th>
                  <th className="py-3.5 px-4">Priority</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map(t => {
                  const overdue = isTaskOverdue(t);
                  return (
                    <tr key={t.id} className="hover:bg-slate-50/90">
                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="font-semibold text-slate-900 flex flex-wrap items-center gap-1.5">
                          <span>{t.title}</span>
                          {overdue && <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-rose-100 text-rose-700">Overdue</span>}
                        </div>
                        {t.notes && <p className="text-xs text-slate-500 mt-0.5 truncate">{t.notes}</p>}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-medium text-slate-700">{getProjectName(t.projectId)}</td>
                      <td className="py-3.5 px-4 text-xs font-medium text-slate-800">{t.assignee}</td>
                      <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                        <span className="text-slate-500">{formatDate(t.startDate)}</span>
                        <span className="mx-1 text-slate-400">→</span>
                        <span className={overdue ? 'text-rose-600 font-bold' : 'text-slate-700 font-medium'}>{formatDate(t.deadline)}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-1 rounded-lg border text-xs font-semibold ${prioBadge[t.priority]}`}>{t.priority}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          value={t.status}
                          onChange={e => onStatusChange(t.id, e.target.value)}
                          className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                        >
                          <option value="To Do">To Do</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button onClick={() => onEditTask(t)} className="p-1.5 rounded-lg text-slate-500 hover:text-amber-700 hover:bg-amber-50">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => onDeleteTask(t.id)} className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Kanban View */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {columns.map(col => {
            const colTasks = filtered.filter(t => t.status === col.status);
            return (
              <div key={col.status} className={`bg-slate-100/80 rounded-2xl p-3.5 border border-slate-200/80 border-t-4 ${col.accent} flex flex-col gap-3 min-h-[420px]`}>
                <div className="flex items-center justify-between px-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">{col.status}</h4>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${col.badge}`}>{colTasks.length}</span>
                </div>
                <div className="space-y-3 flex-1">
                  {colTasks.map(t => {
                    const overdue = isTaskOverdue(t);
                    return (
                      <div key={t.id} className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-sm space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${prioBadge[t.priority]}`}>{t.priority}</span>
                          {overdue && <span className="px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-[10px] font-bold">OVERDUE</span>}
                        </div>
                        <h5 className="text-sm font-bold text-slate-900 leading-snug">{t.title}</h5>
                        <p className="text-[11px] text-amber-800 font-medium">{getProjectName(t.projectId)}</p>
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                          <span className="font-medium text-slate-700">{t.assignee}</span>
                          <span className={overdue ? 'text-rose-600 font-bold' : ''}>Due {formatDate(t.deadline)}</span>
                        </div>
                        <div className="pt-1 flex items-center gap-2">
                          <select
                            value={t.status}
                            onChange={e => onStatusChange(t.id, e.target.value)}
                            className="w-full text-[11px] font-semibold px-2 py-1 rounded-lg border border-slate-200 bg-slate-50"
                          >
                            <option value="To Do">Move: To Do</option>
                            <option value="In Progress">Move: In Progress</option>
                            <option value="Under Review">Move: Under Review</option>
                            <option value="Completed">Move: Completed</option>
                          </select>
                          <button onClick={() => onEditTask(t)} className="p-1.5 rounded-lg bg-slate-100 hover:bg-amber-100 text-slate-600">
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
