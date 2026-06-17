import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { mockTarAmmoniaSeparations } from '@/data/mock';
import type { TarAmmoniaSeparation } from '@/types';

const chartData = mockTarAmmoniaSeparations.map((d: TarAmmoniaSeparation) => ({
  time: d.timestamp.split(' ')[1],
  tarOutput: d.tarOutput,
  ammoniaWaterOutput: d.ammoniaWaterOutput,
  separationEfficiency: d.separationEfficiency,
}));

const avgEfficiency = (
  mockTarAmmoniaSeparations.reduce((s, d) => s + d.separationEfficiency, 0) /
  mockTarAmmoniaSeparations.length
).toFixed(1);

const dailyTar = mockTarAmmoniaSeparations.reduce((s, d) => s + d.tarOutput, 0).toFixed(1);
const dailyAmmonia = mockTarAmmoniaSeparations.reduce((s, d) => s + d.ammoniaWaterOutput, 0).toFixed(1);

export default function TarAmmoniaSeparation() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">焦油氨水分离</h1>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card text-center">
          <p className="text-steel-400 text-sm mb-1">平均分离效率</p>
          <p className="stat-value text-2xl text-emerald-400">{avgEfficiency}%</p>
        </div>
        <div className="card text-center">
          <p className="text-steel-400 text-sm mb-1">日焦油产量</p>
          <p className="stat-value text-2xl text-orange-400">{dailyTar} t</p>
        </div>
        <div className="card text-center">
          <p className="text-steel-400 text-sm mb-1">日氨水产量</p>
          <p className="stat-value text-2xl text-blue-400">{dailyAmmonia} t</p>
        </div>
      </div>

      <div className="card mb-6">
        <h3 className="section-title">焦油氨水产量及分离效率</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#39404c" />
              <XAxis dataKey="time" tick={{ fill: '#77818f', fontSize: 11 }} stroke="#424c5a" />
              <YAxis yAxisId="left" tick={{ fill: '#77818f', fontSize: 11 }} stroke="#424c5a" />
              <YAxis yAxisId="right" orientation="right" domain={[90, 100]} tick={{ fill: '#77818f', fontSize: 11 }} stroke="#424c5a" tickFormatter={(v: number) => `${v}%`} />
              <Tooltip
                contentStyle={{ background: '#2a303b', border: '1px solid #424c5a', borderRadius: 8, fontSize: 12 }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="tarOutput" name="焦油产量" fill="#f97316" radius={[2, 2, 0, 0]} barSize={12} />
              <Bar yAxisId="left" dataKey="ammoniaWaterOutput" name="氨水产量" fill="#3b82f6" radius={[2, 2, 0, 0]} barSize={12} />
              <Line yAxisId="right" type="monotone" dataKey="separationEfficiency" name="分离效率" stroke="#10b981" strokeWidth={2} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="section-title">分离数据记录</h3>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>时间</th>
                <th>焦油产量 (t)</th>
                <th>氨水产量 (t)</th>
                <th>分离效率 (%)</th>
              </tr>
            </thead>
            <tbody>
              {mockTarAmmoniaSeparations.slice(-12).map((r) => (
                <tr key={r.id}>
                  <td className="font-mono text-steel-300">{r.timestamp.split(' ')[1]}</td>
                  <td className="font-mono">{r.tarOutput}</td>
                  <td className="font-mono">{r.ammoniaWaterOutput}</td>
                  <td className="font-mono">
                    <span className={r.separationEfficiency >= 95 ? 'text-emerald-400' : r.separationEfficiency >= 93 ? 'text-orange-400' : 'text-red-400'}>
                      {r.separationEfficiency}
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
