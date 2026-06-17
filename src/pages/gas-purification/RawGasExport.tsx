import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Wind, Thermometer, Gauge } from 'lucide-react';
import { mockRawGasExports } from '@/data/mock';
import type { RawGasExport } from '@/types';

const latest = mockRawGasExports[mockRawGasExports.length - 1];
const chartData = mockRawGasExports.map((d: RawGasExport) => ({
  time: d.timestamp.split(' ')[1],
  flowRate: d.flowRate,
  temperature: d.temperature,
  pressure: d.pressure,
}));

const stats = [
  { label: '流量', unit: 'm³/h', value: latest.flowRate, icon: Wind, color: '#3b82f6', dataKey: 'flowRate' as const, domain: [30000, 38000] as [number, number] },
  { label: '温度', unit: '°C', value: latest.temperature, icon: Thermometer, color: '#f97316', dataKey: 'temperature' as const, domain: [75, 95] as [number, number] },
  { label: '压力', unit: 'kPa', value: latest.pressure, icon: Gauge, color: '#10b981', dataKey: 'pressure' as const, domain: [8, 12] as [number, number] },
];

const miniData = (key: 'flowRate' | 'temperature' | 'pressure') =>
  mockRawGasExports.slice(-8).map((d) => ({ v: d[key] }));

export default function RawGasExport() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">荒煤气导出</h1>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="card flex items-center gap-4">
            <div className="flex flex-col items-center">
              <s.icon size={20} style={{ color: s.color }} />
              <span className="text-xs text-steel-400 mt-1">{s.label}</span>
            </div>
            <div className="flex-1">
              <p className="stat-value text-2xl" style={{ color: s.color }}>
                {s.value}
                <span className="text-sm text-steel-400 ml-1">{s.unit}</span>
              </p>
              <div className="h-8 mt-1">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={miniData(s.dataKey)}>
                    <Line type="monotone" dataKey="v" stroke={s.color} strokeWidth={1.5} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        ))}
      </div>

      {stats.map((s) => (
        <div key={s.label} className="card mb-6">
          <h3 className="section-title flex items-center gap-2">
            <s.icon size={18} style={{ color: s.color }} />
            {s.label}趋势
          </h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#39404c" />
                <XAxis dataKey="time" tick={{ fill: '#77818f', fontSize: 11 }} stroke="#424c5a" />
                <YAxis domain={s.domain} tick={{ fill: '#77818f', fontSize: 11 }} stroke="#424c5a" />
                <Tooltip
                  contentStyle={{ background: '#2a303b', border: '1px solid #424c5a', borderRadius: 8, fontSize: 12 }}
                  formatter={(v: number) => [`${v} ${s.unit}`, s.label]}
                />
                <Line type="monotone" dataKey={s.dataKey} stroke={s.color} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      ))}
    </div>
  );
}
