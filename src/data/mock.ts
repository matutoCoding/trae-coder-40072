import type {
  CoalBlendRecipe,
  CrushingFines,
  ChargingRecord,
  PushSchedule,
  OvenTemperature,
  CokingTimeControl,
  QuenchRecord,
  CokeGrading,
  RawGasExport,
  TarAmmoniaSeparation,
  AmmoniumSulfateRecovery,
  OvenCycle,
  Alert,
  DashboardStats,
} from '@/types';

export const mockDashboardStats: DashboardStats = {
  dailyCokeOutput: 3842,
  chargingRate: 96.8,
  avgCokingTime: 18.5,
  cokeQualityRate: 94.2,
};

export const mockAlerts: Alert[] = [
  { id: '1', level: 'critical', module: '炭化炼焦', message: '3号炭化室温度超限 (1320°C)', timestamp: '2026-06-18 08:32:00', acknowledged: false },
  { id: '2', level: 'warning', module: '炭化炼焦', message: '7号炭化室结焦超时 32分钟', timestamp: '2026-06-18 08:15:00', acknowledged: false },
  { id: '3', level: 'warning', module: '配煤备煤', message: '粉碎细度低于目标值 (78% < 80%)', timestamp: '2026-06-18 07:50:00', acknowledged: true },
  { id: '4', level: 'info', module: '煤气净化', message: '焦油氨水分离效率回升至 96.2%', timestamp: '2026-06-18 07:30:00', acknowledged: true },
  { id: '5', level: 'critical', module: '熄焦筛焦', message: '12号炉熄焦水量不足', timestamp: '2026-06-18 07:10:00', acknowledged: false },
  { id: '6', level: 'warning', module: '装煤推焦', message: '5号炉装煤量偏差超过5%', timestamp: '2026-06-18 06:45:00', acknowledged: true },
];

export const mockOvenCycles: OvenCycle[] = Array.from({ length: 24 }, (_, i) => {
  const stages = [
    { name: '装煤', start: '06:00', end: '06:30', duration: 30 },
    { name: '结焦', start: '06:30', end: '01:00', duration: 1090 },
    { name: '推焦', start: '01:00', end: '01:20', duration: 20 },
    { name: '检修', start: '01:20', end: '06:00', duration: 280 },
  ];
  const stageNames = ['装煤', '结焦', '推焦', '检修'];
  const currentStage = stageNames[Math.floor(Math.random() * 4)];
  const progress = Math.floor(Math.random() * 100);
  return {
    ovenNumber: i + 1,
    cycleId: `CYC-2026-${String(i + 1).padStart(3, '0')}`,
    stages,
    currentStage,
    progress,
  };
});

export const mockCoalBlendRecipes: CoalBlendRecipe[] = [
  {
    id: '1',
    name: '标准焦煤配方-A',
    coalTypes: [
      { name: '焦煤', ratio: 35 },
      { name: '肥煤', ratio: 25 },
      { name: '1/3焦煤', ratio: 20 },
      { name: '瘦煤', ratio: 12 },
      { name: '气煤', ratio: 8 },
    ],
    volatility: 26.8,
    ash: 10.2,
    sulfur: 0.65,
    createdAt: '2026-05-15',
    status: 'active',
  },
  {
    id: '2',
    name: '高强焦配方-B',
    coalTypes: [
      { name: '焦煤', ratio: 45 },
      { name: '肥煤', ratio: 20 },
      { name: '1/3焦煤', ratio: 18 },
      { name: '瘦煤', ratio: 10 },
      { name: '气煤', ratio: 7 },
    ],
    volatility: 24.5,
    ash: 9.8,
    sulfur: 0.58,
    createdAt: '2026-05-20',
    status: 'active',
  },
  {
    id: '3',
    name: '低成本配方-C',
    coalTypes: [
      { name: '焦煤', ratio: 25 },
      { name: '肥煤', ratio: 22 },
      { name: '1/3焦煤', ratio: 25 },
      { name: '瘦煤', ratio: 15 },
      { name: '气煤', ratio: 13 },
    ],
    volatility: 28.3,
    ash: 11.0,
    sulfur: 0.72,
    createdAt: '2026-06-01',
    status: 'draft',
  },
  {
    id: '4',
    name: '低硫配方-D',
    coalTypes: [
      { name: '焦煤', ratio: 40 },
      { name: '肥煤', ratio: 28 },
      { name: '1/3焦煤', ratio: 15 },
      { name: '瘦煤', ratio: 10 },
      { name: '气煤', ratio: 7 },
    ],
    volatility: 25.1,
    ash: 9.5,
    sulfur: 0.45,
    createdAt: '2026-04-10',
    status: 'archived',
  },
];

