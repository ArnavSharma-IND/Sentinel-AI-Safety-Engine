/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Server, KeyRound, AlertTriangle, Cpu, Sun, Moon } from "lucide-react";

interface DashboardHeaderProps {
  apiHealthy: boolean;
  apiKeyConfigured: boolean;
  totalProjects: number;
  isDark: boolean;
  onToggleDark: () => void;
}

export default function DashboardHeader({
  apiHealthy,
  apiKeyConfigured,
  totalProjects,
  isDark,
  onToggleDark,
}: DashboardHeaderProps) {
  return (
    <header className="h-[72px] border-b border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between px-6 shrink-0 z-10 shadow-sm transition-colors duration-200" id="app-header">
      {/* Branding with rotated square logo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 flex items-center justify-center rounded-sm rotate-45 shadow-sm">
          <div className="w-4 h-4 bg-white dark:bg-slate-900 -rotate-45 flex items-center justify-center">
            <Cpu className="h-3 w-3 text-blue-600" />
          </div>
        </div>
        <div>
          <h1 className="font-sans font-extrabold text-lg tracking-tight text-slate-800 dark:text-slate-100 uppercase leading-none">
            Sentinel AI <span className="text-blue-600">Safety Engine</span>
          </h1>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono tracking-wider uppercase mt-1">
            Engineering Standards Compliance &amp; Risk Platform
          </p>
        </div>
      </div>

      {/* Navigation / Metric Indicators bar */}
      <nav className="flex items-center gap-4 md:gap-6">
        <div className="hidden sm:flex items-center gap-4 text-xs font-mono">
          {/* Active Projects count */}
          <div className="flex items-center gap-1.5 border-r border-slate-200 dark:border-slate-800 pr-4 py-1">
            <Server className="h-3 w-3 text-slate-400 dark:text-slate-500" />
            <span className="text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">Scopes:</span>
            <strong className="text-slate-800 dark:text-slate-200 font-bold bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded-sm">{totalProjects}</strong>
          </div>

          {/* Core API Health */}
          <div className="flex items-center gap-2 border-r border-slate-200 dark:border-slate-800 pr-4 py-1">
            <span className={`w-2 h-2 rounded-full ${apiHealthy ? "bg-emerald-500" : "bg-red-500 animate-pulse"}`}></span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-semibold">
              {apiHealthy ? "Systems Active" : "Engine Fault"}
            </span>
          </div>

          {/* Secrets Config status */}
          <div className="flex items-center gap-1.5 pr-4 py-1">
            <KeyRound className={`h-3 w-3 ${apiKeyConfigured ? "text-emerald-500" : "text-amber-500 animate-pulse"}`} />
            <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-semibold">Key:</span>
            <strong className={`font-bold text-[9px] uppercase tracking-wide px-1.5 py-0.5 rounded-sm ${
              apiKeyConfigured ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400" : "bg-amber-50 dark:bg-amber-950/50 text-amber-700"
            }`}>
              {apiKeyConfigured ? "SECURE" : "CONFIG REQUIRED"}
            </strong>
          </div>
        </div>

        {/* Day/Night Toggle Button */}
        <button
          onClick={onToggleDark}
          className="p-1.5 sm:p-2 rounded-sm border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer flex items-center justify-center gap-1.5"
          title="Toggle Day/Night Theme"
          id="day-night-toggle"
        >
          {isDark ? (
            <>
              <Sun className="h-3.5 w-3.5 text-amber-500" />
              <span className="hidden lg:inline text-[9px] font-mono font-black uppercase tracking-widest text-slate-300">DAY</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-indigo-500" />
              <span className="hidden lg:inline text-[9px] font-mono font-black uppercase tracking-widest text-slate-500">NIGHT</span>
            </>
          )}
        </button>

        {/* User Card */}
        <div className="flex items-center gap-3 border-l border-slate-200 dark:border-slate-800 pl-4 py-1">
          <div className="text-right hidden md:block">
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Arnav Sharma</p>
          </div>
          <div className="w-[38px] h-[38px] bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-300 font-bold border border-slate-300 dark:border-slate-700 text-xs shadow-inner">
            AS
          </div>
        </div>
      </nav>

      {/* Floating alert inside header space if key missing */}
      {!apiKeyConfigured && (
        <div className="absolute top-[73px] left-6 right-6 bg-amber-50 border border-amber-205 p-2 rounded-sm text-amber-900 text-[11px] flex items-center gap-2 z-50 shadow-md">
          <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
          <div className="flex-1 font-sans">
            <span className="font-bold">Gemini API Key missing:</span> Setup your API secrets in the{" "}
            <strong>Settings &gt; Secrets</strong> sidebar to activate model evaluations.
          </div>
        </div>
      )}
    </header>
  );
}

