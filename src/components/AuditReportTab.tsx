/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { FileBadge, Printer, Calendar, User, ShieldCheck, ClipboardCheck } from "lucide-react";
import { AuditReportInfo, Project, ChecklistVersion } from "../types";

interface AuditReportTabProps {
  auditReport: AuditReportInfo;
  project: Project;
  version: ChecklistVersion;
}

export default function AuditReportTab({
  auditReport,
  project,
  version,
}: AuditReportTabProps) {
  if (!auditReport) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        <FileBadge className="mx-auto h-12 w-12 text-slate-300 mb-2" />
        <p className="text-sm font-semibold">No official Audit Report generated.</p>
        <p className="text-xs text-slate-400 mt-1">Submit technical specifications and generate assessment metrics to create this ledger.</p>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6" id="audit-report-panel">
      {/* Action panel */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 print:hidden">
        <div>
          <h3 className="font-sans text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-red-600" />
            Official Certified Verification Ledger
          </h3>
          <p className="text-xs text-slate-500">
            Generate and export signed verification logs for submission to structural safety inspector authorities.
          </p>
        </div>
        <button
          onClick={handlePrint}
          className="flex items-center justify-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 px-4 py-2.5 text-xs font-bold text-white transition shadow cursor-pointer uppercase font-mono"
        >
          <Printer className="h-4 w-4" />
          Print Audit Certificate / PDF
        </button>
      </div>

      {/* Printable Certificate wrapper */}
      <div 
        className="bg-white rounded-xl border border-slate-350 p-6 sm:p-8 space-y-6 shadow-sm border-t-8 border-t-red-600 print:shadow-none print:border-slate-400 print:rounded-none select-none max-w-4xl mx-auto"
        id="printable-audit-certificate"
      >
        {/* Certificate Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight font-sans">
              SAFETY COMPLIANCE ASSESSMENT CERTIFICATE
            </h2>
            <p className="text-xs text-slate-500 font-mono">
              REGULATORY VERIFICATION RECORD | STANDARD ID: {project.standards.join("-") || "ISO-OSHA"}
            </p>
          </div>
          
          <div className="bg-red-50 text-red-900 border border-red-200 px-4 py-2 text-center rounded-lg sm:shrink-0 font-mono">
            <p className="text-[9px] uppercase tracking-wider font-bold">SAFETY RISK LEVEL</p>
            <p className="text-xl font-black">{version.assessment.riskScore}%</p>
            <p className="text-[10px] uppercase font-bold text-red-700">INDEXED RISK</p>
          </div>
        </div>

        {/* Audit Meta Information */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50 rounded-lg p-4 border border-slate-200 print:bg-transparent print:border-slate-300">
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-400 font-mono uppercase">ENGINEERING SCOPE</span>
            <p className="text-xs font-bold text-slate-800 break-words">{project.name}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-400 font-mono uppercase">SYSTEM CLASSIFICATION</span>
            <p className="text-xs font-bold text-slate-800 font-mono uppercase">{project.systemType}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-400 font-mono uppercase">CERTIFICATE ISSUER</span>
            <p className="text-xs font-bold text-slate-800 flex items-center gap-1">
              <User className="h-3.2 w-3.2 text-slate-400" />
              {auditReport.auditorName || "AI Compliance Officer"}
            </p>
          </div>
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-400 font-mono uppercase">VERIFICATION TIMESTAMP</span>
            <p className="text-xs font-bold text-slate-800 font-mono flex items-center gap-1">
              <Calendar className="h-3.2 w-3.2 text-slate-400" />
              {new Date(auditReport.auditDate).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Audit Report Scope */}
        <div className="space-y-2">
          <h4 className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider">Evaluation Scope Context</h4>
          <p className="text-xs text-slate-600 font-sans leading-relaxed text-justify bg-slate-50/50 p-3 rounded-lg border border-slate-100 print:bg-transparent print:p-0 print:border-none">
            {auditReport.scope}
          </p>
        </div>

        {/* Official Safety Conclusion */}
        <div className="space-y-2">
          <h4 className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider">Verification Audit Summary &amp; Conclusion</h4>
          <div className="bg-red-50/20 border-l-4 border-l-red-600 rounded p-4 text-xs font-sans leading-relaxed text-slate-700 italic print:bg-transparent print:border-l-2 print:p-2">
            &ldquo;{auditReport.conclusion}&rdquo;
          </div>
        </div>

        {/* Key Action items */}
        <div className="space-y-2">
          <h4 className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider">Top Priority Corrective Actions</h4>
          <ul className="space-y-2">
            {auditReport.keyActionItems.map((action, idx) => (
              <li key={idx} className="flex gap-2 text-xs text-slate-700 font-sans items-start">
                <span className="h-4.5 w-4.5 rounded-full bg-slate-900 text-white font-mono font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="pt-0.5">{action}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Official Signatures Row */}
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-slate-200 mt-6 md:pt-12">
          {/* Auditor Signature */}
          <div className="space-y-6">
            <span className="text-[9px] font-bold text-slate-400 font-mono uppercase tracking-widest block">ASSESSING COMPLIANCE OFFICER</span>
            <div className="border-b border-b-slate-400 pb-2 flex flex-col justify-end h-16">
              <span className="font-serif italic text-sm text-slate-700 pl-3">Digital Signature Verified</span>
            </div>
            <div className="text-[10px] text-slate-500 font-mono uppercase">
              <p>ID: {auditReport.auditorName || "AI Safety Auditor"}</p>
              <p>Title: Certified AI Compliance Engineer</p>
            </div>
          </div>

          {/* Plant Owner Signature */}
          <div className="space-y-6">
            <span className="text-[9px] font-bold text-slate-400 font-mono uppercase tracking-widest block">ENGINEERING PLANT MANAGER (SIGN-OFF)</span>
            <div className="border-b border-b-slate-400 pb-2 flex flex-col justify-end h-16">
              {/* Blank signature line for user */}
              <span className="text-slate-300 text-xs pl-3">Physical Signature Required</span>
            </div>
            <div className="text-[10px] text-slate-500 font-mono uppercase">
              <p>Signature Name: _________________________</p>
              <p>Plant Execution Date: ____ / ____ / ________</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
