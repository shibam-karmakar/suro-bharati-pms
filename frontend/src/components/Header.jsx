import React from 'react';
import { Calendar, FolderPlus, Plus, Menu } from 'lucide-react';

export default function Header({ activeTab, onOpenProjectModal, onOpenTaskModal, onToggleSidebar }) {
  const titles = {
    dashboard: ['Executive Dashboard', 'Dashboard Overview'],
    projects: ['Projects Directory', 'Projects'],
    tasks: ['Task Allocation & Workflow', 'Tasks & Allocation'],
    communication: ['Team Communication & Updates', 'Team Updates'],
    documents: ['Project Document Repository', 'Project Documents'],
    overview: ['System Overview & Workflow Guide', 'System Guide']
  };

  const [pageTitle, breadcrumb] = titles[activeTab] || titles.dashboard;

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden bg-maroon-900 text-white px-4 py-3 flex items-center justify-between shadow-md sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-gold-500 text-maroon-950 flex items-center justify-center font-serif font-bold text-lg">स</div>
          <div>
            <h1 className="font-serif font-bold text-sm leading-tight text-white">Suro Bharati</h1>
            <p className="text-[11px] text-gold-200">Sangeet Kala Kendra</p>
          </div>
        </div>
        <button onClick={onToggleSidebar} className="p-2 rounded-lg bg-maroon-800 text-gold-100">
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Desktop Top Bar */}
      <div className="bg-white border-b border-stone-200/90 px-4 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sticky top-0 z-20">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-0.5">
            <span>Suro Bharati Sangeet Kala Kendra</span>
            <span>/</span>
            <span className="text-maroon-800 font-semibold">{breadcrumb}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">{pageTitle}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-stone-100 text-slate-600 text-xs font-medium border border-stone-200">
            <Calendar className="w-3.5 h-3.5 text-maroon-700" />
            <span>17 Dec 2026</span>
          </div>
          <button
            onClick={onOpenProjectModal}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-stone-50 text-slate-700 border border-stone-300 text-xs sm:text-sm font-medium flex items-center gap-1.5 transition"
          >
            <FolderPlus className="w-4 h-4 text-maroon-700" />
            <span>New Project</span>
          </button>
          <button
            onClick={onOpenTaskModal}
            className="px-4 py-2 rounded-xl bg-maroon-900 hover:bg-maroon-800 text-white text-xs sm:text-sm font-medium flex items-center gap-1.5 shadow-sm transition"
          >
            <Plus className="w-4 h-4 text-gold-300" />
            <span>Assign Task</span>
          </button>
        </div>
      </div>
    </>
  );
}