export const mockCrushingFines: CrushingFines[] = Array.from({ length: 24 }, (_, i) => {
  const fineness = 75 + Math.random() * 10;
  const target = 80;
  return {
    id: String(i + 1),
    timestamp: `2026-06-18 ${String(Math.floor(i)).padStart(2, '0')}:00`,
    fineness: Number(fineness.toFixed(1)),
    targetFineness: target,
    qualified: fineness >= target,
  };
});

export const mockChargingRecords: ChargingRecord[] = Array.from({ length: 20 }, (_, i) => {
  const planWeight = 28 + Math.random() * 4;
  const deviation = (Math.random() - 0.4) * 3;
  const actualWeight = planWeight + deviation;
  return {
    id: String(i + 1),
    ovenNumber: (i % 24) + 1,
    planWeight: Number(planWeight.toFixed(1)),
    actualWeight: Number(actualWeight.toFixed(1)),
    operator: ['张伟', '李明', '王刚', '赵强', '刘洋'][i % 5],
    timestamp: `2026-06-18 ${String(6 + Math.floor(i / 2)).padStart(2, '0')}:${String((i * 15) % 60).padStart(2, '0')}`,
  };
});

export const mockPushSchedules: PushSchedule[] = Array.from({ length: 16 }, (_, i) => {
  const statuses: PushSchedule['status'][] = ['planned', 'in-progress', 'completed', 'delayed'];
  const status = statuses[i % 4];
  return {
    id: String(i + 1),
    ovenNumber: i + 1,
    plannedTime: `2026-06-18 ${String(8 + Math.floor(i / 2)).padStart(2, '0')}:${String((i * 20) % 60).padStart(2, '0')}`,
    actualTime: status === 'completed' || status === 'delayed'
      ? `2026-06-18 ${String(8 + Math.floor(i / 2)).padStart(2, '0')}:${String(((i * 20) + 5 + (status === 'delayed' ? 30 : 0)) % 60).padStart(2, '0')}`
      : undefined,
    status,
  };
});

export const mockOvenTemperatures: OvenTemperature[] = Array.from({ length: 24 }, (_, i) => {
  const target = 1280;
  const temp = target + (Math.random() - 0.5) * 80;
  const status: OvenTemperature['status'] = temp > target + 30 ? 'high' : temp < target - 30 ? 'low' : 'normal';
  return {
    ovenNumber: i + 1,
    temperature: Number(temp.toFixed(0)),
    targetTemp: target,
    timestamp: '2026-06-18 08:30:00',
    status,
  };
});

export const mockTemperatureHistory = Array.from({ length: 48 }, (_, i) => ({
  time: `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 === 0 ? '00' : '30'}`,
  '1号炉': 1280 + Math.sin(i / 6) * 15 + (Math.random() - 0.5) * 10,
  '5号炉': 1285 + Math.sin(i / 5) * 18 + (Math.random() - 0.5) * 12,
  '10号炉': 1275 + Math.sin(i / 7) * 12 + (Math.random() - 0.5) * 8,
}));

export const mockCokingTimeControls: CokingTimeControl[] = Array.from({ length: 24 }, (_, i) => {
  const targetDuration = 18 * 60;
  const elapsed = Math.random() * targetDuration * 1.1;
  const remaining = Math.max(0, targetDuration - elapsed);
  const status: CokingTimeControl['status'] = elapsed > targetDuration ? 'overtime' : remaining < 60 ? 'completed' : 'coking';
  return {
    ovenNumber: i + 1,
    startTime: `2026-06-18 ${String(Math.floor(i * 0.75)).padStart(2, '0')}:${String((i * 15) % 60).padStart(2, '0')}`,
    targetDuration: Number(targetDuration.toFixed(0)),
    elapsed: Number(elapsed.toFixed(0)),
    remaining: Number(remaining.toFixed(0)),
    status,
  };
});

