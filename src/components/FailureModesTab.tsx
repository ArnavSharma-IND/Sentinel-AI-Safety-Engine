/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Hammer, CircleAlert, Sparkles, Shield, Cpu, Activity } from "lucide-react";
import { FailureModeItem, HumanSafetyRiskItem, SeverityType } from "../types";

interface FailureModesTabProps {
  failureModes: FailureModeItem[];
  humanSafetyRisks: HumanSafetyRiskItem[];
}

export default function FailureModesTab({
  failureModes,
  humanSafetyRisks,
}: FailureModesTabProps) {
  if (!failureModes || failureModes.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        <Activity className="mx-auto h-12 w-12 text-slate-300 mb-2" />
        <p className="text-sm font-semibold">No System Failure Modes analysis generated.</p>
        <p className="text-xs text-slate-400 mt-1">Initialize an AI auditing run to evaluate subsystems FMEA and operational exposure risks.</p>
      </div>
    );
  }

  // Severity display style helpers
  const getSeverityBadge = (severity: SeverityType) => {
    switch (severity) {
      case "Critical":
        return "bg-red-100 text-red-800 border-red-300 font-bold";
      case "High":
        return "bg-orange-100 text-orange-850 border-orange-200 font-bold";
      case "Medium":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "Low":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5" id="fmea-risk-tab">
      {/* Failure Modes & Effects Analysis (FMEA) Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4 shadow-sm">
        <div>
          <h3 className="font-sans text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Cpu className="h-5 w-5 text-red-600" />
            Failure Modes &amp; Effects Analysis (FMEA)
          </h3>
          <p className="text-xs text-slate-500 mt-1">Evaluating component malfunction modes, systemic impacts, and engineering detection telemetry.</p>
        </div>

        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
          {failureModes.map((fmea) => (
            <div
              key={fmea.id}
              className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2 relative"
              id={`fmea-item-${fmea.id}`}
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-250 pb-1.5">
                <span className="font-mono text-[9px] font-bold text-slate-700 bg-slate-200 px-1.5 py-0.25 rounded">
                  Component: {fmea.component}
                </span>
                <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.25 rounded border ${getSeverityBadge(
                  fmea.severity
                )}`}>
                  {fmea.severity}
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-800 font-bold">
                  <span className="text-red-600">Model:</span> {fmea.failureMode}
                </p>
                <p className="text-xs text-slate-600">
                  <strong className="text-slate-700 font-semibold">Effect:</strong> {fmea.effect}
                </p>
              </div>

              <div className="bg-white p-2 rounded border border-slate-105 text-[11px] text-slate-500 font-sans leading-snug">
                <strong className="text-slate-600 font-semibold font-mono uppercase tracking-wide">Detection &amp; Telemetry:</strong>{" "}
                {fmea.detectionMethod}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Human Exposure & Physiological Safety Risks */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4 shadow-sm">
        <div>
          <h3 className="font-sans text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Shield className="h-5 w-5 text-red-600" />
            Human-Machine Exposure Safety Risks
          </h3>
          <p className="text-xs text-slate-500 mt-1">Analyzing physical danger exposure profiles, ergonomical, mechanical, thermal, or electronic hazards per operational role.</p>
        </div>

        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
          {humanSafetyRisks.map((risk) => (
            <div
              key={risk.id}
              className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2"
              id={`human-risk-${risk.id}`}
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-250 pb-1.5">
                <span className="font-mono text-[9px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-1.5 py-0.25 rounded uppercase">
                  Role Exposed: {risk.role}
                </span>
                <span className="text-[9px] font-mono text-slate-400 font-bold uppercase">{risk.id}</span>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-600">
                  <strong className="text-slate-700 font-semibold font-mono text-[9px] uppercase tracking-wide">Exposure Vector:</strong>{" "}
                  <span className="bg-slate-200/60 px-1.5 py-0.25 rounded text-slate-800 font-bold">{risk.exposureType}</span>
                </p>
                <p className="text-xs text-slate-800 leading-normal">
                  <strong className="text-slate-700 font-semibold">Incident Condition:</strong> {risk.risk}
                </p>
              </div>

              <div className="bg-red-50/50 p-2 rounded border border-red-100 text-[11px] text-red-900 font-sans leading-snug">
                <strong className="text-red-700 font-bold font-sans uppercase tracking-wide">Injury Potential:</strong>{" "}
                {risk.injuryPotential}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
