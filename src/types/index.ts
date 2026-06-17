export interface CoalBlendRecipe {
  id: string;
  name: string;
  coalTypes: { name: string; ratio: number }[];
  volatility: number;
  ash: number;
  sulfur: number;
  createdAt: string;
  status: 'active' | 'draft' | 'archived';
}

export interface CrushingFines {
  id: string;
  timestamp: string;
  fineness: number;
  targetFineness: number;
  qualified: boolean;
}

export interface ChargingRecord {
  id: string;
  ovenNumber: number;
  planWeight: number;
  actualWeight: number;
  operator: string;
  timestamp: string;
}

export interface PushSchedule {
  id: string;
  ovenNumber: number;
  plannedTime: string;
  actualTime?: string;
  status: 'planned' | 'in-progress' | 'completed' | 'delayed';
}

export interface OvenTemperature {
  ovenNumber: number;
  temperature: number;
  targetTemp: number;
  timestamp: string;
  status: 'normal' | 'high' | 'low';
}

export interface CokingTimeControl {
  ovenNumber: number;
  startTime: string;
  targetDuration: number;
  elapsed: number;
  remaining: number;
  status: 'coking' | 'completed' | 'overtime';
}

export interface QuenchRecord {
  id: string;
  ovenNumber: number;
  quenchType: 'wet';
  waterConsumption: number;
  quenchDuration: number;
  operator: string;
  timestamp: string;
}

export interface CokeGrading {
  id: string;
  timestamp: string;
  grades: { name: string; weight: number; percentage: number }[];
  totalWeight: number;
}

export interface RawGasExport {
  id: string;
  timestamp: string;
  flowRate: number;
  temperature: number;
  pressure: number;
}

export interface TarAmmoniaSeparation {
  id: string;
  timestamp: string;
  tarOutput: number;
  ammoniaWaterOutput: number;
  separationEfficiency: number;
}

export interface AmmoniumSulfateRecovery {
  id: string;
  timestamp: string;
  production: number;
  purity: number;
  recoveryRate: number;
}

export interface OvenCycle {
  ovenNumber: number;
  cycleId: string;
  stages: { name: string; start: string; end: string; duration: number }[];
  currentStage: string;
  progress: number;
}

export interface Alert {
  id: string;
  level: 'critical' | 'warning' | 'info';
  module: string;
  message: string;
  timestamp: string;
  acknowledged: boolean;
}

export interface DashboardStats {
  dailyCokeOutput: number;
  chargingRate: number;
  avgCokingTime: number;
  cokeQualityRate: number;
}
