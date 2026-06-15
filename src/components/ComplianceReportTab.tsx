/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FileBadge, AlertTriangle, CheckCircle, HelpCircle, ShieldAlert, Target } from "lucide-react";
import { ComplianceItem, CriticalViolationItem, ComplianceStatusType } from "../types";

interface ComplianceReportTabProps {
  complianceChecks: ComplianceItem[];
  criticalViolations: CriticalViolationItem[];
}

export default function ComplianceReportTab({
  complianceChecks,
  criticalViolations,
}: ComplianceReportTabProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | ComplianceStatusType>("All");

  if (!complianceChecks || complianceChecks.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        <FileBadge className="mx-auto h-12 w-12 text-slate-300 mb-2" />
        <p className="text-sm font-semibold">No Compliance Details generated.</p>
        <p className="text-xs text-slate-400 mt-1">Please trigger an AI Compliance check to examine regulations alignment.</p>
      </div>
    );
  }

  const filteredChecks = complianceChecks.filter(
    (check) => activeFilter === "All" || check.status === activeFilter
  );

  // Status Style Helper
  const getStatusBadge = (status: ComplianceStatusType) => {
    switch (status) {
      case "Compliant":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Not Compliant":
        return "bg-red-50 text-red-700 border-red-200 animate-pulse";
      case "Partial":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "N/A":
        return "bg-slate-100 text-slate-500 border-slate-200";
    }
  };

  const getStatusIcon = (status: ComplianceStatusType) => {
    switch (status) {
      case "Compliant":
        return <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />;
      case "Not Compliant":
        return <AlertTriangle className="h-4 w-4 text-red-600 shrink-0" />;
      case "Partial":
        return <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0" />;
      case "N/A":
        return <HelpCircle className="h-4 w-4 text-slate-400 shrink-0" />;
    }
  };

  return (
    <div className="space-y-6" id="compliance-panel">
      {/* Critical Violations Warning Header (Rendered only if there's any critical violation) */}
      {criticalViolations && criticalViolations.length > 0 && (
        <div className="rounded-xl border border-red-200 bg-red-50/50 p-5 space-y-3.5" id="violations-container">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-red-600 animate-bounce" />
            <div>
              <h3 className="font-sans text-sm font-bold text-red-900 tracking-tight">
                CRITICAL COMPLIANCE VIOLATIONS DETECTED ({criticalViolations.length})
              </h3>
              <p className="text-[11px] text-red-700">Immediate action is required to avoid potential workplace shutdowns, civil fines, or catastrophic injuries.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {criticalViolations.map((viol) => (
              <div
                key={viol.id}
                className="bg-white border border-red-200 p-3.5 rounded-lg space-y-1.5 shadow-sm"
              >
                <div className="flex justify-between items-start gap-2">
                  <span className="font-mono text-[9px] font-bold text-red-800 bg-red-50 border border-red-200 px-1.5 py-0.25 rounded uppercase">
                    Ref: {viol.standardOrReg}
                  </span>
                  <span className="text-[9px] font-mono text-slate-400 font-bold uppercase">{viol.id}</span>
                </div>
                <h5 className="font-sans text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
                  {viol.title}
                </h5>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">{viol.description}</p>
                <p className="text-[10px] text-red-700 font-medium font-sans border-t border-dashed border-red-100 pt-1.5">
                  <strong>Consequence: </strong> {viol.consequence}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Standard Compliance Table segment */}
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="font-sans text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <FileBadge className="h-5 w-5 text-red-600" />
              Standard Regulation Audit Ledger
            </h3>
            <p className="text-xs text-slate-500">Evaluation details against specific clauses, subsections, and directives.</p>
          </div>

          {/* Status filtering tabs */}
          <div className="flex flex-wrap gap-1.5">
            {(["All", "Compliant", "Not Compliant", "Partial", "N/A"] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter as any)}
                className={`rounded px-2.5 py-1 text-[11px] font-semibold transition border ${
                  activeFilter === filter
                    ? "bg-slate-900 text-white border-slate-950"
                    : "bg-white text-slate-600 hover:bg-slate-100 border-slate-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Ledger list */}
        <div className="space-y-3">
          {filteredChecks.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs rounded-xl border border-dashed border-slate-200 bg-slate-50">
              No audit records match the selected status filter.
            </div>
          ) : (
            filteredChecks.map((check) => (
              <div
                key={check.id}
                className="bg-white border border-slate-200 rounded-xl p-4 transition hover:border-slate-350 shadow-sm flex flex-col sm:flex-row gap-4"
                id={`compliance-item-${check.id}`}
              >
                {/* Left Side standard badge and Status tracker */}
                <div className="sm:w-48 shrink-0 space-y-2">
                  <div className="space-y-0.5">
                    <span className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-tight">Standard Node:</span>
                    <h5 className="font-sans text-xs font-bold text-slate-800 leading-tight">
                      {check.standard}
                    </h5>
                    {check.clause && (
                      <p className="text-[10px] text-slate-400 font-mono">Clause: {check.clause}</p>
                    )}
                  </div>

                  {/* Status Indicator Pill */}
                  <div className={`rounded-md border p-1.5 flex items-center gap-2 ${getStatusBadge(check.status)}`}>
                    {getStatusIcon(check.status)}
                    <span className="text-[11px] font-bold uppercase tracking-wide font-mono leading-none">
                      {check.status}
                    </span>
                  </div>
                </div>

                {/* Right side check values */}
                <div className="flex-1 space-y-1.5">
                  <h4 className="font-sans text-xs font-bold text-slate-900 flex items-center gap-2">
                    <Target className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    {check.title}
                  </h4>
                  
                  <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-105">
                    <p className="text-[11px] font-bold text-slate-600 font-mono uppercase tracking-wide mb-1">Regulatory Requirement:</p>
                    <p className="text-xs text-slate-600 font-sans leading-relaxed">{check.requirement}</p>
                  </div>

                  <p className="text-xs text-slate-500 font-sans leading-relaxed pt-1">
                    <strong>AI Compliance Evaluation Justification:</strong> {check.reason}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
