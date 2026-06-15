/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, 
  Server, 
  KeyRound, 
  AlertTriangle, 
  Plus, 
  FolderKanban, 
  Trash2, 
  Upload, 
  Sparkles,
  Layers,
  Clock,
  ExternalLink,
  ChevronRight,
  ClipboardList
} from "lucide-react";

import { Project, ChecklistVersion } from "./types";
import DashboardHeader from "./components/DashboardHeader";
import ProjectList from "./components/ProjectList";
import AssessmentViewer from "./components/AssessmentViewer";
import AddNewVersionModal from "./components/AddNewVersionModal";
import { systemTemplates } from "./templates";

export default function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [activeVersionId, setActiveVersionId] = useState<string | null>(null);

  // System Stats
  const [apiHealthy, setApiHealthy] = useState(true);
  const [apiKeyConfigured, setApiKeyConfigured] = useState(true);
  const [loadingActive, setLoadingActive] = useState(false);

  // Day / Night Theme State
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const handleToggleDark = () => {
    setIsDark((prev) => !prev);
  };

  // Fetch all projects on mount
  useEffect(() => {
    fetchStatusAndProjects();
  }, []);

  const fetchStatusAndProjects = async () => {
    try {
      setLoadingActive(true);
      
      // Fetch Health
      try {
        const healthRes = await fetch("/api/health");
        const healthData = await healthRes.json();
        setApiHealthy(healthData.status === "healthy");
      } catch (e) {
        setApiHealthy(false);
      }

      // Fetch Key config check
      try {
        const keyConfigRes = await fetch("/api/config/check");
        const keyConfigData = await keyConfigRes.json();
        setApiKeyConfigured(keyConfigData.hasKey);
      } catch (e) {
        setApiKeyConfigured(false);
      }

      // Fetch Projects
      const projRes = await fetch("/api/projects");
      if (projRes.ok) {
        const projData = (await projRes.json()) as Project[];
        setProjects(projData);
        
        if (projData.length > 0) {
          // Select first project as default if none selected yet
          setActiveProjectId((currentId) => {
            const nextId = currentId || projData[0].id;
            
            // Set active version id to newest versions first
            const activeProj = projData.find((p) => p.id === nextId) || projData[0];
            if (activeProj.versions && activeProj.versions.length > 0) {
              setActiveVersionId((vId) => vId || activeProj.versions[0].versionId);
            }
            return nextId;
          });
        }
      }
    } catch (err) {
      console.error("Critical fail loading project registers:", err);
    } finally {
      setLoadingActive(false);
    }
  };

  const handleSelectProject = (projectId: string) => {
    setActiveProjectId(projectId);
    const selectedProj = projects.find((p) => p.id === projectId);
    if (selectedProj && selectedProj.versions && selectedProj.versions.length > 0) {
      setActiveVersionId(selectedProj.versions[0].versionId);
    } else {
      setActiveVersionId(null);
    }
  };

  const handleSelectVersion = (versionId: string) => {
    setActiveVersionId(versionId);
  };

  const handleCreateProject = async (data: {
    name: string;
    description: string;
    systemType: "Machinery" | "Electrical" | "Software" | "Chemical" | "Civil" | "General";
    standards: Array<"ISO" | "OSHA" | "IEEE" | "IEC" | "ASME">;
  }) => {
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        const newProj = (await res.json()) as Project;
        setProjects((prev) => [...prev, newProj]);
        setActiveProjectId(newProj.id);
        setActiveVersionId(null);
      } else {
        const errorData = await res.json();
        console.error("Failed to construct safety scope:", errorData.error);
        alert(`Creation failed: ${errorData.error}`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    try {
      const res = await fetch(`/api/projects/${projectId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.id !== projectId));
        if (activeProjectId === projectId) {
          const remaining = projects.filter((p) => p.id !== projectId);
          if (remaining.length > 0) {
            setActiveProjectId(remaining[0].id);
            if (remaining[0].versions && remaining[0].versions.length > 0) {
              setActiveVersionId(remaining[0].versions[0].versionId);
            } else {
              setActiveVersionId(null);
            }
          } else {
            setActiveProjectId(null);
            setActiveVersionId(null);
          }
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleAnalyzeSpecs = async (
    specificationsText: string,
    diagramMimeType?: string,
    diagramBase64?: string
  ) => {
    if (!activeProjectId) return;
    
    const res = await fetch(`/api/projects/${activeProjectId}/versions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ specificationsText, diagramMimeType, diagramBase64 }),
    });

    if (res.ok) {
      const updatedProj = (await res.json()) as Project;
      
      // Update projects list
      setProjects((prev) =>
        prev.map((p) => (p.id === activeProjectId ? updatedProj : p))
      );
      
      // Set the active version id to the newest saved version
      if (updatedProj.versions && updatedProj.versions.length > 0) {
        setActiveVersionId(updatedProj.versions[0].versionId);
      }
    } else {
      const errorData = await res.json();
      throw new Error(errorData.error || "Analysis failed.");
    }
  };

  const handleToggleChecklistItem = async (itemId: string, checked: boolean, notes?: string) => {
    if (!activeProjectId || !activeVersionId) return;

    // Optimistically update local react state to guarantee zero input delays
    setProjects((prev) => {
      return prev.map((proj) => {
        if (proj.id !== activeProjectId) return proj;
        return {
          ...proj,
          versions: proj.versions.map((ver) => {
            if (ver.versionId !== activeVersionId) return ver;
            return {
              ...ver,
              assessment: {
                ...ver.assessment,
                checklistItems: ver.assessment.checklistItems.map((item) => {
                  if (item.id !== itemId) return item;
                  return { ...item, checked, notes };
                }),
              },
            };
          }),
        };
      });
    });

    // Notify backend persisting changes in DB
    try {
      await fetch(`/api/projects/${activeProjectId}/versions/${activeVersionId}/checklist/toggle`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, checked, notes }),
      });
    } catch (e) {
      console.error("Failed to persist toggle check values:", e);
    }
  };

  const handleUpdateVersionStatus = async (verId: string, status: "Draft" | "Review" | "Approved") => {
    if (!activeProjectId) return;

    // Optimistically update
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== activeProjectId) return proj;
        return {
          ...proj,
          versions: proj.versions.map((ver) => {
            if (ver.versionId !== verId) return ver;
            return { ...ver, status };
          }),
        };
      })
    );

    try {
      await fetch(`/api/projects/${activeProjectId}/versions/${verId}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
    } catch (e) {
      console.error(e);
    }
  };

  const currentProject = projects.find((p) => p.id === activeProjectId) || null;

  const handleSuggestTemplate = () => {
    if (!currentProject) return "";
    return systemTemplates[currentProject.systemType] || "";
  };

  return (
    <div className="min-h-screen bg-slate-150 dark:bg-slate-900 flex flex-col border-8 border-slate-200 dark:border-slate-800 transition-colors duration-200" id="workspace-root">
      {/* Top Banner stats header */}
      <DashboardHeader
        apiHealthy={apiHealthy}
        apiKeyConfigured={apiKeyConfigured}
        totalProjects={projects.length}
        isDark={isDark}
        onToggleDark={handleToggleDark}
      />

      {/* Main Workspace Frame container */}
      <div className="flex-1 flex flex-col lg:flex-row items-stretch overflow-hidden">
        
        {/* Sidebar Panel */}
        <aside className="w-full lg:w-80 border-r border-slate-300 dark:border-slate-800 shrink-0 lg:h-[calc(100vh-73px)] dark:bg-slate-900 transition-colors duration-200">
          <ProjectList
            projects={projects}
            activeProjectId={activeProjectId}
            onSelectProject={handleSelectProject}
            onCreateProject={handleCreateProject}
            onDeleteProject={handleDeleteProject}
          />
        </aside>

        {/* Core Desk Area Panel Workspace */}
        <main className="flex-1 p-6 overflow-y-auto space-y-6 lg:h-[calc(100vh-73px)] bg-slate-50 dark:bg-slate-950 transition-colors duration-200" id="desk-board-workspace">
          {currentProject ? (
            <div className="max-w-7xl mx-auto space-y-6">
              
              {/* If project has no audits, prompt to trigger one first */}
              {(!currentProject.versions || currentProject.versions.length === 0) ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Create run form */}
                  <div className="md:col-span-8">
                    <AddNewVersionModal
                      projectName={currentProject.name}
                      systemType={currentProject.systemType}
                      onSuggestTemplate={handleSuggestTemplate}
                      onAnalyze={handleAnalyzeSpecs}
                    />
                  </div>

                  {/* Empty welcome board */}
                  <div className="md:col-span-4 rounded-sm border border-slate-300 bg-white p-5 flex flex-col justify-between space-y-4 shadow-sm">
                    <div className="space-y-3">
                      <div className="h-10 w-10 flex items-center justify-center rounded-sm bg-blue-50 text-blue-600 border border-blue-200">
                        <ClipboardList className="h-5.5 w-5.5" />
                      </div>
                      <h3 className="font-sans text-xs font-bold text-slate-800 uppercase tracking-wider">Scope Initialization</h3>
                      <p className="text-xs text-slate-500 leading-relaxed font-sans">
                        You have successfully configured security scope <strong className="text-slate-800">{currentProject.name}</strong>.
                        <br /><br />
                        Fill or upload the technical parameters regarding power ratings, pneumatic pressure triggers, sensor components, and locks.
                        <br /><br />
                        Our AI compliance model will build the Executive Report alignment and testing matrix details dynamically.
                      </p>
                    </div>

                    <div className="border-t border-slate-200 pt-3 text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                      Target framework: {currentProject.standards.join(" & ")}.
                    </div>
                  </div>

                </div>
              ) : (
                <div className="space-y-6">
                  {/* Tab Viewer panel */}
                  <AssessmentViewer
                    project={currentProject}
                    activeVersionId={activeVersionId}
                    onSelectVersion={handleSelectVersion}
                    onToggleChecklistItem={handleToggleChecklistItem}
                    onUpdateVersionStatus={handleUpdateVersionStatus}
                  />

                  {/* Quick-action to audit another specification state as a new version */}
                  <div className="pt-6 border-t border-slate-200 print:hidden">
                    <div className="max-w-3xl">
                      <AddNewVersionModal
                        projectName={currentProject.name}
                        systemType={currentProject.systemType}
                        onSuggestTemplate={handleSuggestTemplate}
                        onAnalyze={handleAnalyzeSpecs}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4 min-y-[400px]">
              <div className="h-16 w-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center shadow-sm">
                <ShieldCheck className="h-9 w-9 animate-bounce" />
              </div>
              <div className="space-y-1 max-w-sm">
                <h3 className="font-sans text-base font-bold text-slate-900">Get Started with Safety Auditing</h3>
                <p className="text-xs text-slate-500 font-sans leading-relaxed">
                  Select an existing active engineering safety audit file from the sidebar scope checklist, or create a brand new scope of inspection to begin.
                </p>
              </div>
            </div>
          )}
        </main>

      </div>
    </div>
  );
}
