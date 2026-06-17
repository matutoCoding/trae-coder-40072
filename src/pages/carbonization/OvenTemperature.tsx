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
import { AlertTriangle, Thermometer } from 'lucide-react';
import { mockOvenTemperatures } from '@/data/mock';
import type { OvenTemperature } from '@/types';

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
  '#f97316',
  '#0ea5e9',
  '#16a34a',
  '#e11d48',
  '#d946ef',
  '#0ea5e9',
  '#f59e0b',
  '#a3e635',
  '#fb7185',
];

function generateOvenHistory(ovenNumber: number, baseTemp: number, length = 48) {
  const phase = ovenNumber * 0.7;
  return Array.from({ length }, (_, i) => {
    const wave = Math.sin(i / 6 + phase) * 15;
    const noise = (Math.random() - 0.5) * 8;
    return Number((baseTemp + wave + noise).toFixed(1));
  });
}

export default function OvenTemperaturePage() {
  const [selected, setSelected] = useState<number[]>([]);

  const toggleOven = (num: number) => {
    setSelected((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const alerts = mockOvenTemperatures.filter((o) => o.status !== 'normal');

  const historyData = useMemo(() => {
    const ovenHistories: Record<string, number[]> = {};
    mockOvenTemperatures.forEach((oven) => {
      ovenHistories[`${oven.ovenNumber}号炉`] = generateOvenHistory(
        oven.ovenNumber,
        oven.temperature
      );
    });
    return Array.from({ length: 48 }, (_, i) => {
      const hour = Math.floor(i / 2);
      const minute = i % 2 === 0 ? '00' : '30';
      const row: Record<string, string | number> = {
        time: `${String(hour).padStart(2, '0')}:${minute}`,
      };
      selected.forEach((num) => {
        const key = `${num}号炉`;
        row[key] = ovenHistories[key]?.[i] ?? 0;
      });
      return row;
    });
  }, [selected]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">炭化室温度</h1>
        <p className="page-desc">
          已选 {selected.length} 个炭化室 · 点击下方炉号加入或移出对比
        </p>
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
                  <div className="absolute top-1.5 left-1.5 w-3 h-3 rounded-full bg-flame-500" />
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
        <h3 className="section-title">
          温度趋势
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
                支持同时选择多个炭化室进行对比
              </p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#39404c" />
                <XAxis
                  dataKey="time"
                  tick={{ fill: '#77818f', fontSize: 11 }}
                  stroke="#424c5a"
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
                {selected.map((num, idx) => (
                  <Line
                    key={`${num}号炉`}
                    type="monotone"
                    dataKey={`${num}号炉`}
                    stroke={OVEN_LINE_COLORS[(num - 1) % OVEN_LINE_COLORS.length]}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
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
