import React from 'react';
import { Sparkles, GitBranch } from 'lucide-react';

export default function SystemGuide() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-maroon-900 to-maroon-800 rounded-2xl p-6 sm:p-8 text-white shadow-md">
        <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-semibold mb-3">
          Practical Assignment Documentation
        </span>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-amber-50">Suro Bharati Sangeet Kala Kendra — PMS</h2>
        <p className="text-sm text-amber-100/85 mt-2 max-w-3xl leading-relaxed">
          Modular React + Node.js/Express.js Project Management System designed specifically for managing cultural festivals, music workshops, examination schedules, and institutional operations using lightweight in-memory REST APIs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Key Software Features</h3>
          <ul className="text-sm text-slate-600 space-y-2 list-disc pl-5">
            <li><strong>Executive Dashboard:</strong> Real-time KPI tracking for Active Projects, Completed Tasks, Pending Tasks, and dynamic Overdue detection.</li>
            <li><strong>Project Lifecycle Management:</strong> Create projects with leads, departments, start dates, deadlines, and automatic progress calculation.</li>
            <li><strong>Task Allocation & Dual Views:</strong> Assign tasks to team members with Priority levels and switch seamlessly between <em>List View</em> and <em>Kanban Board</em>.</li>
            <li><strong>4-Stage Workflow Tracking:</strong> Track every task across <code>To Do</code>, <code>In Progress</code>, <code>Under Review</code>, and <code>Completed</code>.</li>
            <li><strong>Team Communication & Document Hub:</strong> Centralized progress feed and project-wise document repository.</li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <GitBranch className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Operational Workflow & Architecture</h3>
          <ol className="text-sm text-slate-600 space-y-2.5 list-decimal pl-5">
            <li><strong>Component-Based Frontend:</strong> Built with modular React components (<code>Dashboard</code>, <code>Projects</code>, <code>Tasks</code>, <code>TeamUpdates</code>, <code>Documents</code>).</li>
            <li><strong>RESTful Backend:</strong> Node.js + Express.js server maintaining state in-memory without heavy database setup.</li>
            <li><strong>Execute & Update Status:</strong> Team members move tasks through <em>To Do → In Progress → Under Review → Completed</em>.</li>
            <li><strong>Attach Documentation:</strong> Schedules, budgets, and exam circulars are organized under Project Documents.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
