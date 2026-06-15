/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { Project, ChecklistVersion, AIAssessment, HazardDetail, RiskMatrixItem, SafetyChecklistItem } from "./src/types";

dotenv.config();

const app = express();
const PORT = 3000;

// Maximum payload size for handling base64 diagrams
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ limit: "15mb", extended: true }));

// Local JSON Database setup
const DB_FILE = path.join(process.cwd(), "projects_db.json");

function readDatabase(): Project[] {
  try {
    if (!fs.existsSync(DB_FILE)) {
      const seedData: Project[] = [
        {
          id: "proj_seeded_1",
          name: "High-Speed Rotary Cutter Station",
          description: "Technical audit of a metal rolling induction cutting unit with continuous rotational momentum and belt couplings.",
          systemType: "Machinery",
          standards: ["ISO", "OSHA"],
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          updatedAt: new Date().toISOString(),
          versions: [
            {
              versionId: "ver_seeded_v1",
              versionNumber: 1,
              createdAt: new Date(Date.now() - 86400000).toISOString(),
              status: "Review",
              specificationsText: `# HIGH-SPEED ROTARY MACHINE ASSEMBLY SPECIFICATIONS
- **System Name**: Rotary Cutter & Kinetic Spindle Subdivision
- **Operation Level**: 3500 RPM kinetic continuous rotation spindle. Dual-belt pulley coupling.
- **Power Rating**: 440V AC 3-Phase, 15kW pneumatic induction motor.
- **Operator Proximity**: Physical clearance limit is 0.8 meters during runtime operations. Operator manually feeds raw sheet rolls.
- **Current Safeguards**: 
  - Standard hinged protective acrylic panel cover, currently non-interlocked.
  - Manual physical latch hook.
  - Single red snap-action Emergency Stop Button located on main auxiliary console.
- **Components Listing**:
  - Primary induction spindle.
  - Steel-reinforced roll feed guides.
  - Pulley drivetrain.
  - Main pneumatic lock clamp.
- **Suspected Risks**: Belts are exposed when acrylic panels are open. Coasting spin down time is 45 seconds after hitting stop with high torque momentum.`,
              assessment: {
                riskScore: 68,
                executiveSummary: "The Continuous Rotary Spindle Cutting station poses severe physical hazards. High rotational momentum creates a 45-second spindown latency, presenting risk of severe mechanical contact or kinetic pinch injuries after shutting off the motor power node. Furthermore, access panels are not electrically interlocked, violating basic guard gate expectations. Upgrading security controls with solenoid lockouts and kinetic counter-volt breaking reduces the overall risk profile immediately.",
                hazards: [
                  {
                    id: "HAZ-001",
                    title: "Extreme Inertia Spindown Exposure",
                    description: "Spindle continues to orbit with fatal rotational momentum up to 45 seconds after motor power disconnect.",
                    severity: "Critical",
                    likelihood: "Likely",
                    category: "Mechanical"
                  },
                  {
                    id: "HAZ-002",
                    title: "Non-Interlocked Protection Panels",
                    description: "Operator can lift hinged protective acrylic panels during active operation cycle without triggering auto-breakers.",
                    severity: "High",
                    likelihood: "Almost Certain",
                    category: "Machine Guarding"
                  },
                  {
                    id: "HAZ-003",
                    title: "Exposed High-Tension Pulley V-Belt",
                    description: "Dual pulley connection belts drive high RPM torque and lack fixed bolted protection enclosures.",
                    severity: "High",
                    likelihood: "Likely",
                    category: "Mechanical Transmission"
                  }
                ],
                complianceChecks: [
                  {
                    id: "COMP-001",
                    standard: "OSHA 1910.147",
                    clause: "Section (c)(1)",
                    title: "Energy Isolation Control (Lockout/Tagout)",
                    requirement: "Deploy procedures to prevent unexpected energization or release of stored kinetic kinetic energy during repair activities.",
                    status: "Not Compliant",
                    reason: "No mechanical lockouts are provided to stop residual spindle coasting momentum before operator entrance."
                  },
                  {
                    id: "COMP-002",
                    standard: "ISO 13849-1",
                    clause: "Section 5.2.1",
                    title: "Safety-Related parts of control systems",
                    requirement: "Interlock guard panels must be connected through monitored dual-channel safety relays to trigger emergency stops instantly.",
                    status: "Not Compliant",
                    reason: "Hinged acrylic shields lack micro-switch interlock connections, relying strictly on human manual compliance."
                  },
                  {
                    id: "COMP-003",
                    standard: "ISO 12100",
                    clause: "Section 6.2.2.2",
                    title: "Guard design with automatic locks",
                    requirement: "Moving parts must be completely guarded with stationary fixed panels or movable guards interlocked with guard locking.",
                    status: "Partial",
                    reason: "Manual latch lock is fitted, but allows arbitrary operator disengagement before the kinetic spindle has decelerated to zero."
                  }
                ],
                failureModes: [
                  {
                    id: "FMEA-001",
                    component: "Console Emergency Stop Button",
                    failureMode: "Contact Block Mechanical Separation",
                    effect: "Emergency stop signal fails to trigger, leading to unrestrained continuous motor operation during safety incidents.",
                    severity: "Critical",
                    detectionMethod: "Periodic proof testing of contact spring voltage and dual-channel safety feedback loops."
                  },
                  {
                    id: "FMEA-002",
                    component: "Pneumatic Clamping Actuator",
                    failureMode: "Pneumatic seal blow-out pressure drop",
                    effect: "Clamp releases roll sheet raw material mid-shear, resulting in structural fragment projectiles.",
                    severity: "High",
                    detectionMethod: "Operational inline analog check gauge pressure alarm trigger (< 4.2 bar threshold)."
                  }
                ],
                humanSafetyRisks: [
                  {
                    id: "RISK-001",
                    role: "Machine Operator",
                    exposureType: "Mechanical rotational abrasion & limb entrapment",
                    risk: "Operator manually reaching inside standard sheet feeds to untangle polymer rolls while the cutter coasts down.",
                    injuryPotential: "High-grade crushing, amputation of fingers, or compound fractures."
                  },
                  {
                    id: "RISK-002",
                    role: "Maintenance Engineer",
                    exposureType: "Sudden motor energization during lubrication tuning",
                    risk: "Engineers doing periodic drivetrain adjustments without a physical padlock block on power breakers.",
                    injuryPotential: "Crushing entrapment, blunt trauma contact, and death."
                  }
                ],
                criticalViolations: [
                  {
                    id: "VIOL-001",
                    title: "Failure to Guard Rotary Drive Pulley Belts",
                    standardOrReg: "OSHA 1910.219(d)(1)",
                    description: "Pulleys 7ft or less from working floors must be protected by fixed, robust metallic enclosure guards.",
                    consequence: "High likelihood of clothing or limb entrapment, leading to federal citations and immediate stoporders."
                  }
                ],
                recommendations: [
                  {
                    id: "REC-001",
                    title: "Deploy Guard Solenoid Safety Lockouts",
                    description: "Install electronic sliding-bolt guards on Hinged acrylic interfaces. Lock stays locked until spindle RPM reads absolute zero.",
                    costDifficulty: "Medium",
                    hazardAddressed: "HAZ-002 / Non-Interlocked Protection Panels",
                    implementationStep: "Install a Schmersal guard lock switch wired directly into the main safety controller block."
                  },
                  {
                    id: "REC-002",
                    title: "Integrate Dynamic Reverse-Frequency Braking Module",
                    description: "Install variable-frequency drive auxiliary reverse braking resistors to compress spindown coasting from 45 seconds to < 2 seconds.",
                    costDifficulty: "High",
                    hazardAddressed: "HAZ-001 / Spindle Inertia Coasting Spindown",
                    implementationStep: "Retrofit main 440V distribution control board with matched braking resistor pack and configure overvoltage braking profile in motor drive."
                  },
                  {
                    id: "REC-003",
                    title: "Install Fixed Metallic Belt Guard",
                    description: "Replace simple transparent shield cover surrounding belt drivetrain with a heavy-gauge bolted sheet steel enclosure.",
                    costDifficulty: "Low",
                    hazardAddressed: "HAZ-003 / Exposed Pulley V-Belts",
                    implementationStep: "Solder protective mesh cage onto mounting rails and secure through standard security screws."
                  }
                ],
                checklistItems: [
                  {
                    id: "CHK-001",
                    category: "Guard interlocks",
                    check: "Verify acrylic panel door solenoid remains securely locked when spindle drive is powered.",
                    guidanceText: "Actuate run cycle. Try opening access panel. Confirm door latch remains physically locked and refuses entry.",
                    referenceStandard: "ISO 14119 Level 3",
                    checked: true,
                    notes: "Checked during initial audit. Solenoid maintains complete mechanical clamp."
                  },
                  {
                    id: "CHK-002",
                    category: "Emergency stop loops",
                    check: "Verify emergency stop button isolates motor control contactors in under 150 milliseconds.",
                    guidanceText: "With machine idling, strike Emergency Stop. Monitor oscilloscope or timer relay block to verify electrical contact separation.",
                    referenceStandard: "OSHA 1910.303(h)",
                    checked: false,
                    notes: ""
                  },
                  {
                    id: "CHK-003",
                    category: "Coasting Brake tests",
                    check: "Verify spindle deceleration brake arrests rotation to absolute zero under 2 seconds.",
                    guidanceText: "Trigger manual stop. Use non-contact tachometer to measure time until complete standstill. Ensure stopwatch reads <= 2.0s.",
                    referenceStandard: "ISO 13849-1 Cat 4",
                    checked: false,
                    notes: ""
                  }
                ],
                auditReport: {
                  auditorName: "AI Safety Officer (SE-90)",
                  auditDate: new Date(Date.now() - 86400000).toISOString(),
                  scope: "Machinery, mechanical drivetrain transmission systems, and operator panel switches safety check on High-Speed Spindle Cutter Subdivision.",
                  conclusion: "System is qualified under high physical risk status. It exhibits a 68% Risk index because access doors are non-interlocked and high inertia spindle coasting occurs with long decay times. Implementation of Recommendations REC-001 and REC-002 is required for regulatory authorization before commercial pilot operations.",
                  keyActionItems: [
                    "Install micro-switch safety lockouts on hinged cutter shield.",
                    "Configure braking resistors to drop spool spindown to under 2 seconds.",
                    "Solder heavy metal mesh over rotary transmission carriage."
                  ]
                },
                riskMatrix: [] // computed dynamically during reading/processing
              }
            }
          ]
        }
      ];
      
      // Inject correct risk matrix coordinate values on write
      seedData[0].versions[0].assessment.riskMatrix = computeRiskMatrix(seedData[0].versions[0].assessment.hazards);
      
      fs.writeFileSync(DB_FILE, JSON.stringify(seedData, null, 2), "utf8");
      return seedData;
    }
    const data = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(data) as Project[];
  } catch (error) {
    console.error("Failed to read database, falling back to empty list:", error);
    return [];
  }
}

