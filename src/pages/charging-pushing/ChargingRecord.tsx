import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Flame, Scale, TrendingUp } from 'lucide-react';
import { mockChargingRecords } from '@/data/mock';
import type { ChargingRecord } from '@/types';

const records: ChargingRecord[] = mockChargingRecords;

const totalCharges = records.length;
const avgWeight = Number((records.reduce((s, r) => s + r.actualWeight, 0) / totalCharges).toFixed(1));
const qualifiedCount = records.filter(r => {
  const dev = Math.abs(((r.actualWeight - r.planWeight) / r.planWeight) * 100);
  return dev <= 5;
}).length;
const qualRate = Number(((qualifiedCount / totalCharges) * 100).toFixed(1));

const chartData = records.map(r => ({
  oven: `${r.ovenNumber}号`,
  plan: r.planWeight,
  actual: r.actualWeight,
}));

export default function ChargingRecordPage() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">装煤量记录</h1>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card flex items-center gap-4">
          <div className="p-3 rounded-lg bg-flame-500/10">
            <Flame className="w-6 h-6 text-flame-400" />
          </div>
          <div>
            <p className="text-xs text-steel-400 mb-1">今日装煤次数</p>
            <p className="stat-value text-flame-400">{totalCharges}</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 rounded-lg bg-blue-500/10">
            <Scale className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-steel-400 mb-1">平均装煤量 (t)</p>
            <p className="stat-value text-blue-400">{avgWeight}</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 rounded-lg bg-emerald-500/10">
            <TrendingUp className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs text-steel-400 mb-1">合格率</p>
            <p className="stat-value text-emerald-400">{qualRate}%</p>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <h2 className="section-title">计划 vs 实际装煤量</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a303b" />
            <XAxis dataKey="oven" tick={{ fill: '#8b95a5', fontSize: 12 }} />
            <YAxis tick={{ fill: '#8b95a5', fontSize: 12 }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1e2430', border: '1px solid #2a303b', borderRadius: 8 }}
              labelStyle={{ color: '#e4e6e9' }}
            />
            <Legend />
            <Bar dataKey="plan" name="计划量" fill="#f97316" radius={[4, 4, 0, 0]} />
            <Bar dataKey="actual" name="实际量" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h2 className="section-title">装煤明细</h2>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>炭化室号</th>
                <th>计划量 (t)</th>
                <th>实际量 (t)</th>
                <th>偏差</th>
                <th>操作员</th>
                <th>时间</th>
              </tr>
            </thead>
            <tbody>
              {records.map(r => {
                const dev = ((r.actualWeight - r.planWeight) / r.planWeight) * 100;
                const isOver = Math.abs(dev) > 5;
                return (
                  <tr key={r.id}>
                    <td className="font-mono font-medium">{r.ovenNumber}号</td>
                    <td>{r.planWeight}</td>
                    <td>{r.actualWeight}</td>
                    <td>
                      {isOver ? (
                        <span className="badge-danger">{dev > 0 ? '+' : ''}{dev.toFixed(1)}%</span>
                      ) : (
                        <span className="badge-success">{dev > 0 ? '+' : ''}{dev.toFixed(1)}%</span>
                      )}
                    </td>
                    <td>{r.operator}</td>
                    <td className="text-steel-400 font-mono text-xs">{r.timestamp}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
