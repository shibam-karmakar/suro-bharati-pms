import React, { useEffect, useState } from "react";
import axios from "axios";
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

const API = "http://localhost:5000/api";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [updates, setUpdates] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);

  const [selectedProjectFilter, setSelectedProjectFilter] = useState("ALL");
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const fetchAll = async () => {
    try {
      const res = await axios.get(`${API}/bootstrap`);
      setProjects(res.data.projects);
      setTasks(res.data.tasks);
      setUpdates(res.data.updates);
      setDocuments(res.data.documents);
      setTeamMembers(res.data.teamMembers);
    } catch (err) {
      console.error("Backend connection error:", err);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleSaveProject = async (proj) => {
    await axios.post(`${API}/projects`, proj);
    fetchAll();
    notify(`Project "${proj.name}" created!`);
  };

  const handleDeleteProject = async (projectId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this project and its linked tasks, updates, and documents?",
      )
    ) {
      return;
    }
    await axios.delete(`${API}/projects/${projectId}`);
    if (selectedProjectFilter === projectId) {
      setSelectedProjectFilter("ALL");
    }
    fetchAll();
    notify("Project deleted!");
  };

  const handleSaveTask = async (taskData) => {
    if (taskData.id) {
      await axios.put(`${API}/tasks/${taskData.id}`, taskData);
      notify("Task updated successfully!");
    } else {
      await axios.post(`${API}/tasks`, taskData);
      notify(`Task assigned to ${taskData.assignee}!`);
    }
    fetchAll();
  };

  const handleStatusChange = async (taskId, status) => {
    await axios.put(`${API}/tasks/${taskId}`, { status });
    fetchAll();
    notify(`Task moved to "${status}"`);
  };

  const handleDeleteTask = async (taskId) => {
    await axios.delete(`${API}/tasks/${taskId}`);
    fetchAll();
    notify("Task removed");
  };

  const handlePostUpdate = async (upd) => {
    await axios.post(`${API}/updates`, upd);
    fetchAll();
    notify("Team progress update published!");
  };

  const handleAddDocument = async (doc) => {
    await axios.post(`${API}/documents`, doc);
    fetchAll();
    notify("Document added to repository!");
  };

  const handleReset = async () => {
    await axios.post(`${API}/reset`);
    fetchAll();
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
