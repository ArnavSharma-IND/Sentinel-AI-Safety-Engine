/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  FileText,
  ClipboardList,
  AlertTriangle,
  FileCheck,
  TrendingDown,
  Activity,
  Award,
  ChevronDown,
  Layers,
  Clock,
  ExternalLink,
  ShieldAlert,
  ArrowRight
} from "lucide-react";
import { Project, ChecklistVersion } from "../types";
import ChecklistTab from "./ChecklistTab";
import RiskMatrixTab from "./RiskMatrixTab";
import ComplianceReportTab from "./ComplianceReportTab";
import FailureModesTab from "./FailureModesTab";
import MitigationsTab from "./MitigationsTab";
import AuditReportTab from "./AuditReportTab";

interface AssessmentViewerProps {
  project: Project;
  activeVersionId: string | null;
  onSelectVersion: (verId: string) => void;
  onToggleChecklistItem: (itemId: string, checked: boolean, notes?: string) => void;
  onUpdateVersionStatus: (verId: string, status: "Draft" | "Review" | "Approved") => void;
}

type TabType = "summary" | "checklist" | "matrix" | "compliance" | "fmea" | "mitigations" | "audit";

export default function AssessmentViewer({
  project,
  activeVersionId,
  onSelectVersion,
  onToggleChecklistItem,
  onUpdateVersionStatus,
}: AssessmentViewerProps) {
  const [activeTab, setActiveTab] = useState<TabType>("summary");

  const versions = project.versions || [];
  const currentVersion = versions.find((v) => v.versionId === activeVersionId) || versions[0];

  if (!currentVersion) {
    return (
      <div className="rounded-sm border border-slate-300 bg-white p-8 text-center text-slate-500 flex flex-col items-center justify-center space-y-3">
        <Layers className="h-12 w-12 text-slate-350" />
        <h3 className="font-sans text-sm font-bold text-slate-800">No Assessment Audits Formulated</h3>
        <p className="text-xs text-slate-500 max-w-sm">
          Please provide the system specifications and architectural parameters on the trigger form to initiate your first safety compliance audit.
        </p>
      </div>
    );
  }

  const assessment = currentVersion.assessment;
  const riskScore = assessment.riskScore;

  // Track risk score over versions to display a visual compliance progression timeline!
  const sortedVersions = [...versions].sort((a, b) => a.versionNumber - b.versionNumber);

  // Compute Risk level colors
  let dialColor = "text-emerald-600";
  let dialBg = "bg-emerald-50 border-emerald-200";
  let dialLabel = "LOW RISK";

  if (riskScore > 70) {
    dialColor = "text-red-650";
    dialBg = "bg-red-50 border-red-200";
    dialLabel = "HIGH DANGER";
  } else if (riskScore > 30) {
    dialColor = "text-amber-600";
    dialBg = "bg-amber-50 border-amber-200";
    dialLabel = "MODERATE RISK";
  }

  return (
    <div className="space-y-6" id="assessment-viewer-container">
      {/* Dynamic Metric Cards Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="dashboard-metric-cards">
        {/* Safety Risk Card */}
        <div className="bg-white dark:bg-slate-900 border-t-4 border-t-blue-600 border-x border-b border-slate-300 dark:border-slate-800 p-4 flex flex-col justify-between shadow-sm">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Safety Risk Score</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-black text-slate-800 dark:text-white font-mono">{riskScore}%</h3>
              <span className={`text-[10px] font-bold font-mono uppercase ${dialColor}`}>{dialLabel}</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-sm mt-3 overflow-hidden">
            <div className={`h-full ${riskScore > 70 ? 'bg-red-500' : riskScore > 30 ? 'bg-amber-500' : 'bg-green-500'}`} style={{ width: `${riskScore}%` }}></div>
          </div>
        </div>

        {/* Critical Violations Card */}
        <div className="bg-white dark:bg-slate-900 border-t-4 border-t-red-650 border-x border-b border-slate-300 dark:border-slate-800 p-4 flex flex-col justify-between shadow-sm">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Critical Violations</p>
            <div className="flex items-baseline gap-2">
              <h3 className={`text-3xl font-black font-mono ${assessment.criticalViolations?.length > 0 ? "text-red-655" : "text-slate-800 dark:text-white"}`}>
                {assessment.criticalViolations?.length || 0}
              </h3>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Discovered</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-3 uppercase tracking-wide">
            {assessment.criticalViolations?.length > 0 ? "IMMEDIATE ACTIONS REQUIRED" : "ZERO COMPROMISES REPORTED"}
          </p>
        </div>

        {/* Hazards Identified Card */}
        <div className="bg-white dark:bg-slate-900 border-t-4 border-t-slate-800 border-x border-b border-slate-300 dark:border-slate-800 p-4 flex flex-col justify-between shadow-sm transition-colors duration-200">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Hazards Identified</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-black text-slate-800 dark:text-white font-mono">{assessment.hazards?.length || 0}</h3>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Severe Modes</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-450 dark:text-slate-500 font-mono mt-3 uppercase truncate">
            {assessment.hazards?.[0]?.category || "No active hazards identified"}
          </p>
        </div>

        {/* Standards & Version Card */}
        <div className="bg-white dark:bg-slate-900 border-t-4 border-t-emerald-600 border-x border-b border-slate-300 dark:border-slate-800 p-4 flex flex-col justify-between shadow-sm transition-colors duration-200">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Standards Alignment</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">{project.standards.slice(0, 3).join("/")}</h3>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">v{currentVersion.versionNumber} State</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-3 text-[10px] font-mono text-slate-500 dark:text-slate-450">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>{currentVersion.status || "Draft"} Status Verified</span>
          </div>
        </div>
      </div>

      {/* Version timeline selection & status sign-off */}
      <div className="rounded-sm border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 shadow-sm transition-colors duration-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest block animate-pulse">ACTIVE SCOPE DETAILS</span>
            <h3 className="text-base font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight leading-tight">{project.name}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">{project.description}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Clock className="h-4 w-4 text-slate-400 dark:text-slate-500" />
            <select
              value={currentVersion.versionId}
              onChange={(e) => onSelectVersion(e.target.value)}
              className="rounded-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs px-3 py-1.5 font-mono text-slate-750 dark:text-slate-200 cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-600 dark:focus:bg-slate-800"
            >
              {versions.map((v) => (
                <option key={v.versionId} value={v.versionId}>
                  Audit Version {v.versionNumber} ({new Date(v.createdAt).toLocaleDateString()}) {v.versionId === versions[0].versionId ? "- Active" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Progression and Status buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest block">COMPLIANCE TIMELINE</span>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {sortedVersions.map((v, idx) => {
                const isCurrent = v.versionId === currentVersion.versionId;
                const score = v.assessment.riskScore;
                let pillBg = "bg-green-50 text-green-700 border border-green-250";
                if (score > 70) pillBg = "bg-red-50 text-red-650 border border-red-200";
                else if (score > 30) pillBg = "bg-amber-50 text-amber-700 border border-amber-200";

                return (
                  <React.Fragment key={v.versionId}>
                    {idx > 0 && <ArrowRight className="h-3 w-3 text-slate-400 dark:text-slate-600 shrink-0" />}
                    <div
                      onClick={() => onSelectVersion(v.versionId)}
                      className={`px-3 py-1.5 rounded-sm cursor-pointer transition shrink-0 text-center text-xs flex items-center gap-2 border ${
                        isCurrent
                          ? "border-blue-600 bg-blue-50 dark:bg-blue-950/30 text-blue-900 dark:text-blue-300 font-bold"
                          : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 hover:border-slate-400"
                      }`}
                    >
                      <span className="font-mono">V{v.versionNumber}</span>
                      <span className={`px-1 rounded-sm text-[9px] font-mono font-bold ${pillBg}`}>
                        Risk: {score}%
                      </span>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-850 p-2 border border-slate-200 dark:border-slate-800 rounded-sm">
            <span className="text-[9px] font-mono text-slate-405 dark:text-slate-500 uppercase font-black tracking-widest font-bold">Sign-off:</span>
            <div className="flex gap-1">
              {(["Draft", "Review", "Approved"] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => onUpdateVersionStatus(currentVersion.versionId, status)}
                  className={`rounded-sm text-[9px] font-bold font-mono py-1 px-2.5 transition cursor-pointer uppercase ${
                    currentVersion.status === status
                      ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900"
                      : "bg-white dark:bg-slate-805 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs navigation row */}
      <div className="border-b border-slate-300 dark:border-slate-800">
        <nav className="flex flex-wrap -mb-px space-x-1 sm:space-x-3 overflow-x-auto pb-1" id="section-navigation-tabs">
          {[
            { id: "summary", label: "Executive Summary", icon: FileText },
            { id: "checklist", label: "Inspections Checklist", icon: ClipboardList },
            { id: "matrix", label: "Hazard Risk Matrix", icon: Layers },
            { id: "compliance", label: "Regulations Alignment", icon: ShieldAlert },
            { id: "fmea", label: "FMEA & Exposure", icon: Activity },
            { id: "mitigations", label: "Remedial Actions", icon: TrendingDown },
            { id: "audit", label: "Official Certificate", icon: Award },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 py-3 px-4 border-b-2 font-bold text-xs uppercase tracking-wider transition whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "border-blue-600 text-blue-600 font-extrabold"
                    : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700"
                }`}
                id={`tab-trigger-${tab.id}`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Active Tab Panel Wrapper */}
      <div className="transition-all duration-300" id="tab-content-panel">
        {activeTab === "summary" && (
          <div className="bg-white dark:bg-slate-900 rounded-sm border border-slate-300 dark:border-slate-800 p-5 space-y-5 shadow-sm" id="summary-section">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 tracking-tight">AI Compliance Executive Summary</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-mono uppercase mt-0.5">Audit Version: V{currentVersion.versionNumber}</p>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-305 leading-relaxed text-justify font-sans whitespace-pre-wrap">
              {assessment.executiveSummary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Highlight summary metrics */}
              <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-4 rounded-sm space-y-2">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-300 font-mono uppercase">Assessments Quick Stats</h4>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                  <div className="bg-white dark:bg-slate-900 p-2.5 border border-slate-100 dark:border-slate-800 rounded-sm">
                    <span className="text-slate-400 dark:text-slate-500 block uppercase text-[9px]">Hazards Found</span>
                    <strong className="text-lg text-slate-800 dark:text-slate-100 font-extrabold">{assessment.hazards?.length || 0}</strong>
                  </div>
                  <div className="bg-white dark:bg-slate-900 p-2.5 border border-slate-100 dark:border-slate-800 rounded-sm">
                    <span className="text-slate-400 dark:text-slate-500 block uppercase text-[9px]">Compliance Checks</span>
                    <strong className="text-lg text-slate-800 dark:text-slate-100 font-extrabold">{assessment.complianceChecks?.length || 0}</strong>
                  </div>
                  <div className="bg-white dark:bg-slate-900 p-2.5 border border-slate-100 dark:border-slate-800 rounded-sm">
                    <span className="text-slate-400 dark:text-slate-500 block uppercase text-[9px]">Critical Violations</span>
                    <strong className="text-lg text-slate-800 dark:text-slate-100 font-extrabold text-red-655">{assessment.criticalViolations?.length || 0}</strong>
                  </div>
                  <div className="bg-white dark:bg-slate-905 p-2.5 border border-slate-100 dark:border-slate-800 rounded-sm">
                    <span className="text-slate-400 dark:text-slate-550 block uppercase text-[9px]">Required Fixes</span>
                    <strong className="text-lg text-slate-805 dark:text-slate-150 font-extrabold text-red-655">{assessment.recommendations?.length || 0}</strong>
                  </div>
                </div>
              </div>

              {/* Diagram thumbnail container if uploaded */}
              {currentVersion.diagramBase64 && (
                <div className="border border-slate-200 dark:border-slate-805 rounded-sm p-3 bg-slate-50 dark:bg-slate-950 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase font-bold mb-1.5 block">Attached Schematic Diagram Drawing</span>
                  <div className="h-32 rounded-sm border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex items-center justify-center">
                    <img src={currentVersion.diagramBase64} alt="Engineering schematic" className="max-h-full max-w-full object-contain" />
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono mt-1 text-center truncate">{currentVersion.diagramMimeType}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "checklist" && (
          <ChecklistTab checklistItems={assessment.checklistItems} onToggleItem={onToggleChecklistItem} />
        )}

        {activeTab === "matrix" && (
          <RiskMatrixTab hazards={assessment.hazards} riskMatrix={assessment.riskMatrix} />
        )}

        {activeTab === "compliance" && (
          <ComplianceReportTab
            complianceChecks={assessment.complianceChecks}
            criticalViolations={assessment.criticalViolations}
          />
        )}

        {activeTab === "fmea" && (
          <FailureModesTab failureModes={assessment.failureModes} humanSafetyRisks={assessment.humanSafetyRisks} />
        )}

        {activeTab === "mitigations" && (
          <MitigationsTab recommendations={assessment.recommendations} />
        )}

        {activeTab === "audit" && (
          <AuditReportTab auditReport={assessment.auditReport} project={project} version={currentVersion} />
        )}
      </div>
    </div>
  );
}
