/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sparkles, CheckCircle2, AlertCircle, TrendingDown, Gauge } from "lucide-react";
import { MitigationItem, DifficultyType } from "../types";

interface MitigationsTabProps {
  recommendations: MitigationItem[];
}

export default function MitigationsTab({ recommendations }: MitigationsTabProps) {
  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        <TrendingDown className="mx-auto h-12 w-12 text-slate-300 mb-2" />
        <p className="text-sm font-semibold">No Mitigations suggested.</p>
        <p className="text-xs text-slate-400 mt-1">Initialize audit analysis on system instructions to formulate mitigation recommendations.</p>
      </div>
    );
  }

  // Cost status style helper
  const getDifficultyBadge = (difficulty: DifficultyType) => {
    switch (difficulty) {
      case "High":
        return "bg-purple-100 text-purple-800 border-purple-200 font-bold";
      case "Medium":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "Low":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
    }
  };

  return (
    <div className="space-y-4" id="mitigations-panel">
      {/* Intro info card */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <h3 className="font-sans text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-red-600" />
          Recommended Mitigations &amp; Corrective Actions
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Apply these systemic precautions, physical designs, and procedural adjustments to compress the risk index profile and align with targets.
        </p>
      </div>

      {/* Grid of recommended steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className="bg-white border border-slate-200 rounded-xl p-4 transition hover:border-slate-350 shadow-sm flex flex-col justify-between space-y-3"
            id={`recommendation-card-${rec.id}`}
          >
            {/* Upper row meta */}
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                <span className="font-mono text-[9px] font-bold text-slate-500 uppercase">Recommendation node: {rec.id}</span>
                <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.25 rounded border ${getDifficultyBadge(
                  rec.costDifficulty
                )}`}>
                  Difficulty: {rec.costDifficulty}
                </span>
              </div>

              {/* Title & Description */}
              <h4 className="font-sans text-xs font-bold text-slate-900 leading-tight">
                {rec.title}
              </h4>
              <p className="text-xs text-slate-600 font-sans leading-relaxed pt-1">{rec.description}</p>
            </div>

            {/* Resolved relation link */}
            <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-105 text-[11px] text-slate-600 space-y-1">
              <span className="font-mono text-[9px] font-bold text-red-700 uppercase flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                Targeting Hazard Connection:
              </span>
              <p className="font-sans italic">{rec.hazardAddressed}</p>
            </div>

            {/* Step-by-step resolution command */}
            <div className="bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100 text-[11px] text-slate-700 space-y-1">
              <span className="font-sans text-[9px] text-emerald-800 font-bold uppercase flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                Engineering Implementation Step:
              </span>
              <p className="font-sans leading-relaxed">{rec.implementationStep}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
