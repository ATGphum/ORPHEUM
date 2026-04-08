// ============================================
// ORPHEUM — Entity Type Definitions
// ============================================

import type {
  ArtworkType,
  ArtworkStatus,
  ChapterTag,
  EmotionalTone,
  ThemeTag,
  AccessibilityAsset,
  EventType,
  StaffRole,
  StaffSkill,
  TaskCategory,
  TaskStatus,
  BudgetCategory,
  Criticality,
  Severity,
  IncidentType,
  LinkedEntityType,
  RoomCondition,
  ScoreCategoryId,
} from "./enums";

// --- Pavilion ---

export interface Pavilion {
  id: string;
  name: string;
  theme: string;
  visualMotif: string;
  openingHours: { open: string; close: string };
  connectedPavilionIds: string[];
}

// --- Room ---

export interface RangeConstraint {
  min: number;
  max: number;
}

export interface Dimensions {
  lengthM: number;
  widthM: number;
  areaM2: number;
}

export interface Room {
  id: string;
  pavilionId: string;
  name: string;
  dimensions: Dimensions;
  maxCapacity: number;
  idealCapacity: number;
  wallSpaceM2: number;
  floorLoadKgM2: number;
  ceilingHeightM: number;
  riggingPoints: number;
  availablePowerKw: number;
  ambientLightRange: RangeConstraint; // lux
  humidityRange: RangeConstraint; // % RH
  temperatureRange: RangeConstraint; // °C
  soundIsolation: number; // 1-10 scale
  scentContainment: number; // 1-10 scale
  seatingCapacity: number;
  accessibleEntry: boolean;
  elevatorAccess: boolean;
  routeConnections: string[]; // room IDs
  evacuationPriority: number; // 1 = highest
  currentCondition: RoomCondition;
  assignedWorkIds: string[];
  issueIds: string[];
}

// --- Artwork / Installation ---

export interface Artwork {
  id: string;
  title: string;
  artistId: string;
  type: ArtworkType;
  themeTags: ThemeTag[];
  emotionalToneTags: EmotionalTone[];
  energyLevel: number; // 1-5
  popularityForecast: number; // 1-10
  runtimeMinutes: number | null; // null for static works
  installHours: number;
  deinstallHours: number;
  crewRequired: number;
  floorAreaRequired: number; // m²
  wallSpaceRequired: number; // m²
  minCeilingHeight: number; // m
  riggingRequired: number; // points needed
  powerRequiredKw: number;
  preferredLightLevel: RangeConstraint; // lux
  maxNoiseTolerance: number; // 1-10
  emitsNoiseLevel: number; // 1-10
  emitsScentLevel: number; // 1-10
  humidityTolerance: RangeConstraint; // % RH
  temperatureTolerance: RangeConstraint; // °C
  securityLevelNeeded: number; // 1-5
  insuranceValue: number; // currency units
  accessibilityAssets: AccessibilityAsset[];
  prohibitedAdjacencies: string[]; // artwork IDs
  preferredAdjacencies: string[]; // artwork IDs
  chapterTag: ChapterTag;
  setupDependencies: string[]; // task IDs
  status: ArtworkStatus;
  assignedRoomId: string | null;
}

// --- Artist ---

export interface TimeWindow {
  start: string; // ISO datetime
  end: string;
}

export interface Artist {
  id: string;
  name: string;
  nationality: string;
  bio: string;
  contractNotes: string;
  blackoutPeriods: TimeWindow[];
  performanceRestMinutes: number;
  exclusivityClauses: string[];
  sensitivityFlags: string[];
  requiredApprovals: string[];
}

// --- Event / Activation ---

export interface EventActivation {
  id: string;
  title: string;
  type: EventType;
  roomId: string;
  linkedWorkIds: string[];
  start: string; // ISO datetime
  end: string;
  setupStart: string;
  teardownEnd: string;
  staffNeeded: { role: StaffRole; count: number }[];
  audienceExpected: number;
  priority: number; // 1-5, 1 = highest
  accessibilityNeeds: AccessibilityAsset[];
  noiseLevel: number; // 1-10
  specialEquipment: string[];
  riskLevel: number; // 1-5
}

