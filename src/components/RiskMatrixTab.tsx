/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Table, ShieldAlert, Sparkles, Filter, ChevronRight } from "lucide-react";
import { HazardDetail, RiskMatrixItem, SeverityType, LikelihoodType } from "../types";

interface RiskMatrixTabProps {
  hazards: HazardDetail[];
  riskMatrix: RiskMatrixItem[];
}

export default function RiskMatrixTab({ hazards, riskMatrix }: RiskMatrixTabProps) {
  const [selectedCell, setSelectedCell] = useState<{
    severity: SeverityType;
    likelihood: LikelihoodType;
  } | null>(null);

  if (!hazards || hazards.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        <Table className="mx-auto h-12 w-12 text-slate-300 mb-2" />
        <p className="text-sm font-semibold">No Risk Matrix available.</p>
        <p className="text-xs text-slate-400 mt-1">Please formulate an AI assessment to populate safety hazard definitions.</p>
      </div>
    );
  }

  const severities: SeverityType[] = ["Critical", "High", "Medium", "Low"];
  const likelihoods: LikelihoodType[] = ["Almost Certain", "Likely", "Possible", "Unlikely"];

  // Helper to get matching item count for cell coordinates
  const getCellDetail = (severity: SeverityType, likelihood: LikelihoodType) => {
    const entry = riskMatrix?.find(
      (item) => item.severity === severity && item.likelihood === likelihood
    );
    const matchedHazardIds = entry ? entry.hazardIds : [];
    const matchedHazards = hazards.filter((h) => matchedHazardIds.includes(h.id));
    return {
      count: matchedHazards.length,
      hazards: matchedHazards,
    };
  };

  // Helper to get color code of matrix cell based on engineering safety heat maps
  const getCellRiskColor = (severity: SeverityType, likelihood: LikelihoodType, count: number) => {
    const isSelected = selectedCell && selectedCell.severity === severity && selectedCell.likelihood === likelihood;
    const borderClass = isSelected ? "ring-2 ring-blue-600 scale-102 z-10 shadow-md" : "border-slate-300";

    // Standard Risk Heat Matrix categorization
    let bgBase = "bg-green-100 hover:bg-green-200 text-green-800"; // Low Risk
    
    // Critical or High Severity associated with upper likelihoods: extreme danger
    const isCriticalHighSev = ["Critical", "High"].includes(severity);
    const isUpperLike = ["Almost Certain", "Likely"].includes(likelihood);
    const isMidLike = likelihood === "Possible";
    
    if (severity === "Critical" && (isUpperLike || isMidLike)) {
      bgBase = "bg-red-100 text-red-900 font-bold border-red-300"; // EXTREME
    } else if (isCriticalHighSev && isUpperLike) {
      bgBase = "bg-red-50 hover:bg-red-100 text-red-955 font-bold border-red-300"; // Critical Hazard High Likelihood
    } else if (isCriticalHighSev || isUpperLike) {
      bgBase = "bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-250"; // Medium Risk
    } else if (severity === "Medium" && isMidLike) {
      bgBase = "bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200";
    } else {
      bgBase = "bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-150";
    }

    if (count === 0) {
      bgBase = "bg-slate-50 text-slate-305 hover:bg-slate-100 border-slate-200";
    }

    return `${bgBase} ${borderClass}`;
  };

  const getRiskLevelName = (severity: SeverityType, likelihood: LikelihoodType) => {
    if (severity === "Critical" && ["Almost Certain", "Likely", "Possible"].includes(likelihood)) {
      return { label: "CATASTROPHIC RISK", color: "text-red-700 bg-red-50 border border-red-300 rounded-sm" };
    }
    if (["Critical", "High"].includes(severity) && ["Almost Certain", "Likely"].includes(likelihood)) {
      return { label: "CRITICAL RISK", color: "text-red-650 bg-red-50 border border-red-100 rounded-sm" };
    }
    if (["High", "Medium"].includes(severity) || ["Almost Certain", "Likely"].includes(likelihood)) {
      return { label: "MODERATE RISK", color: "text-amber-700 bg-amber-50 border border-amber-200 rounded-sm" };
    }
    return { label: "LOW RISK", color: "text-emerald-700 bg-emerald-50 border border-emerald-250 rounded-sm" };
  };

  // Active filter details
  const activeCellData = selectedCell ? getCellDetail(selectedCell.severity, selectedCell.likelihood) : null;

  return (
    <div className="space-y-5" id="risk-matrix-panel">
      {/* Summary */}
      <div className="rounded-sm border border-slate-300 bg-white p-5 shadow-sm">
        <h3 className="font-sans text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
          <Table className="h-5 w-5 text-blue-600" />
          Likelihood vs. Severity Hazard Matrix (ISO 12100)
        </h3>
        <p className="text-xs text-slate-500 mt-1 font-sans">
          Click any cell to query and isolate hazards matched to the safety index dimension. Active hazard count is displayed.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Risk Grid layout */}
        <div className="lg:col-span-7 bg-white rounded-sm border border-slate-300 p-5 overflow-x-auto shadow-sm">
          <div className="min-w-[450px]">
            {/* Table layout representing full engineering safety matrix */}
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {/* Empty corner */}
                  <th className="p-2 text-[10px] font-mono text-slate-400 w-20 text-center uppercase tracking-wider">Likelihood</th>
                  {severities.map((sev) => (
                    <th key={sev} className="p-2 border-b border-slate-350 text-[10px] font-bold text-slate-550 text-center uppercase tracking-wider">
                      {sev}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {likelihoods.map((like) => (
                  <tr key={like}>
                    {/* Left label (Likelihood option) */}
                    <td className="p-2 font-bold font-mono text-[9px] text-slate-500 border-r border-slate-200 uppercase tracking-wider text-right pr-3 shrink-0">
                      {like}
                    </td>
                    {severities.map((sev) => {
                      const detail = getCellDetail(sev, like);
                      const isSelected = selectedCell && selectedCell.severity === sev && selectedCell.likelihood === like;

                      return (
                        <td
                          key={sev}
                          onClick={() => setSelectedCell({ severity: sev, likelihood: like })}
                          className={`p-4 border text-center transition cursor-pointer select-none relative ${getCellRiskColor(
                            sev,
                            like,
                            detail.count
                          )}`}
                        >
                          <div className="flex flex-col items-center justify-center h-10 w-full">
                            <span className="text-lg font-black font-mono">{detail.count}</span>
                            {detail.count > 0 && <span className="text-[8px] font-bold uppercase tracking-wider">Hazards</span>}
                          </div>
                          {isSelected && (
                            <div className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            
            {/* Axis Labels */}
            <div className="mt-4 text-center">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">◄ severity Severity Axis ►</span>
            </div>
          </div>
        </div>

        {/* Selected Cell Hazard Investigator details right panel */}
        <div className="lg:col-span-5 space-y-3">
          {selectedCell ? (
            <div className="rounded-sm border border-slate-300 bg-white p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-205 pb-3">
                <div className="space-y-0.5">
                  <h4 className="text-[10px] font-bold text-slate-800 font-mono flex items-center gap-1 uppercase tracking-wider">
                    <Filter className="h-3.5 w-3.5 text-blue-600" />
                    COORDINATE ANALYSIS:
                  </h4>
                  <p className="text-[11px] text-slate-505 font-sans mt-0.5">
                    {selectedCell.likelihood} vs. {selectedCell.severity}
                  </p>
                </div>
                <span className={`px-2 py-0.5 rounded-sm text-[9px] font-bold font-mono uppercase ${getRiskLevelName(selectedCell.severity, selectedCell.likelihood).color}`}>
                  {getRiskLevelName(selectedCell.severity, selectedCell.likelihood).label}
                </span>
              </div>

              {activeCellData && activeCellData.hazards.length > 0 ? (
                <div className="space-y-3 pr-1 max-h-[300px] overflow-y-auto">
                  {activeCellData.hazards.map((haz) => (
                    <div key={haz.id} className="p-3 rounded bg-slate-50 border border-slate-205 space-y-1">
                      <div className="flex justify-between items-center text-[9px] font-mono">
                        <span className="font-bold text-slate-500">{haz.id}</span>
                        <span className="bg-slate-200 text-slate-750 px-1.5 py-0.25 rounded-sm uppercase text-[8px] font-black border border-slate-300">
                          {haz.category}
                        </span>
                      </div>
                      <h5 className="text-xs font-bold text-slate-800 leading-tight flex items-center gap-1 uppercase tracking-tight mt-1">
                        <ChevronRight className="h-4 w-4 text-blue-600 shrink-0" />
                        {haz.title}
                      </h5>
                      <p className="text-xs text-slate-550 italic leading-relaxed font-sans mt-1.5">{haz.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-slate-400 text-xs font-sans">
                  No hazards mapped to this specific vector criteria coordinate. Safe design elements verified.
                </div>
              )}
              
              <button
                type="button"
                onClick={() => setSelectedCell(null)}
                className="w-full text-center text-[10px] font-mono text-slate-400 hover:text-blue-650 cursor-pointer uppercase tracking-wider font-bold pt-1"
              >
                Clear Heatmap Filters
              </button>
            </div>
          ) : (
            <div className="rounded-sm border border-slate-300 bg-slate-50/50 p-6 text-center text-slate-400 h-full flex flex-col items-center justify-center space-y-3 shadow-sm min-h-[220px]">
              <ShieldAlert className="h-8 w-8 text-slate-300" />
              <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">Select Cell to Query Hazards</p>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed font-sans">
                Evaluating structural severities against occurrence probabilities yields hazard isolations quickly.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
