import React from "react";
import { FolderPlus, ArrowRight, Trash2 } from "lucide-react";
import { isTaskOverdue, formatDate } from "../utils/helpers";

export default function Projects({
  projects,
  tasks,
  onOpenProjectModal,
  onManageProjectTasks,
  onDeleteProject,
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Cultural & Academic Projects
          </h3>
          <p className="text-xs text-slate-500">
            Manage festivals, examinations, workshops, and administrative
            programs.
          </p>
        </div>
        <button
          onClick={onOpenProjectModal}
          className="px-4 py-2.5 rounded-xl bg-maroon-800 hover:bg-maroon-900 text-white text-sm font-medium flex items-center justify-center gap-2 shadow-sm transition"
        >
          <FolderPlus className="w-4 h-4 text-amber-300" />
          <span>Create New Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj) => {
          const pTasks = tasks.filter((t) => t.projectId === proj.id);
          const pDone = pTasks.filter((t) => t.status === "Completed").length;
          const pOverdue = pTasks.filter(isTaskOverdue).length;
          const pct =
            pTasks.length > 0 ? Math.round((pDone / pTasks.length) * 100) : 0;

          return (
            <div
              key={proj.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/70 text-xs font-semibold">
                    {proj.category}
                  </span>
                  {pOverdue > 0 ? (
                    <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold">
                      {pOverdue} Overdue
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                      On Track
                    </span>
                  )}
                </div>

                <h4 className="text-lg font-bold text-slate-900 mt-3">
                  {proj.name}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {proj.description}
                </p>

                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-600">
                      Overall Completion
                    </span>
                    <span className="font-bold text-slate-900">
                      {pct}% ({pDone}/{pTasks.length} tasks)
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-maroon-800"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <p className="text-slate-500">
                    Project Lead:{" "}
                    <strong className="text-slate-800">{proj.lead}</strong>
                  </p>
                  <p className="text-slate-400">
                    {formatDate(proj.startDate)} → {formatDate(proj.deadline)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onDeleteProject && onDeleteProject(proj.id)}
                    className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold transition flex items-center gap-1"
                    title="Delete Project"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                  <button
                    onClick={() => onManageProjectTasks(proj.id)}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-amber-100 text-slate-800 hover:text-maroon-900 font-semibold transition flex items-center gap-1.5"
                  >
                    <span>Manage Tasks</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
