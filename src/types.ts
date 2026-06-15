/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SeverityType = "Low" | "Medium" | "High" | "Critical";
export type LikelihoodType = "Unlikely" | "Possible" | "Likely" | "Almost Certain";
export type ComplianceStatusType = "Compliant" | "Not Compliant" | "Partial" | "N/A";
export type DifficultyType = "Low" | "Medium" | "High";

export interface HazardDetail {
  id: string;
  title: string;
  description: string;
  severity: SeverityType;
  likelihood: LikelihoodType;
  category: string;
}

export interface ComplianceItem {
  id: string;
  standard: string;
  clause: string;
  title: string;
  requirement: string;
  status: ComplianceStatusType;
  reason: string;
}

export interface FailureModeItem {
  id: string;
  component: string;
  failureMode: string;
  effect: string;
  severity: SeverityType;
  detectionMethod: string;
}

export interface HumanSafetyRiskItem {
  id: string;
  role: string;
  exposureType: string;
  risk: string;
  injuryPotential: string;
}

export interface CriticalViolationItem {
  id: string;
  title: string;
  standardOrReg: string;
  description: string;
  consequence: string;
}

export interface MitigationItem {
  id: string;
  title: string;
  description: string;
  costDifficulty: DifficultyType;
  hazardAddressed: string;
  implementationStep: string;
}

export interface RiskMatrixItem {
  severity: SeverityType;
  likelihood: LikelihoodType;
  hazardIds: string[];
}

export interface SafetyChecklistItem {
  id: string;
  category: string;
  check: string;
  guidanceText: string;
  referenceStandard: string;
  checked: boolean;
  notes?: string;
}

export interface AuditReportInfo {
  auditorName: string;
  auditDate: string;
  scope: string;
  conclusion: string;
  keyActionItems: string[];
}

export interface AIAssessment {
  riskScore: number; // 0 to 100 where higher is safer, or higher is riskier? Usually, let's say: 100 = full risk, 0 = no risk. Let's make a readable gauge (e.g., Risk Index 0-100: Safe <= 30, Moderate 31-70, High Risk > 70)
  executiveSummary: string;
  hazards: HazardDetail[];
  complianceChecks: ComplianceItem[];
  failureModes: FailureModeItem[];
  humanSafetyRisks: HumanSafetyRiskItem[];
  criticalViolations: CriticalViolationItem[];
  recommendations: MitigationItem[];
  riskMatrix: RiskMatrixItem[];
  checklistItems: SafetyChecklistItem[];
  auditReport: AuditReportInfo;
}

export interface ChecklistVersion {
  versionId: string;
  versionNumber: number;
  createdAt: string;
  specificationsText: string;
  diagramMimeType?: string;
  diagramBase64?: string;
  status: "Draft" | "Review" | "Approved";
  assessment: AIAssessment;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  systemType: "Machinery" | "Electrical" | "Software" | "Chemical" | "Civil" | "General";
  standards: Array<"ISO" | "OSHA" | "IEEE" | "IEC" | "ASME">;
  createdAt: string;
  updatedAt: string;
  versions: ChecklistVersion[];
}