function writeDatabase(projects: Project[]) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(projects, null, 2), "utf8");
  } catch (error) {
    console.error("Failed to write to database:", error);
  }
}

// Initialize Gemini Client safely
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
  console.log("Gemini API Client initialized successfully.");
} else {
  console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. AI features will require custom key setup or fail.");
}

// Helper to compute a dynamic Risk Matrix based on Hazards
function computeRiskMatrix(hazards: HazardDetail[]): RiskMatrixItem[] {
  const coordinates: { [key: string]: string[] } = {};
  
  // Possible severities: Low, Medium, High, Critical
  // Possible likelihoods: Unlikely, Possible, Likely, Almost Certain
  const severities: ("Low" | "Medium" | "High" | "Critical")[] = ["Low", "Medium", "High", "Critical"];
  const likelihoods: ("Unlikely" | "Possible" | "Likely" | "Almost Certain")[] = ["Unlikely", "Possible", "Likely", "Almost Certain"];
  
  const matrix: RiskMatrixItem[] = [];
  
  for (const s of severities) {
    for (const l of likelihoods) {
      const matchIds = hazards
        .filter((h) => h.severity === s && h.likelihood === l)
        .map((h) => h.id);
      
      matrix.push({
        severity: s,
        likelihood: l,
        hazardIds: matchIds,
      });
    }
  }
  
  return matrix;
}

