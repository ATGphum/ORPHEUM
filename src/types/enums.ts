// ============================================
// ORPHEUM — Shared Enums & Literal Types
// ============================================

export type ArtworkType =
  | "wall"
  | "projection"
  | "sculpture"
  | "performance"
  | "sound"
  | "scent"
  | "archive"
  | "interactive";

export type ChapterTag =
  | "invitation"
  | "drift"
  | "escalation"
  | "fracture"
  | "release";

export type EmotionalTone =
  | "contemplative"
  | "energetic"
  | "unsettling"
  | "serene"
  | "joyful"
  | "melancholic"
  | "chaotic"
  | "intimate"
  | "monumental"
  | "dreamlike"
  | "provocative"
  | "meditative";

export type ThemeTag =
  | "nature"
  | "technology"
  | "memory"
  | "identity"
  | "decay"
  | "transformation"
  | "ritual"
  | "silence"
  | "violence"
  | "tenderness"
  | "archive"
  | "body"
  | "light"
  | "sound"
  | "scent"
  | "time"
  | "space"
  | "material";

export type AccessibilityAsset =
  | "captions"
  | "transcript"
  | "audioDescription"
  | "tactileModel"
  | "lowStimVersion";

export type EventType =
  | "performance"
  | "talk"
  | "activation"
  | "lighting"
  | "sound"
  | "ceremony"
  | "tour";

export type StaffRole =
  | "technician"
  | "curator"
  | "security"
  | "frontOfHouse"
  | "rigger"
  | "conservator"
  | "audioEngineer"
  | "lightingEngineer"
  | "stageManager"
  | "accessibility"
  | "medic";

export type StaffSkill =
  | "rigging"
  | "electrical"
  | "audioSetup"
  | "lightingSetup"
  | "projectorCalibration"
  | "conservation"
  | "crowdManagement"
  | "firstAid"
  | "signLanguage"
  | "heavyLifting"
  | "painting";

export type TaskCategory =
  | "install"
  | "deinstall"
  | "calibration"
  | "conservation"
  | "safety"
  | "accessibility"
  | "cleaning"
  | "rigging"
  | "electrical"
  | "signage"
  | "general";

export type TaskStatus =
  | "pending"
  | "inProgress"
  | "completed"
  | "blocked"
  | "overdue";

export type BudgetCategory =
  | "installation"
  | "staffing"
  | "equipment"
  | "insurance"
  | "transport"
  | "catering"
  | "accessibility"
  | "marketing"
  | "contingency"
  | "venue"
  | "conservation";

export type Criticality = "low" | "medium" | "high" | "critical";

export type Severity = "low" | "medium" | "high" | "critical";

export type IncidentType =
  | "queueSpill"
  | "powerOverload"
  | "performerDelay"
  | "humiditySpike"
  | "projectorFailure"
  | "accessibilityComplaint"
  | "scentTrigger"
  | "lostChild"
  | "vipBottleneck"
  | "brokenSeating"
  | "artistApprovalRevoked"
  | "soundBleed"
  | "liftOutage";

export type ArtworkStatus =
  | "unassigned"
  | "assigned"
  | "installing"
  | "installed"
  | "active"
  | "deinstalling"
  | "stored";

export type RoomCondition =
  | "ready"
  | "setupInProgress"
  | "maintenance"
  | "occupied"
  | "closed";

export type Role =
  | "creativeDirector"
  | "headCurator"
  | "operationsProducer"
  | "accessibilityLead"
  | "executiveDirector";

export type ViewMode = "curate" | "operate" | "simulate";

export type SimulationMode = "planning" | "preview" | "live";

export type SimulationSpeed = "paused" | "1x" | "4x" | "jump";

export type ScoreCategoryId =
  | "artisticCoherence"
  | "narrativeFlow"
  | "visitorSatisfaction"
  | "accessibilityQuality"
  | "operationalReadiness"
  | "budgetHealth"
  | "safetyCompliance"
  | "conservationIntegrity"
  | "openingNightPrestige";

export type LinkedEntityType =
  | "pavilion"
  | "room"
  | "artwork"
  | "artist"
  | "event"
  | "staff"
  | "task";

export const ROLE_CONFIG: Record<
  Role,
  {
    label: string;
    defaultRoute: string;
    pinnedScores: ScoreCategoryId[];
  }
> = {
  creativeDirector: {
    label: "Creative Director",
    defaultRoute: "/narrative",
    pinnedScores: ["artisticCoherence", "narrativeFlow"],
  },
  headCurator: {
    label: "Head Curator",
    defaultRoute: "/collection",
    pinnedScores: ["artisticCoherence", "conservationIntegrity"],
  },
  operationsProducer: {
    label: "Operations Producer",
    defaultRoute: "/operations",
    pinnedScores: ["operationalReadiness", "safetyCompliance"],
  },
  accessibilityLead: {
    label: "Accessibility Lead",
    defaultRoute: "/compliance",
    pinnedScores: ["accessibilityQuality", "visitorSatisfaction"],
  },
  executiveDirector: {
    label: "Executive Director",
    defaultRoute: "/atlas",
    pinnedScores: [
      "budgetHealth",
      "openingNightPrestige",
      "operationalReadiness",
    ],
  },
};

export const SCORE_CATEGORY_LABELS: Record<ScoreCategoryId, string> = {
  artisticCoherence: "Artistic Coherence",
  narrativeFlow: "Narrative Flow",
  visitorSatisfaction: "Visitor Satisfaction",
  accessibilityQuality: "Accessibility Quality",
  operationalReadiness: "Operational Readiness",
  budgetHealth: "Budget Health",
  safetyCompliance: "Safety & Compliance",
  conservationIntegrity: "Conservation Integrity",
  openingNightPrestige: "Opening Night Prestige",
};

export const CHAPTER_ORDER: ChapterTag[] = [
  "invitation",
  "drift",
  "escalation",
  "fracture",
  "release",
];

export const CHAPTER_LABELS: Record<ChapterTag, string> = {
  invitation: "Invitation",
  drift: "Drift",
  escalation: "Escalation",
  fracture: "Fracture",
  release: "Release",
};
