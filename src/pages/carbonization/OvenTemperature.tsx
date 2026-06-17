import { useMemo, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { AlertTriangle, Thermometer, TimerReset } from 'lucide-react';
import { mockOvenTemperatures } from '@/data/mock';
import type { OvenTemperature } from '@/types';

type Range = '6h' | '12h' | '24h';

const RANGE_DEF: Record<Range, { label: string; count: number; stepHours: number }> = {
  '6h': { label: '最近6小时', count: 12, stepHours: 0.5 },
  '12h': { label: '最近12小时', count: 24, stepHours: 0.5 },
  '24h': { label: '最近24小时', count: 48, stepHours: 0.5 },
};

const tempColor = (status: OvenTemperature['status']) => {
  switch (status) {
    case 'low':
      return 'bg-blue-600/60 border-blue-500/50';
    case 'high':
      return 'bg-orange-600/60 border-orange-500/50';
    default:
      return 'bg-emerald-600/40 border-emerald-500/30';
  }
};

const tempBadge = (status: OvenTemperature['status']) => {
  switch (status) {
    case 'low':
      return 'badge-danger';
    case 'high':
      return 'badge-warning';
    default:
      return 'badge-success';
  }
};

const tempLabel: Record<OvenTemperature['status'], string> = {
  low: '偏低',
  high: '偏高',
  normal: '正常',
};

const OVEN_LINE_COLORS = [
  '#f97316',
  '#3b82f6',
  '#10b981',
  '#a855f7',
  '#ef4444',
  '#eab308',
  '#ec4899',
  '#14b8a6',
  '#f59e0b',
  '#6366f1',
  '#22c55e',
  '#f43f5e',
  '#06b6d4',
  '#8b5cf6',
  '#84cc16',
  '#fb7185',
  '#0ea5e9',
  '#16a34a',
  '#e11d48',
  '#d946ef',
  '#3b82f6',
  '#f59e0b',
  '#a3e635',
  '#06b6d4',
];

const OVEN_SEED = Array.from({ length: 24 }, (_, i) => {
  const r = Math.sin(i * 12.9898 + 37.7) * 43758.5453;
  return r - Math.floor(r);
});

function buildOvenSeries(ovenNumber: number, baseTemp: number, range: Range) {
  const { count, stepHours } = RANGE_DEF[range];
  const phase = OVEN_SEED[ovenNumber - 1] * Math.PI * 2 + ovenNumber * 0.7;
  const amplitude = 12 + OVEN_SEED[(ovenNumber + 3) % 24] * 10;
  const series = new Array(count);
  for (let i = 0; i < count; i++) {
    const wave = Math.sin(i * (stepHours / 3) + phase) * amplitude;
    const noise = (OVEN_SEED[(ovenNumber * 7 + i) % 24] - 0.5) * 12;
    series[i] = Number((baseTemp + wave + noise).toFixed(1));
  }
  return series;
}

function buildTimeLabels(range: Range) {
  const { count, stepHours } = RANGE_DEF[range];
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const labels: string[] = new Array(count);
  for (let i = 0; i < count; i++) {
    const offsetMin = (count - 1 - i) * stepHours * 60;
    const t = new Date(now.getTime() - offsetMin * 60 * 1000);
    const minutePart = stepHours < 1 ? (t.getMinutes() < 30 ? '00' : '30') : '00';
    labels[i] = `${pad(t.getHours())}:${minutePart}`;
  }
  return labels;
}

export default function OvenTemperaturePage() {
  const [selected, setSelected] = useState<number[]>([]);
  const [range, setRange] = useState<Range>('12h');

  const toggleOven = (num: number) => {
    setSelected((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const alerts = mockOvenTemperatures.filter((o) => o.status !== 'normal');

  const { timeLabels, ovenSeriesMap } = useMemo(() => {
    const labels = buildTimeLabels(range);
    const map: Record<string, number[]> = {};
    mockOvenTemperatures.forEach((oven) => {
      map[`${oven.ovenNumber}`] = buildOvenSeries(
        oven.ovenNumber,
        oven.temperature,
        range
      );
    });
    return { timeLabels: labels, ovenSeriesMap: map };
    // range 变了才重算，已选炉号变化不触发重建
  }, [range]);

  const chartData = useMemo(() => {
    const { count } = RANGE_DEF[range];
    return Array.from({ length: count }, (_, i) => {
      const row: Record<string, string | number> = { time: timeLabels[i] };
      selected.forEach((num) => {
        const key = `${num}号炉`;
        const series = ovenSeriesMap[`${num}`];
        row[key] = series ? series[i] : 0;
      });
      return row;
    });
  }, [selected, range, timeLabels, ovenSeriesMap]);

  return (
    <div>
      <div className="page-header flex items-center justify-between">
        <div>
          <h1 className="page-title">炭化室温度</h1>
          <p className="page-desc">
            已选 {selected.length} 个炭化室 · 点击下方炉号加入或移出对比
          </p>
        </div>
        <div className="flex items-center gap-1.5 p-1 rounded-lg bg-steel-800/80 border border-steel-700/60">
          {(Object.keys(RANGE_DEF) as Range[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
                range === r
                  ? 'bg-flame-600 text-white shadow-md shadow-flame-500/15'
                  : 'text-steel-400 hover:text-steel-200'
              }`}
            >
              {r === range && <TimerReset size={12} />}
              {RANGE_DEF[r].label}
            </button>
          ))}
        </div>
      </div>

      {alerts.length > 0 && (
        <div className="card mb-5 border-red-500/30">
          <h3 className="section-title flex items-center gap-2 text-red-400">
            <AlertTriangle size={18} />
            温度异常报警
          </h3>
          <div className="flex flex-wrap gap-2">
            {alerts.map((a) => (
              <span key={a.ovenNumber} className={tempBadge(a.status)}>
                {a.ovenNumber}号炉 {a.temperature}°C {tempLabel[a.status]}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="card mb-5">
        <h3 className="section-title flex items-center gap-2">
          <Thermometer size={18} className="text-flame-400" />
          炭化室温度分布
        </h3>
        <div className="grid grid-cols-6 gap-2">
          {mockOvenTemperatures.map((oven) => {
            const isSelected = selected.includes(oven.ovenNumber);
            return (
              <button
                key={oven.ovenNumber}
                onClick={() => toggleOven(oven.ovenNumber)}
                className={`relative rounded-lg border p-3 text-center transition-all duration-200 ${tempColor(
                  oven.status
                )} ${
                  isSelected
                    ? 'ring-2 ring-flame-400 ring-offset-1 ring-offset-steel-950 scale-[1.02]'
                    : 'hover:scale-105'
                }`}
              >
                <div className="text-xs text-steel-300 mb-1">
                  {oven.ovenNumber}号炉
                </div>
                <div className="font-mono text-lg font-bold text-steel-50">
                  {oven.temperature}
                  <span className="text-xs text-steel-400">°C</span>
                </div>
                {isSelected && (
                  <div className="absolute top-1.5 left-1.5 w-3 h-3 rounded-full bg-flame-500 shadow-sm" />
                )}
                {oven.status !== 'normal' && !isSelected && (
                  <AlertTriangle
                    size={12}
                    className={`absolute top-1.5 right-1.5 ${
                      oven.status === 'high' ? 'text-orange-400' : 'text-blue-400'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-4 text-xs text-steel-400">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-blue-600/60 border border-blue-500/50" />
            偏低
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-600/40 border border-emerald-500/30" />
            正常
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-orange-600/60 border border-orange-500/50" />
            偏高
          </span>
        </div>
      </div>

      <div className="card">
        <h3 className="section-title flex items-center gap-2">
          温度趋势
          <span className="ml-1 text-xs font-normal text-steel-500">
            [{RANGE_DEF[range].label}]
          </span>
          {selected.length > 0 && (
            <span className="ml-2 text-xs text-steel-500 font-normal">
              · 对比 {selected.length} 个炭化室
            </span>
          )}
        </h3>
        <div className="h-72">
          {selected.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-steel-500">
              <Thermometer size={36} className="mb-2 opacity-40" />
              <p className="text-sm">请选择上方炭化室以查看温度趋势</p>
              <p className="text-xs mt-1 text-steel-600">
                支持同时选择多个炭化室进行对比 · 切换时间范围不影响已选炉号
              </p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#39404c" />
                <XAxis
                  dataKey="time"
                  tick={{ fill: '#77818f', fontSize: 11 }}
                  stroke="#424c5a"
                  interval="preserveStartEnd"
                />
                <YAxis
                  domain={['dataMin - 20', 'dataMax + 20']}
                  tick={{ fill: '#77818f', fontSize: 11 }}
                  stroke="#424c5a"
                  tickFormatter={(v: number) => `${v}°C`}
                />
                <Tooltip
                  contentStyle={{
                    background: '#2a303b',
                    border: '1px solid #424c5a',
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(value: number) => [`${value.toFixed(1)}°C`]}
                />
                <Legend />
                {selected.map((num) => (
                  <Line
                    key={`${num}-${range}`}
                    type="monotone"
                    dataKey={`${num}号炉`}
                    stroke={OVEN_LINE_COLORS[(num - 1) % OVEN_LINE_COLORS.length]}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
                    isAnimationActive={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