// -------------------------------------------------------------
// API ENDPOINTS
// -------------------------------------------------------------

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", apiInitialized: !!ai, timestamp: new Date().toISOString() });
});

// GET all projects
app.get("/api/projects", (req, res) => {
  const projects = readDatabase();
  // Return light projects (without actual diagram data if unnecessary, but full is fine for now)
  res.json(projects);
});

// GET a specific project by ID
app.get("/api/projects/:id", (req, res) => {
  const projects = readDatabase();
  const project = projects.find((p) => p.id === req.params.id);
  if (!project) {
    return res.status(404).json({ error: "Project not found" });
  }
  res.json(project);
});

// POST check if api key is configured
app.get("/api/config/check", (req, res) => {
  res.json({ hasKey: !!process.env.GEMINI_API_KEY });
});

// POST to create a project
app.post("/api/projects", (req, res) => {
  const { name, description, systemType, standards } = req.body;
  if (!name || !systemType) {
    return res.status(400).json({ error: "Name and System Type are required" });
  }

  const projects = readDatabase();
  const newProject: Project = {
    id: `proj_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name,
    description: description || "",
    systemType,
    standards: standards || ["ISO", "OSHA"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    versions: [],
  };

  projects.push(newProject);
  writeDatabase(projects);
  res.status(201).json(newProject);
});

// DELETE a project
app.delete("/api/projects/:id", (req, res) => {
  const projects = readDatabase();
  const index = projects.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Project not found" });
  }
  projects.splice(index, 1);
  writeDatabase(projects);
  res.json({ success: true, message: "Project deleted successfully" });
});

// POST update checklist checked state or add/update notes for a specific item
app.post("/api/projects/:projectId/versions/:versionId/checklist/toggle", (req, res) => {
  const { projectId, versionId } = req.params;
  const { itemId, checked, notes } = req.body;

  const projects = readDatabase();
  const projectIndex = projects.findIndex((p) => p.id === projectId);
  if (projectIndex === -1) {
    return res.status(404).json({ error: "Project not found" });
  }

  const project = projects[projectIndex];
  const versionIndex = project.versions.findIndex((v) => v.versionId === versionId);
  if (versionIndex === -1) {
    return res.status(404).json({ error: "Version not found" });
  }

  const version = project.versions[versionIndex];
  const items = version.assessment.checklistItems || [];
  const itemIndex = items.findIndex((i) => i.id === itemId);

  if (itemIndex !== -1) {
    if (typeof checked === "boolean") {
      items[itemIndex].checked = checked;
    }
    if (typeof notes === "string") {
      items[itemIndex].notes = notes;
    }

    // Dynamic compliance tracking update
    // Let's recalculate the compliance metrics or score if desirable
    const total = items.length;
    const completed = items.filter((i) => i.checked).length;
    // Just a placeholder calculation, but we can store feedback loops here
    
    project.updatedAt = new Date().toISOString();
    writeDatabase(projects);
    return res.json(project);
  }

  res.status(404).json({ error: "Checklist item not found" });
});

// POST promote version status (Draft, Review, Approved)
app.post("/api/projects/:projectId/versions/:versionId/status", (req, res) => {
  const { projectId, versionId } = req.params;
  const { status } = req.body;

  if (!["Draft", "Review", "Approved"].includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }

  const projects = readDatabase();
  const projectIdx = projects.findIndex((p) => p.id === projectId);
  if (projectIdx === -1) {
    return res.status(404).json({ error: "Project not found" });
  }

  const project = projects[projectIdx];
  const versionIdx = project.versions.findIndex((v) => v.versionId === versionId);
  if (versionIdx === -1) {
    return res.status(404).json({ error: "Version not found" });
  }

  project.versions[versionIdx].status = status as "Draft" | "Review" | "Approved";
  project.updatedAt = new Date().toISOString();
  
  writeDatabase(projects);
  res.json(project);
});

// POST trigger AI compliance generation and add/update project specifications as a new version
app.post("/api/projects/:id/versions", async (req, res) => {
  const { id } = req.params;
  const { specificationsText, diagramMimeType, diagramBase64 } = req.body;

  if (!specificationsText || specificationsText.trim() === "") {
    return res.status(400).json({ error: "Project specifications specificationsText is required for compliance checks." });
  }

  if (!ai) {
    return res.status(500).json({ error: "Internal Error: Gemini AI client is not configured on the server. Please define GEMINI_API_KEY." });
  }

  const projects = readDatabase();
  const projectIdx = projects.findIndex((p) => p.id === id);
  if (projectIdx === -1) {
    return res.status(404).json({ error: "Project not found" });
  }

  const project = projects[projectIdx];
  
  try {
    console.log(`Starting AI compliance assessment for project: "${project.name}" (System: ${project.systemType})`);
    
    // Construct rich context system instruction
    const standardStr = project.standards.join(", ");
    const systemPrompt = `You are an elite, certified Principal Safety Compliance Officer and expert Systems Engineer specializing in international safety frameworks.
Your task is to analyze the user's submitted engineering specifications (and optionally, diagram/architectural assets) to evaluate compliance with standards: ${standardStr}.
Develop a complete, fully detailed enterprise safety report in absolute JSON format.

Your analysis must completely inspect the system for:
1. Hazard identification: Pinpoint biological, chemical, software, physical, mechanial or electrical/electronic hazards.
2. Risk assessment: Calculate likelihood and severity objectively.
3. Compliance checks: Validate status against relevant clauses of standard regulations: ${standardStr}.
4. Failure modes: Extract component failure mode consequences using standard FMEA (Failure Mode and Effects Analysis) practices.
5. Human safety risks: Operator, maintenance engineer, or bystander safety risks & physical exposure.

Be rigorous and deep. Do not use generic answers or placeholders. Always refer to specific standard clauses where applicable (e.g., ISO 13849-1, ISO 12100, OSHA 1910.147, IEEE 12207, IEC 61508, ASME BPVC).
For status, choose exact complies status: "Compliant" (fully verified), "Not Compliant" (severe failure/risk detected), or "Partial" (missing mitigations/checks) or "N/A" (if not applicable).

Return the assessment in pristine, well-formed JSON matching the exact schema provided.`;

    // Incorporate multi-part contents if there's a diagram
    let contentsPayload: any;
    
    if (diagramBase64 && diagramMimeType) {
      console.log("Incorporating engineering architecture diagram image into Gemini prompt...");
      const cleanBase64 = diagramBase64.replace(/^data:image\/\w+;base64,/, "");
      contentsPayload = {
        parts: [
          {
            inlineData: {
              mimeType: diagramMimeType,
              data: cleanBase64,
            },
          },
          {
            text: `System Name: ${project.name}
System Type: ${project.systemType}
Standards to analyze against: ${standardStr}

Below are the detailed technical specifications and description of the system or process. Evaluate this alongside the attached diagram:

${specificationsText}`,
          },
        ],
      };
    } else {
      contentsPayload = `System Name: ${project.name}
System Type: ${project.systemType}
Standards to analyze against: ${standardStr}

Below are the detailed technical specifications and description of the system or process. Evaluate and generate the complete assessment:

${specificationsText}`;
    }

    // Call Gemini API utilizing responseMimeType and responseSchema for pristine safety analysis
    let response;
    const maxAttempts = 4;
    let delayMs = 1500;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: contentsPayload,
          config: {
            systemInstruction: systemPrompt,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                riskScore: { 
                  type: Type.INTEGER, 
                  description: "Overall system Risk Score indexed from 0 (completely hazard free) to 100 (extreme high hazard/fatal failure potential). Score logically based on the hazards and violation counts." 
                },
                executiveSummary: { 
                  type: Type.STRING, 
                  description: "High-level summary of the engineering system, general safety level, critical themes of concern, and highlights of standard alignment." 
                },
                hazards: {
                  type: Type.ARRAY,
                  description: "Identified system hazards with rigorous detail and real mitigation potential.",
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING, description: "e.g., HAZ-001, HAZ-002" },
                      title: { type: Type.STRING, description: "Specific name of hazard (e.g., High-Voltage Capacitor Discharge, Kinetic Pinch-point)" },
                      description: { type: Type.STRING, description: "Technical description of how, why, and where the hazard manifest itself." },
                      severity: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] },
                      likelihood: { type: Type.STRING, enum: ["Unlikely", "Possible", "Likely", "Almost Certain"] },
                      category: { type: Type.STRING, description: "Classification e.g., Chemical, Mechanical, Electrical, software, Human-machine" }
                    },
                    required: ["id", "title", "description", "severity", "likelihood", "category"]
                  }
                },
                complianceChecks: {
                  type: Type.ARRAY,
                  description: "Direct standard checks based on engineering standards",
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING, description: "e.g. COMP-001" },
                      standard: { type: Type.STRING, description: "Applicable standard name (e.g. OSHA 1910, ISO 13849)" },
                      clause: { type: Type.STRING, description: "Pertinent clause/section reference number (e.g. Section 1910.147(c)(1))" },
                      title: { type: Type.STRING, description: "regulatory requirement name" },
                      requirement: { type: Type.STRING, description: "Verbatim or structured command required by the regulation" },
                      status: { type: Type.STRING, enum: ["Compliant", "Not Compliant", "Partial", "N/A"] },
                      reason: { type: Type.STRING, description: "Technical justification of compliance index status for this system" }
                    },
                    required: ["id", "standard", "clause", "title", "requirement", "status", "reason"]
                  }
                },
                failureModes: {
                  type: Type.ARRAY,
                  description: "Failure Modes & Effects Analysis (FMEA) entries.",
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING, description: "e.g., FMEA-001" },
                      component: { type: Type.STRING, description: "Physical subsystem/part name (e.g., Pneumatic Pressure Sensor, Emergency Stop Relay)" },
                      failureMode: { type: Type.STRING, description: "Specific thermodynamic, electronic, mechanical or software state of failure" },
                      effect: { type: Type.STRING, description: "Systemic consequence downstream should this component fail" },
                      severity: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] },
                      detectionMethod: { type: Type.STRING, description: "How telemetry or operator protocol identifies this failure mode beforehand" }
                    },
                    required: ["id", "component", "failureMode", "effect", "severity", "detectionMethod"]
                  }
                },
                humanSafetyRisks: {
                  type: Type.ARRAY,
                  description: "Assess physical risks to human beings directly engaged with the machine/software.",
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING, description: "e.g. RISK-001" },
                      role: { type: Type.STRING, description: "Operator, Inspector, Maintainer, On-site Personnel" },
                      exposureType: { type: Type.STRING, description: "Exposure model (e.g. Ergonomic strain, arc flash, thermal surface contact, acoustic pressure)" },
                      risk: { type: Type.STRING, description: "Explanation of risk conditions" },
                      injuryPotential: { type: Type.STRING, description: "Description of injury / physiological outcomes" }
                    },
                    required: ["id", "role", "exposureType", "risk", "injuryPotential"]
                  }
                },
                criticalViolations: {
                  type: Type.ARRAY,
                  description: "Catastrophic violations that could lead to immediate closure, severe penalty, or fatal accidents.",
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING, description: "e.g. VIOL-001" },
                      title: { type: Type.STRING, description: "Violation outline" },
                      standardOrReg: { type: Type.STRING, description: "e.g., OSHA 1090.22" },
                      description: { type: Type.STRING, description: "Clear explanation of the violation defect" },
                      consequence: { type: Type.STRING, description: "Legal fines, work stoppages, physical damage liability" }
                    },
                    required: ["id", "title", "standardOrReg", "description", "consequence"]
                  }
                },
                recommendations: {
                  type: Type.ARRAY,
                  description: "Actionable mitgiative steps to minimize risk scores and guarantee standards compliance.",
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING, description: "e.g. REC-001" },
                      title: { type: Type.STRING, description: "Proposed safety mitigation measure" },
                      description: { type: Type.STRING, description: "Detail of how implementation remedies the identified hazard" },
                      costDifficulty: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                      hazardAddressed: { type: Type.STRING, description: "The specific hazard or critical violation code or title being solved" },
                      implementationStep: { type: Type.STRING, description: "Actionable procedural step for engineering teams" }
                    },
                    required: ["id", "title", "description", "costDifficulty", "hazardAddressed", "implementationStep"]
                  }
                },
                checklistItems: {
                  type: Type.ARRAY,
                  description: "Direct checklist of physical tests, audits, or structural guards that operators must check during on-site inspections.",
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING, description: "e.g. CHK-001" },
                      category: { type: Type.STRING, description: "Inspection segment (e.g. Electrical lockout, Pressure vessel, Guards, Software failsafes)" },
                      check: { type: Type.STRING, description: "Actionable check question or command (e.g. Confirm emergency interlock shuts down pneumatic pump < 1sec)" },
                      guidanceText: { type: Type.STRING, description: "Step-by-step physical walkthrough of how to evaluate/test this" },
                      referenceStandard: { type: Type.STRING, description: "Standards code, e.g. IEC 61508-3, ISO 14120" },
                      checked: { type: Type.BOOLEAN, description: "Always set to false initially" }
                    },
                    required: ["id", "category", "check", "guidanceText", "referenceStandard", "checked"]
                  }
                },
                auditReport: {
                  type: Type.OBJECT,
                  properties: {
                    auditorName: { type: Type.STRING, description: "Professional designation of AI Assessor" },
                    auditDate: { type: Type.STRING, description: "Standard ISO timestamp" },
                    scope: { type: Type.STRING, description: "The scope of engineering validation analyzed" },
                    conclusion: { type: Type.STRING, description: "Final official compliance conclusion signature summary" },
                    keyActionItems: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: "List of absolute essential top actions to take before deploying system"
                    }
                  },
                  required: ["auditorName", "auditDate", "scope", "conclusion", "keyActionItems"]
                }
              },
              required: [
                "riskScore",
                "executiveSummary",
                "hazards",
                "complianceChecks",
                "failureModes",
                "humanSafetyRisks",
                "criticalViolations",
                "recommendations",
                "checklistItems",
                "auditReport"
              ]
            }
          },
        });
        
        // If we reached here, the call succeeded.
        console.log(`Gemini API call succeeded on attempt ${attempt}.`);
        break;
      } catch (err: any) {
        console.error(`Gemini API attempt ${attempt} of ${maxAttempts} failed:`, err?.message || err);
        const errorStr = JSON.stringify(err);
        const isUnavailable = errorStr.includes("503") || errorStr.includes("UNAVAILABLE") || errorStr.includes("high demand") || errorStr.includes("spikes in demand");
        const isRateLimit = errorStr.includes("429") || errorStr.includes("RESOURCE_EXHAUSTED");
        
        if ((isUnavailable || isRateLimit) && attempt < maxAttempts) {
          const backoffDelay = delayMs * Math.pow(2, attempt - 1) + Math.random() * 500;
          console.warn(`Transient error or rate limiting identified. Re-trying in ${Math.round(backoffDelay)}ms...`);
          await new Promise((resolve) => setTimeout(resolve, backoffDelay));
        } else {
          // If we are out of attempts or the error is not transient, re-throw.
          throw err;
        }
      }
    }

    if (!response) {
      throw new Error("Could not get response from Gemini API after multiple attempts.");
    }

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty model response received from Gemini API.");
    }

    const aiResponseObj = JSON.parse(resultText) as AIAssessment;
    
    // Inject Computed dynamic Risk Matrix coordinates
    aiResponseObj.riskMatrix = computeRiskMatrix(aiResponseObj.hazards);

    // Create a new version
    const currentVersionNumber = project.versions.length > 0 
      ? Math.max(...project.versions.map((v) => v.versionNumber)) + 1
      : 1;

    const newVersion: ChecklistVersion = {
      versionId: `ver_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      versionNumber: currentVersionNumber,
      createdAt: new Date().toISOString(),
      specificationsText,
      diagramMimeType,
      diagramBase64,
      status: "Draft",
      assessment: aiResponseObj,
    };

    project.versions.unshift(newVersion); // Newest versions first
    project.updatedAt = new Date().toISOString();

    writeDatabase(projects);
    res.json(project);

  } catch (error: any) {
    console.error("Critical assessment generation failed:", error);
    res.status(500).json({
      error: "Failed to generate compliance checklist assessment due to processing errors.",
      details: error.message || error,
    });
  }
});

// -------------------------------------------------------------
// VITE OR STATIC SERVING MIDDLEWARE
// -------------------------------------------------------------
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    // We are in dev mode - Mount Vite development middleware
    console.log("Serving Vite React Application in Development with Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // We are in production mode - Serve static assets
    console.log("Serving pre-built static application assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Safety Checklist Generator Server active at http://localhost:${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Failed to bootstrap application server:", err);
});