export const mockQuenchRecords: QuenchRecord[] = Array.from({ length: 15 }, (_, i) => ({
  id: String(i + 1),
  ovenNumber: (i % 12) + 1,
  quenchType: 'wet' as const,
  waterConsumption: Number((8 + Math.random() * 6).toFixed(1)),
  quenchDuration: Number((90 + Math.random() * 60).toFixed(0)),
  operator: ['张伟', '李明', '王刚', '赵强', '刘洋'][i % 5],
  timestamp: `2026-06-18 ${String(7 + Math.floor(i / 2)).padStart(2, '0')}:${String((i * 20) % 60).padStart(2, '0')}`,
}));

export const mockCokeGradings: CokeGrading[] = Array.from({ length: 10 }, (_, i) => {
  const total = 150 + Math.random() * 50;
  const m40 = total * (0.45 + Math.random() * 0.1);
  const m25 = total * (0.2 + Math.random() * 0.05);
  const m10 = total * (0.08 + Math.random() * 0.04);
  const m05 = total * (0.03 + Math.random() * 0.02);
  const powder = total - m40 - m25 - m10 - m05;
  return {
    id: String(i + 1),
    timestamp: `2026-06-18 ${String(8 + i).padStart(2, '0')}:00`,
    grades: [
      { name: '>40mm', weight: Number(m40.toFixed(1)), percentage: Number((m40 / total * 100).toFixed(1)) },
      { name: '25-40mm', weight: Number(m25.toFixed(1)), percentage: Number((m25 / total * 100).toFixed(1)) },
      { name: '10-25mm', weight: Number(m10.toFixed(1)), percentage: Number((m10 / total * 100).toFixed(1)) },
      { name: '5-10mm', weight: Number(m05.toFixed(1)), percentage: Number((m05 / total * 100).toFixed(1)) },
      { name: '<5mm', weight: Number(Math.max(0, powder).toFixed(1)), percentage: Number((Math.max(0, powder) / total * 100).toFixed(1)) },
    ],
    totalWeight: Number(total.toFixed(1)),
  };
});

export const mockRawGasExports: RawGasExport[] = Array.from({ length: 24 }, (_, i) => ({
  id: String(i + 1),
  timestamp: `2026-06-18 ${String(i).padStart(2, '0')}:00`,
  flowRate: Number((32000 + Math.random() * 5000).toFixed(0)),
  temperature: Number((78 + Math.random() * 12).toFixed(1)),
  pressure: Number((8.5 + Math.random() * 2.5).toFixed(2)),
}));

export const mockTarAmmoniaSeparations: TarAmmoniaSeparation[] = Array.from({ length: 24 }, (_, i) => ({
  id: String(i + 1),
  timestamp: `2026-06-18 ${String(i).padStart(2, '0')}:00`,
  tarOutput: Number((12 + Math.random() * 5).toFixed(1)),
  ammoniaWaterOutput: Number((8 + Math.random() * 4).toFixed(1)),
  separationEfficiency: Number((93 + Math.random() * 5).toFixed(1)),
}));

export const mockAmmoniumSulfateRecoveries: AmmoniumSulfateRecovery[] = Array.from({ length: 30 }, (_, i) => ({
  id: String(i + 1),
  timestamp: `2026-06-${String(Math.floor(i / 12) + 1).padStart(2, '0')} ${String(i % 12).padStart(2, '0')}:00`,
  production: Number((2.5 + Math.random() * 1.5).toFixed(2)),
  purity: Number((98 + Math.random() * 1.5).toFixed(2)),
  recoveryRate: Number((92 + Math.random() * 5).toFixed(1)),
}));

export const mockWaterConsumptionData = Array.from({ length: 12 }, (_, i) => ({
  time: `${String(6 + i * 2).padStart(2, '0')}:00`,
  water: Number((8 + Math.random() * 5).toFixed(1)),
}));

export const mockCokeGradingDistribution = [
  { name: '>40mm', value: 47.2, color: '#f97316' },
  { name: '25-40mm', value: 22.8, color: '#fb923c' },
  { name: '10-25mm', value: 15.3, color: '#fdba74' },
  { name: '5-10mm', value: 8.5, color: '#fed7aa' },
  { name: '<5mm', value: 6.2, color: '#ffedd5' },
];
