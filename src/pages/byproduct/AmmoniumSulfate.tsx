import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { mockAmmoniumSulfateRecoveries } from '@/data/mock';
import type { AmmoniumSulfateRecovery } from '@/types';

const chartData = mockAmmoniumSulfateRecoveries.map((d: AmmoniumSulfateRecovery) => ({
  time: d.timestamp.replace(' ', '\n'),
  production: d.production,
}));

const avgProduction = (
  mockAmmoniumSulfateRecoveries.reduce((s, d) => s + d.production, 0) /
  mockAmmoniumSulfateRecoveries.length
).toFixed(2);

const avgPurity = (
  mockAmmoniumSulfateRecoveries.reduce((s, d) => s + d.purity, 0) /
  mockAmmoniumSulfateRecoveries.length
).toFixed(2);

const avgRecovery = (
  mockAmmoniumSulfateRecoveries.reduce((s, d) => s + d.recoveryRate, 0) /
  mockAmmoniumSulfateRecoveries.length
).toFixed(1);

const latestPurity = mockAmmoniumSulfateRecoveries[mockAmmoniumSulfateRecoveries.length - 1].purity;
const purityPercent = ((latestPurity / 100) * 100).toFixed(1);

export default function AmmoniumSulfate() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">硫铵回收</h1>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card text-center">
          <p className="text-steel-400 text-sm mb-1">平均产量</p>
          <p className="stat-value text-2xl text-orange-400">{avgProduction} t</p>
        </div>
        <div className="card text-center">
          <p className="text-steel-400 text-sm mb-1">平均纯度</p>
          <p className="stat-value text-2xl text-emerald-400">{avgPurity}%</p>
        </div>
        <div className="card text-center">
          <p className="text-steel-400 text-sm mb-1">平均回收率</p>
          <p className="stat-value text-2xl text-blue-400">{avgRecovery}%</p>
        </div>
      </div>

      <div className="card mb-6">
        <h3 className="section-title">生产趋势</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#39404c" />
              <XAxis dataKey="time" tick={{ fill: '#77818f', fontSize: 10 }} stroke="#424c5a" />
              <YAxis tick={{ fill: '#77818f', fontSize: 11 }} stroke="#424c5a" />
              <Tooltip
                contentStyle={{ background: '#2a303b', border: '1px solid #424c5a', borderRadius: 8, fontSize: 12 }}
                formatter={(v: number) => [`${v} t`, '产量']}
              />
              <Area type="monotone" dataKey="production" stroke="#f97316" fill="#f97316" fillOpacity={0.15} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card mb-6">
        <h3 className="section-title">纯度仪表</h3>
        <div className="flex items-center gap-6">
          <div className="flex-1">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${purityPercent}%`, background: latestPurity >= 99 ? '#10b981' : latestPurity >= 98 ? '#f97316' : '#ef4444' }}
              />
            </div>
          </div>
          <span className="stat-value text-lg" style={{ color: latestPurity >= 99 ? '#10b981' : latestPurity >= 98 ? '#f97316' : '#ef4444' }}>
            {latestPurity}%
          </span>
        </div>
      </div>

      <div className="card">
        <h3 className="section-title">回收数据记录</h3>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>时间</th>
                <th>产量 (t)</th>
                <th>纯度 (%)</th>
                <th>回收率 (%)</th>
              </tr>
            </thead>
            <tbody>
              {mockAmmoniumSulfateRecoveries.slice(-15).map((r) => (
                <tr key={r.id}>
                  <td className="font-mono text-steel-300">{r.timestamp}</td>
                  <td className="font-mono">{r.production}</td>
                  <td className="font-mono">
                    <span className={r.purity >= 99 ? 'text-emerald-400' : r.purity >= 98 ? 'text-orange-400' : 'text-red-400'}>
                      {r.purity}
                    </span>
                  </td>
                  <td className="font-mono">
                    <span className={r.recoveryRate >= 95 ? 'text-emerald-400' : r.recoveryRate >= 92 ? 'text-orange-400' : 'text-red-400'}>
                      {r.recoveryRate}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