// --- Staff ---

export interface Staff {
  id: string;
  name: string;
  role: StaffRole;
  skills: StaffSkill[];
  maxShiftHours: number;
  fatigueScore: number; // 0-100, 100 = exhausted
  certifications: string[];
  assignedTaskIds: string[];
  availabilityWindows: TimeWindow[];
}

// --- Task ---

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  assignedStaffIds: string[];
  linkedRoomId: string | null;
  linkedWorkId: string | null;
  dependencyTaskIds: string[];
  earliestStart: string; // ISO datetime
  latestFinish: string;
  estimatedHours: number;
  status: TaskStatus;
  blockers: string[];
}

// --- Budget Item ---

export interface BudgetItem {
  id: string;
  label: string;
  category: BudgetCategory;
  planned: number;
  actual: number;
  committed: number;
  variance: number; // computed: planned - actual
  linkedEntityType: LinkedEntityType | null;
  linkedEntityId: string | null;
  criticality: Criticality;
}

// --- Visitor Cohort ---

export interface SatisfactionWeights {
  queueLength: number;
  routeCompletion: number;
  comfort: number;
  highInterestWorksSeen: number;
  eventPunctuality: number;
}

export interface VisitorCohort {
  id: string;
  name: string;
  description: string;
  size: number;
  preferences: ThemeTag[];
  dwellTimeBias: number; // multiplier, 1.0 = average
  accessibilityNeeds: AccessibilityAsset[];
  routeBias: "shortest" | "comprehensive" | "curated" | "accessible";
  toleranceForQueues: number; // 1-10, 10 = very patient
  sensitivityToNoise: number; // 1-10, 10 = very sensitive
  spendWeight: number; // relative spending multiplier
  satisfactionWeights: SatisfactionWeights;
}

// --- Incident ---

export interface IncidentOption {
  id: string;
  label: string;
  description: string;
  effects: {
    budgetImpact: number; // positive = cost, negative = savings
    satisfactionImpact: number; // -100 to +100
    readinessImpact: number; // -100 to +100
    complianceImpact: number; // -100 to +100
    fatigueImpact: number; // added to affected staff
    narrativeImpact: number; // -100 to +100
  };
}

export interface IncidentTriggerCondition {
  type: string; // e.g., "roomOccupancyAbove", "powerUsageAbove"
  target: string; // entity ID or "any"
  threshold: number;
}

export interface Incident {
  id: string;
  title: string;
  description: string;
  type: IncidentType;
  severity: Severity;
  triggerConditions: IncidentTriggerCondition[];
  affectedRoomIds: string[];
  affectedWorkIds: string[];
  options: IncidentOption[];
  resolved: boolean;
  chosenOptionId: string | null;
  triggeredAt: string | null; // ISO datetime when triggered during simulation
}

// --- Score ---

export interface ScoreCategory {
  id: ScoreCategoryId;
  label: string;
  value: number; // 0-100
  delta: number; // change since last computation
  breakdown: ScoreBreakdownItem[];
}

export interface ScoreBreakdownItem {
  factor: string;
  impact: number; // positive or negative contribution
  description: string;
}

// --- Validation ---

export type ValidationSeverity = "valid" | "warning" | "blocked";

export interface ValidationResult {
  severity: ValidationSeverity;
  checks: ConstraintCheck[];
}

export interface ConstraintCheck {
  name: string;
  passed: boolean;
  severity: ValidationSeverity;
  message: string;
  details?: {
    required: number | string;
    available: number | string;
    utilization?: number; // percentage
  };
}

// --- Adjacency ---

export interface AdjacencyEdge {
  roomA: string;
  roomB: string;
  soundBleedFactor: number; // 0-1
  scentBleedFactor: number; // 0-1
  traversalTimeMinutes: number;
  isEvacuationRoute: boolean;
}
