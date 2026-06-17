import { useState } from 'react';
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
import { mockOvenTemperatures, mockTemperatureHistory } from '@/data/mock';
import type { OvenTemperature } from '@/types';

const tempColor = (status: OvenTemperature['status']) => {
  switch (status) {
    case 'low': return 'bg-blue-600/60 border-blue-500/50';
    case 'high': return 'bg-orange-600/60 border-orange-500/50';
    default: return 'bg-emerald-600/40 border-emerald-500/30';
  }
};

const tempBadge = (status: OvenTemperature['status']) => {
  switch (status) {
    case 'low': return 'badge-danger';
    case 'high': return 'badge-warning';
    default: return 'badge-success';
  }
};

const tempLabel: Record<OvenTemperature['status'], string> = {
  low: '偏低',
  high: '偏高',
  normal: '正常',
};

const CHART_KEYS = ['1号炉', '5号炉', '10号炉'] as const;
const LINE_COLORS = ['#f97316', '#3b82f6', '#10b981'];

export default function OvenTemperature() {
  const [selected, setSelected] = useState<number[]>([1, 5, 10]);

  const toggleOven = (num: number) => {
    setSelected((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const alerts = mockOvenTemperatures.filter((o) => o.status !== 'normal');

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">炭化室温度</h1>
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
          {mockOvenTemperatures.map((oven) => (
            <button
              key={oven.ovenNumber}
              onClick={() => toggleOven(oven.ovenNumber)}
              className={`relative rounded-lg border p-3 text-center transition-all duration-200 ${tempColor(oven.status)} ${
                selected.includes(oven.ovenNumber)
                  ? 'ring-2 ring-flame-400 ring-offset-1 ring-offset-steel-950'
                  : 'hover:scale-105'
              }`}
            >
              <div className="text-xs text-steel-300 mb-1">{oven.ovenNumber}号炉</div>
              <div className="font-mono text-lg font-bold text-steel-50">
                {oven.temperature}
                <span className="text-xs text-steel-400">°C</span>
              </div>
              {oven.status !== 'normal' && (
                <AlertTriangle
                  size={12}
                  className={`absolute top-1.5 right-1.5 ${
                    oven.status === 'high' ? 'text-orange-400' : 'text-blue-400'
                  }`}
                />
              )}
            </button>
          ))}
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
        <h3 className="section-title">温度趋势</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockTemperatureHistory}>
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
              {CHART_KEYS.map((key, i) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={LINE_COLORS[i]}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
