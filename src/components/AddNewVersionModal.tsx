/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { Upload, FileText, Sparkles, X, Code, Minimize2, AlertCircle } from "lucide-react";

interface AddNewVersionModalProps {
  onSuggestTemplate: () => string;
  onAnalyze: (specificationsText: string, diagramMimeType?: string, diagramBase64?: string) => Promise<void>;
  projectName: string;
  systemType: string;
}

export default function AddNewVersionModal({
  onSuggestTemplate,
  onAnalyze,
  projectName,
  systemType,
}: AddNewVersionModalProps) {
  const [specificationsText, setSpecificationsText] = useState("");
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [progressMsg, setProgressMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reassuring messages during compilation/generation
  const loadingSteps = [
    "Ingesting technical specifications...",
    "Scanning attached engineering diagrams & visual schematics...",
    "Analyzing system architecture with respect to core directives...",
    "Evaluating compliance against international safety standards...",
    "Executing Failure Mode and Effects Analysis (FMEA)...",
    "Identifying physical and human-machine hazard risks...",
    "Drafting audit checklist and calculating safety risk index...",
    "Assembling official compliance audit report...",
  ];

  const handleTemplateFill = () => {
    setSpecificationsText(onSuggestTemplate());
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Invalid file type. Please select an engineering diagram image (PNG, JPEG, WebP).");
      return;
    }
    setFileName(file.name);
    setMimeType(file.type);

    const reader = new FileReader();
    reader.onload = () => {
      setBase64Image(reader.result as string);
      setErrorMsg(null);
    };
    reader.onerror = () => {
      setErrorMsg("Failed to read the image file.");
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const removeImage = () => {
    setBase64Image(null);
    setMimeType(null);
    setFileName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const executeAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    let textToAnalyze = specificationsText.trim();
    if (!textToAnalyze) {
      textToAnalyze = onSuggestTemplate();
      setSpecificationsText(textToAnalyze);
    }

    setIsLoading(true);
    setErrorMsg(null);
    
    // Cycle through reassuring loading messages
    let step = 0;
    setProgressMsg(loadingSteps[0]);
    const interval = setInterval(() => {
      if (step < loadingSteps.length - 1) {
        step++;
        setProgressMsg(loadingSteps[step]);
      }
    }, 2800);

    try {
      await onAnalyze(textToAnalyze, mimeType || undefined, base64Image || undefined);
      setSpecificationsText("");
      removeImage();
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Compilation failed. Check your API configurations.");
    } finally {
      clearInterval(interval);
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-sm border border-slate-300 bg-white p-5 space-y-5 shadow-sm" id="assessment-creator">
      <div>
        <h2 className="text-sm font-extrabold text-slate-800 tracking-wider flex items-center gap-2 uppercase">
          <Sparkles className="h-4 w-4 text-blue-600" />
          Trigger Compliance Audit
        </h2>
        <p className="text-xs text-slate-500 font-sans mt-0.5">
          Analyze technical parameters, architectural specs, and layout schematics of{" "}
          <strong className="text-slate-800">{projectName}</strong> ({systemType}).
        </p>
      </div>

      {errorMsg && (
        <div className="rounded-sm bg-red-50 border border-red-200 p-3 text-red-900 text-xs flex items-start gap-2.5">
          <AlertCircle className="h-4.5 w-4.5 text-red-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="font-bold">Analysis Failed:</span> {errorMsg}
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex flex-col items-center justify-center p-8 space-y-4" id="ai-loading">
          <div className="relative flex h-14 w-14 items-center justify-center">
            <div className="absolute h-full w-full animate-spin rounded-full border-4 border-slate-100 border-t-blue-600" />
            <Sparkles className="h-6 w-6 text-blue-600 animate-pulse" />
          </div>
          <div className="text-center space-y-1 max-w-sm">
            <h4 className="font-sans text-xs font-bold text-slate-800 uppercase tracking-wide">Generating AI Safety Compliance Report</h4>
            <p className="font-mono text-[11px] text-slate-500 animate-pulse">{progressMsg}</p>
          </div>
        </div>
      ) : (
        <form onSubmit={executeAnalysis} className="space-y-4">
          {/* Specifications Textbox */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                Technical Specifications (Markdown / Text) *
              </label>
              <button
                type="button"
                onClick={handleTemplateFill}
                className="text-[10px] font-bold text-blue-605 uppercase tracking-wide hover:text-blue-700 flex items-center gap-1 cursor-pointer"
              >
                <Code className="h-3.5 w-3.5" />
                Fill Engineering Template
              </button>
            </div>
            <textarea
              rows={8}
              value={specificationsText}
              onChange={(e) => setSpecificationsText(e.target.value)}
              placeholder={`Provide a comprehensive specification of your system. Include:
1. Operational Parameters & Dynamics
2. System components & materials (valves, lasers, code controllers, breakers)
3. Safety controls & current safeguards (interlocks, alarms, guards, permissions)
4. Power levels (voltage, pneumatic pressure, temperatures)
5. Operating environment & operator proximity`}
              className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 font-mono"
            />
          </div>

          {/* Drag & Drop File Upload */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Engineering Architecture Drawing / Schematic Image (Optional)
            </label>
            
            {base64Image ? (
              <div className="relative rounded-sm border border-slate-300 bg-slate-50 p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-sm border border-slate-300 bg-white overflow-hidden flex items-center justify-center">
                    <img src={base64Image} alt="Diagram preview" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 line-clamp-1">{fileName}</p>
                    <p className="text-[10px] text-slate-400 font-mono uppercase">{mimeType}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={removeImage}
                  className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition"
                  title="Remove drawing"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`rounded-sm border-2 border-dashed p-6 text-center transition cursor-pointer ${
                  dragActive
                    ? "border-blue-600 bg-blue-50/50"
                    : "border-slate-300 bg-slate-50 hover:border-slate-450 hover:bg-slate-100/40"
                }`}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/png, image/jpeg, image/webp"
                  className="hidden"
                />
                <Upload className="mx-auto h-8 w-8 text-slate-400 mb-2" />
                <p className="text-xs font-bold text-slate-700">
                  Drag and drop your layout image, or <span className="text-blue-600 hover:underline">browse files</span>
                </p>
                <p className="text-[10px] text-slate-400 mt-1 font-sans">
                  Supports JPEG, PNG, WebP for system architecture &amp; wiring diagrams.
                </p>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 rounded-sm bg-slate-900 py-3 text-xs font-bold text-white shadow hover:bg-blue-600 transition disabled:bg-slate-200 disabled:text-slate-400 disabled:pointer-events-none uppercase tracking-widest"
          >
            <Sparkles className="h-4 w-4" />
            Analyze Safety &amp; Generate Audit Report
          </button>
        </form>
      )}
    </div>
  );
}
