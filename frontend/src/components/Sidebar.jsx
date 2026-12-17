import React from 'react';
import { LayoutDashboard, FolderKanban, CheckSquare, MessageSquareText, FileText, BookOpenCheck, RotateCcw } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, counts, onReset, isOpen, onClose }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderKanban, count: counts.projects },
    { id: 'tasks', label: 'Tasks & Allocation', icon: CheckSquare, count: counts.tasks },
    { id: 'communication', label: 'Team Updates', icon: MessageSquareText, count: counts.updates },
    { id: 'documents', label: 'Project Documents', icon: FileText, count: counts.documents }
  ];

  const handleSelect = (id) => {
    setActiveTab(id);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div onClick={onClose} className="fixed inset-0 bg-slate-900/50 z-30 lg:hidden" />
      )}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-72 bg-maroon-900 text-slate-100 flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} shadow-xl shrink-0`}>
        <div className="p-6 border-b border-maroon-800/80">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-gold-400 to-amber-600 text-maroon-950 flex items-center justify-center font-serif font-bold text-2xl shadow-md shrink-0">
              स
            </div>
            <div>
              <h1 className="font-serif font-bold text-base leading-snug text-white tracking-wide">Suro Bharati</h1>
              <p className="text-xs text-gold-200 font-medium">Sangeet Kala Kendra</p>
            </div>
          </div>
          <div className="mt-4 px-3 py-1.5 rounded-lg bg-maroon-950/70 border border-maroon-800 flex items-center justify-between text-[11px] text-amber-100/80">
            <span>Session: 2026–27</span>
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Active
            </span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-5 space-y-1.5 overflow-y-auto">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-gold-200/70 mb-2">Workspace</p>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                  isActive
                    ? 'font-semibold bg-amber-500 text-slate-950 shadow-sm'
                    : 'font-medium text-amber-50/85 hover:bg-maroon-800/80 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.count !== undefined && (
                  <span className={`text-xs px-2 py-0.5 rounded-full ${isActive ? 'bg-maroon-950/75 text-white' : 'bg-maroon-800 text-gold-200'}`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-4 mt-4 border-t border-maroon-800/80">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-gold-200/70 mb-2">Documentation</p>
            <button
              onClick={() => handleSelect('overview')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                activeTab === 'overview'
                  ? 'font-semibold bg-amber-500 text-slate-950 shadow-sm'
                  : 'font-medium text-amber-50/85 hover:bg-maroon-800/80 hover:text-white'
              }`}
            >
              <BookOpenCheck className="w-4 h-4" />
              <span>System Guide & Viva Info</span>
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-maroon-800/80 bg-maroon-950/50">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-gold-500/20 border border-gold-400/40 flex items-center justify-center text-gold-200 font-semibold text-xs">
              SB
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">Admin Coordinator</p>
              <p className="text-[11px] text-amber-100/70 truncate">Suro Bharati Central Office</p>
            </div>
          </div>
          <button
            onClick={onReset}
            className="w-full py-2 px-3 rounded-lg bg-maroon-800/90 hover:bg-maroon-700 text-xs text-gold-100 flex items-center justify-center gap-1.5 transition border border-maroon-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Sample Data</span>
          </button>
        </div>
      </aside>
    </>
  );
}