import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Droplets, Clock, Flame } from 'lucide-react';
import { mockQuenchRecords, mockWaterConsumptionData } from '@/data/mock';
import type { QuenchRecord } from '@/types';

const totalQuenches = mockQuenchRecords.length;
const avgWater = (mockQuenchRecords.reduce((s, r) => s + r.waterConsumption, 0) / totalQuenches).toFixed(1);
const avgDuration = (mockQuenchRecords.reduce((s, r) => s + r.quenchDuration, 0) / totalQuenches).toFixed(0);

const getStatusColor = (r: QuenchRecord) => {
  if (r.waterConsumption < 10) return '#34d399';
  if (r.waterConsumption < 13) return '#fbbf24';
  return '#f87171';
};

export default function WetQuench() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">湿法熄焦</h1>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card flex items-center gap-4">
          <div className="rounded-lg bg-blue-500/15 p-3">
            <Flame className="h-5 w-5 text-blue-400" />
          </div>
          <div>
            <p className="text-steel-400 text-xs">今日熄焦次数</p>
            <p className="stat-value text-2xl">{totalQuenches}</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="rounded-lg bg-cyan-500/15 p-3">
            <Droplets className="h-5 w-5 text-cyan-400" />
          </div>
          <div>
            <p className="text-steel-400 text-xs">平均耗水量</p>
            <p className="stat-value text-2xl">{avgWater}<span className="text-sm text-steel-400 ml-1">t</span></p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="rounded-lg bg-amber-500/15 p-3">
            <Clock className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <p className="text-steel-400 text-xs">平均熄焦时长</p>
            <p className="stat-value text-2xl">{avgDuration}<span className="text-sm text-steel-400 ml-1">s</span></p>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <h2 className="section-title">时段耗水量</h2>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={mockWaterConsumptionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#39404c" />
            <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#77818f' }} />
            <YAxis tick={{ fontSize: 11, fill: '#77818f' }} />
            <Tooltip
              contentStyle={{ background: '#2a303b', border: '1px solid #424c5a', borderRadius: 8, fontSize: 12 }}
              formatter={(v: number) => [`${v} t`, '耗水量']}
            />
            <Bar dataKey="water" fill="#22d3ee" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h2 className="section-title">熄焦记录</h2>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>状态</th>
                <th>炉号</th>
                <th>耗水量 (t)</th>
                <th>熄焦时长 (s)</th>
                <th>操作员</th>
                <th>时间</th>
              </tr>
            </thead>
            <tbody>
              {mockQuenchRecords.map((r) => (
                <tr key={r.id}>
                  <td>
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: getStatusColor(r) }}
                    />
                  </td>
                  <td className="font-mono">{r.ovenNumber}号</td>
                  <td className="font-mono">{r.waterConsumption}</td>
                  <td className="font-mono">{r.quenchDuration}</td>
                  <td>{r.operator}</td>
                  <td className="font-mono text-steel-300">{r.timestamp.split(' ')[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
