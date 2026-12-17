import React, { useEffect, useState } from "react";
import initialData from "../../backend/data.json";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import Projects from "./components/Projects";
import ProjectModal from "./components/ProjectModal";
import Tasks from "./components/Tasks";
import TaskModal from "./components/TaskModal";
import TeamUpdates from "./components/TeamUpdates";
import Documents from "./components/Documents";
import SystemGuide from "./components/SystemGuide";

const STORAGE_KEY = "suro-bharati-pms-data-v1";

const TEAM_MEMBERS = [
  { id: "m1", name: "Ananya Sen", role: "Cultural Secretary & Vocal Faculty" },
  { id: "m2", name: "Debashish Roy", role: "Senior Tabla & Percussion Guru" },
  { id: "m3", name: "Priya Chatterjee", role: "Examination Controller" },
  { id: "m4", name: "Soumya Ghosh", role: "Stage & Acoustic Coordinator" },
  { id: "m5", name: "Ritwik Das", role: "Admin & Digital Portal Lead" },
];

function loadData() {
  const savedData = window.localStorage.getItem(STORAGE_KEY);
  return savedData ? { ...initialData, ...JSON.parse(savedData) } : initialData;
}

function createId(prefix) {
  return `${prefix}${Date.now()}${Math.random().toString(36).slice(2, 7)}`;
}

function currentTimestamp() {
  const now = new Date();
  const date = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${date}, ${time}`;
}

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [data, setData] = useState(loadData);
  const { projects, tasks, updates, documents } = data;
  const teamMembers = TEAM_MEMBERS;

  const [selectedProjectFilter, setSelectedProjectFilter] = useState("ALL");
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const handleSaveProject = (proj) => {
    setData((current) => ({
      ...current,
      projects: [...current.projects, { id: createId("p"), ...proj }],
    }));
    notify(`Project "${proj.name}" created!`);
  };

  const handleDeleteProject = (projectId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this project and its linked tasks, updates, and documents?",
      )
    ) {
      return;
    }
    setData((current) => ({
      ...current,
      projects: current.projects.filter((project) => project.id !== projectId),
      tasks: current.tasks.filter((task) => task.projectId !== projectId),
      updates: current.updates.filter((update) => update.projectId !== projectId),
      documents: current.documents.filter((document) => document.projectId !== projectId),
    }));
    if (selectedProjectFilter === projectId) {
      setSelectedProjectFilter("ALL");
    }
    notify("Project deleted!");
  };

  const handleSaveTask = (taskData) => {
    if (taskData.id) {
      setData((current) => ({
        ...current,
        tasks: current.tasks.map((task) =>
          task.id === taskData.id ? { ...task, ...taskData } : task,
        ),
      }));
      notify("Task updated successfully!");
    } else {
      setData((current) => ({
        ...current,
        tasks: [{ id: createId("t"), ...taskData }, ...current.tasks],
      }));
      notify(`Task assigned to ${taskData.assignee}!`);
    }
  };

  const handleStatusChange = (taskId, status) => {
    setData((current) => ({
      ...current,
      tasks: current.tasks.map((task) =>
        task.id === taskId ? { ...task, status } : task,
      ),
    }));
    notify(`Task moved to "${status}"`);
  };

  const handleDeleteTask = (taskId) => {
    setData((current) => ({
      ...current,
      tasks: current.tasks.filter((task) => task.id !== taskId),
    }));
    notify("Task removed");
  };

  const handlePostUpdate = (upd) => {
    setData((current) => ({
      ...current,
      updates: [{ id: createId("u"), timestamp: currentTimestamp(), ...upd }, ...current.updates],
    }));
    notify("Team progress update published!");
  };

  const handleAddDocument = (doc) => {
    setData((current) => ({
      ...current,
      documents: [
        { id: createId("d"), date: new Date().toISOString().slice(0, 10), ...doc },
        ...current.documents,
      ],
    }));
    notify("Document added to repository!");
  };

  const handleReset = () => {
    setData(initialData);
    notify("Sample data restored!");
  };

  const handleManageProjectTasks = (projectId) => {
    setSelectedProjectFilter(projectId);
    setActiveTab("tasks");
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 border border-amber-500/40 text-white px-4 py-3 rounded-xl shadow-lg text-xs sm:text-sm font-medium flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span>{toast}</span>
        </div>
      )}

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        counts={{
          projects: projects.length,
          tasks: tasks.length,
          updates: updates.length,
          documents: documents.length,
        }}
        onReset={handleReset}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <Header
          activeTab={activeTab}
          onOpenProjectModal={() => setShowProjectModal(true)}
          onOpenTaskModal={() => {
            setTaskToEdit(null);
            setShowTaskModal(true);
          }}
          onToggleSidebar={() => setMobileMenuOpen(!mobileMenuOpen)}
        />

        <div className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {activeTab === "dashboard" && (
            <Dashboard
              projects={projects}
              tasks={tasks}
              updates={updates}
              onSwitchTab={setActiveTab}
              onQuickStatusChange={handleStatusChange}
            />
          )}

          {activeTab === "projects" && (
            <Projects
              projects={projects}
              tasks={tasks}
              onOpenProjectModal={() => setShowProjectModal(true)}
              onManageProjectTasks={handleManageProjectTasks}
              onDeleteProject={handleDeleteProject}
            />
          )}

          {activeTab === "tasks" && (
            <Tasks
              tasks={tasks}
              projects={projects}
              teamMembers={teamMembers}
              selectedProjectFilter={selectedProjectFilter}
              setSelectedProjectFilter={setSelectedProjectFilter}
              onStatusChange={handleStatusChange}
              onEditTask={(t) => {
                setTaskToEdit(t);
                setShowTaskModal(true);
              }}
              onDeleteTask={handleDeleteTask}
              onOpenNewTask={() => {
                setTaskToEdit(null);
                setShowTaskModal(true);
              }}
            />
          )}

          {activeTab === "communication" && (
            <TeamUpdates
              updates={updates}
              projects={projects}
              teamMembers={teamMembers}
              onPostUpdate={handlePostUpdate}
            />
          )}

          {activeTab === "documents" && (
            <Documents
              documents={documents}
              projects={projects}
              teamMembers={teamMembers}
              onAddDocument={handleAddDocument}
            />
          )}

          {activeTab === "overview" && <SystemGuide />}
        </div>
      </main>

      {showProjectModal && (
        <ProjectModal
          teamMembers={teamMembers}
          onClose={() => setShowProjectModal(false)}
          onSave={handleSaveProject}
        />
      )}

      {showTaskModal && (
        <TaskModal
          taskToEdit={taskToEdit}
          projects={projects}
          teamMembers={teamMembers}
          onClose={() => setShowTaskModal(false)}
          onSave={handleSaveTask}
        />
      )}
    </div>
  );
}
