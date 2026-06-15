/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Plus, Search, FolderKanban, Trash2, Box, Shield, FileText } from "lucide-react";
import { Project } from "../types";

interface ProjectListProps {
  projects: Project[];
  activeProjectId: string | null;
  onSelectProject: (id: string) => void;
  onCreateProject: (data: {
    name: string;
    description: string;
    systemType: "Machinery" | "Electrical" | "Software" | "Chemical" | "Civil" | "General";
    standards: Array<"ISO" | "OSHA" | "IEEE" | "IEC" | "ASME">;
  }) => void;
  onDeleteProject: (id: string) => void;
}

export default function ProjectList({
  projects,
  activeProjectId,
  onSelectProject,
  onCreateProject,
  onDeleteProject,
}: ProjectListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [systemType, setSystemType] = useState<"Machinery" | "Electrical" | "Software" | "Chemical" | "Civil" | "General">("Machinery");
  const [selectedStandards, setSelectedStandards] = useState<Array<"ISO" | "OSHA" | "IEEE" | "IEC" | "ASME">>([
    "ISO",
    "OSHA",
  ]);

  const toggleStandard = (std: "ISO" | "OSHA" | "IEEE" | "IEC" | "ASME") => {
    if (selectedStandards.includes(std)) {
      if (selectedStandards.length > 1) {
        setSelectedStandards(selectedStandards.filter((s) => s !== std));
      }
    } else {
      setSelectedStandards([...selectedStandards, std]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreateProject({
      name: name.trim(),
      description: description.trim(),
      systemType,
      standards: selectedStandards,
    });
    // Reset form
    setName("");
    setDescription("");
    setSystemType("Machinery");
    setSelectedStandards(["ISO", "OSHA"]);
    setShowCreateForm(false);
  };

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.systemType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-full flex-col bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 p-4 border-r border-slate-300 dark:border-slate-800" id="project-sidebar">
      {/* Sidebar Header */}
      <div className="mb-4 flex items-center justify-between">
        <span className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500">
          <FolderKanban className="h-4 w-4 text-blue-600" />
          Safety Scopes
        </span>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="flex h-8 items-center gap-1 rounded-sm bg-slate-900 px-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-600 cursor-pointer"
          id="btn-new-project"
        >
          <Plus className="h-3.5 w-3.5" />
          New Scope
        </button>
      </div>

      {/* New Project Form (Collapsible) */}
      {showCreateForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-4 rounded-sm bg-slate-50 dark:bg-slate-800/40 p-4 border border-slate-300 dark:border-slate-700 space-y-3"
          id="project-creation-form"
        >
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Project Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Conveyor Assembly System"
              className="w-full rounded-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-850 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Brief Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Summary of engineering machinery or subsystem specs..."
              rows={2}
              className="w-full rounded-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-705 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 resize-none"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">System Category</label>
            <select
              value={systemType}
              onChange={(e) => setSystemType(e.target.value as any)}
              className="w-full rounded-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
            >
              <option value="Machinery">Machinery &amp; Mechanical</option>
              <option value="Electrical">Electrical &amp; Electronics</option>
              <option value="Software">Software &amp; Control Systems</option>
              <option value="Chemical">Chemical &amp; Process Safety</option>
              <option value="Civil">Civil &amp; Structural Works</option>
              <option value="General">General Industrial Systems</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Reference Standards</label>
            <div className="flex flex-wrap gap-1">
              {(["ISO", "OSHA", "IEEE", "IEC", "ASME"] as const).map((std) => (
                <button
                  type="button"
                  key={std}
                  onClick={() => toggleStandard(std)}
                  className={`rounded-sm px-2 py-1 text-[9px] font-bold tracking-tight transition ${
                    selectedStandards.includes(std)
                      ? "bg-blue-600 text-white"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700"
                  }`}
                >
                  {std}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="submit"
              className="flex-1 rounded-sm bg-blue-600 py-1.5 text-xs font-bold text-white hover:bg-blue-700 transition uppercase tracking-wider cursor-pointer"
            >
              Initialize Scope
            </button>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="rounded-sm bg-slate-200 dark:bg-slate-700 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600 transition uppercase tracking-wider cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Search Input */}
      <div className="relative mb-3">
        <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filter safety scopes..."
          className="w-full rounded-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 py-1.5 pl-8 pr-3 text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-650 focus:bg-white dark:focus:bg-slate-800"
        />
      </div>

      {/* Projects List Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 -mr-2" id="project-list-items">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-6 text-slate-400 text-xs font-sans">
            No projects found. Create a new safety compliance scope to begin.
          </div>
        ) : (
          filteredProjects.map((p) => {
            const isActive = p.id === activeProjectId;
            const latestVersion = p.versions?.[0]; 
            const hasAnalyses = p.versions && p.versions.length > 0;
            const riskValue = latestVersion?.assessment?.riskScore;

            // Compute safety level label
            let levelLabel = "N/A";
            let levelColor = "bg-slate-100 text-slate-500 border border-slate-200";
            if (hasAnalyses && typeof riskValue === "number") {
              if (riskValue <= 30) {
                levelLabel = `LOW (${riskValue}%)`;
                levelColor = "bg-green-50 text-green-700 border border-green-200";
              } else if (riskValue <= 70) {
                levelLabel = `MED (${riskValue}%)`;
                levelColor = "bg-amber-50 text-amber-700 border border-amber-200";
              } else {
                levelLabel = `HIGH (${riskValue}%)`;
                levelColor = "bg-red-50 text-red-700 border border-red-200";
              }
            }

            return (
              <div
                key={p.id}
                onClick={() => onSelectProject(p.id)}
                className={`relative group rounded-sm p-3.5 transition cursor-pointer border ${
                  isActive
                    ? "bg-blue-50/70 dark:bg-blue-950/20 border-l-4 border-l-blue-600 border-t border-b border-r border-blue-200 dark:border-blue-900/50 text-slate-900 dark:text-slate-100 shadow-sm"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 hover:border-slate-305 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
                id={`project-card-${p.id}`}
              >
                {/* Delete button (displays on hover) */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm(`Do you want to delete safety scope "${p.name}"?`)) {
                      onDeleteProject(p.id);
                    }
                  }}
                  className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-650 transition p-1 hover:bg-slate-100 rounded"
                  title="Delete scope"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>

                <div className="flex items-center gap-1.5 mb-1 pr-6">
                  <Box className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                  <h3 className="font-sans text-xs font-bold truncate tracking-tight">{p.name}</h3>
                </div>

                <p className="text-[11px] text-slate-500 line-clamp-1 mb-2 pr-6">{p.description || "No description provided."}</p>

                <div className="flex items-center justify-between gap-2 text-[10px]">
                  {/* Category Pill */}
                  <span className="bg-slate-150 text-slate-700 px-1.5 py-0.5 rounded-sm font-mono text-[9px]">
                    {p.systemType}
                  </span>

                  {/* Risk Badge */}
                  <span className={`px-1.5 py-0.5 rounded-sm font-bold font-mono text-[9px] uppercase ${levelColor}`}>
                    {hasAnalyses ? `RISK: ${levelLabel}` : "UNANALYZED"}
                  </span>
                </div>

                {/* Substats */}
                <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Shield className="h-2.5 w-2.5 text-slate-400" />
                    {p.standards.join("/")}
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText className="h-2.5 w-2.5 text-slate-400" />
                    v{p.versions?.length || 0} audits
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
