/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CheckSquare, Square, ClipboardList, Search, MessageSquare, AlertCircle } from "lucide-react";
import { SafetyChecklistItem } from "../types";

interface ChecklistTabProps {
  checklistItems: SafetyChecklistItem[];
  onToggleItem: (itemId: string, checked: boolean, notes?: string) => void;
}

export default function ChecklistTab({ checklistItems, onToggleItem }: ChecklistTabProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState("");

  if (!checklistItems || checklistItems.length === 0) {
    return (
      <div className="rounded-sm border border-slate-300 bg-white p-8 text-center text-slate-500 shadow-sm">
        <ClipboardList className="mx-auto h-12 w-12 text-slate-300 mb-2" />
        <p className="text-sm font-semibold">No checklist items generated.</p>
        <p className="text-xs text-slate-400 mt-1">Please trigger an AI Safety Compliance report to construct this audit list.</p>
      </div>
    );
  }

  // Get distinct categories
  const categories = ["All", ...Array.from(new Set(checklistItems.map((item) => item.category)))];

  const filteredItems = checklistItems.filter((item) => {
    const matchesSearch =
      item.check.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.referenceStandard.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.guidanceText.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const completedCount = checklistItems.filter((i) => i.checked).length;
  const totalCount = checklistItems.length;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const startEditingNotes = (item: SafetyChecklistItem) => {
    setEditingNotesId(item.id);
    setTempNotes(item.notes || "");
  };

  const saveNotes = (itemId: string, checked: boolean) => {
    onToggleItem(itemId, checked, tempNotes);
    setEditingNotesId(null);
  };

  return (
    <div className="space-y-4" id="checklist-panel">
      {/* Score Tracker header */}
      <div className="rounded-sm border border-slate-300 bg-white p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
        <div>
          <h3 className="font-sans text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-blue-600" />
            Compliance Checklist Inspection
          </h3>
          <p className="text-xs text-slate-500 mt-1 font-sans">Perform physical lockouts, system audits, and verify mechanical interlocks with real-time feedback saving.</p>
        </div>

        {/* Progress tracker bar */}
        <div className="sm:w-64 space-y-1.5 shrink-0">
          <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 font-bold tracking-wider">
            <span>AUDIT PROGRESS:</span>
            <strong>{completedCount} / {totalCount} ({completionPercentage}%)</strong>
          </div>
          <div className="h-2 w-full rounded-sm bg-slate-100 overflow-hidden border border-slate-205">
            <div 
              className="h-full bg-blue-600 transition-all duration-300" 
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter and search controls */}
      <div className="flex flex-col md:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search checks, reference parameters, standards..."
            className="w-full rounded-sm bg-slate-50 border border-slate-300 py-1.5 pl-9 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:bg-white"
          />
        </div>

        {/* Category switcher pills */}
        <div className="flex flex-wrap gap-1 max-w-xl">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-sm px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition cursor-pointer ${
                activeCategory === cat
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800 border border-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Checklist items */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="text-center py-8 text-slate-405 text-xs rounded-sm border border-slate-300 bg-slate-50 font-sans">
            No audits match the active search filter. Clear your query or explore higher nodes.
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className={`rounded-sm border p-4 transition flex gap-3.5 shadow-sm ${
                item.checked
                  ? "bg-green-50/50 border-green-300"
                  : "bg-white border-slate-300 hover:border-slate-400"
              }`}
              id={`checklist-item-${item.id}`}
            >
              {/* Checkbox Trigger */}
              <button
                type="button"
                className="mt-0.5 shrink-0 text-slate-400 hover:text-blue-600 transition cursor-pointer"
                onClick={() => onToggleItem(item.id, !item.checked, item.notes)}
              >
                {item.checked ? (
                  <CheckSquare className="h-5 w-5 text-green-600" />
                ) : (
                  <Square className="h-5 w-5 text-slate-400" />
                )}
              </button>

              {/* Main Content */}
              <div className="flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-sm font-mono text-[9px] uppercase font-black tracking-widest border border-slate-200">
                    {item.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 font-bold uppercase shrink-0">
                    Standard: {item.referenceStandard}
                  </span>
                </div>

                <p className={`text-xs font-bold text-slate-800 ${item.checked ? "line-through text-slate-400" : ""}`}>
                  {item.check}
                </p>

                <p className="text-xs text-slate-500 font-sans leading-relaxed">{item.guidanceText}</p>

                {/* Interactive auditing notes row */}
                <div className="pt-2">
                  {editingNotesId === item.id ? (
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={tempNotes}
                        onChange={(e) => setTempNotes(e.target.value)}
                        placeholder="Add on-site inspection comments, calibration figures..."
                        className="flex-1 text-xs px-2.5 py-1.5 border border-slate-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-blue-600 focus:bg-white"
                        autoFocus
                      />
                      <button
                        onClick={() => saveNotes(item.id, item.checked)}
                        className="bg-blue-600 hover:bg-blue-700 text-white rounded-sm px-3 py-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingNotesId(null)}
                        className="bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-sm px-3 py-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => startEditingNotes(item)}
                        className="text-[10px] text-slate-500 hover:text-blue-650 flex items-center gap-1 font-bold uppercase tracking-wide cursor-pointer"
                        title="Edit audit notes"
                      >
                        <MessageSquare className="h-3.5 w-3.5 text-slate-400" />
                        {item.notes ? "Edit inspection comments" : "Log physical test observations"}
                      </button>
                      
                      {item.notes && (
                        <div className="text-[10px] text-green-800 bg-green-50 rounded-sm px-2.5 py-0.5 border border-green-200 font-mono italic flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" />
                          <span>OBSERVATION: &quot;{item.notes}&quot;</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
