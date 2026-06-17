import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { mockCrushingFines } from '@/data/mock';

const latest = mockCrushingFines[mockCrushingFines.length - 1];
const qualifiedCount = mockCrushingFines.filter((d) => d.qualified).length;
const qualRate = ((qualifiedCount / mockCrushingFines.length) * 100).toFixed(1);
const target = 80;

export default function CrushingFines() {
  const chartData = mockCrushingFines.map((d) => ({
    time: d.timestamp.split(' ')[1],
    fineness: d.fineness,
  }));

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">备煤粉碎细度</h1>
        <p className="page-desc">监控粉碎细度指标，确保达到目标值</p>
      </div>

      <div className="card mb-6 flex flex-col items-center py-8">
        <p className="text-steel-400 text-sm mb-2">当前粉碎细度</p>
        <p className="stat-value text-5xl" style={{ color: latest.fineness >= target ? '#34d399' : '#f87171' }}>
          {latest.fineness}%
        </p>
        <p className="text-steel-500 text-xs mt-2">目标值 {target}%</p>
      </div>

      <div className="card mb-6">
        <h2 className="section-title">细度趋势</h2>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#39404c" />
            <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#77818f' }} />
            <YAxis domain={[72, 90]} tick={{ fontSize: 11, fill: '#77818f' }} />
            <Tooltip
              contentStyle={{ background: '#2a303b', border: '1px solid #424c5a', borderRadius: 8, fontSize: 12 }}
              formatter={(v: number) => [`${v}%`, '细度']}
            />
            <ReferenceLine y={target} stroke="#f97316" strokeDasharray="6 3" label={{ value: '目标', fill: '#f97316', fontSize: 11 }} />
            <Line type="monotone" dataKey="fineness" stroke="#fb923c" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card mb-6">
        <h2 className="section-title">合格率</h2>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${qualRate}%`, background: Number(qualRate) >= 80 ? '#34d399' : '#f87171' }}
              />
            </div>
          </div>
          <span className="stat-value text-lg" style={{ color: Number(qualRate) >= 80 ? '#34d399' : '#f87171' }}>
            {qualRate}%
          </span>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">近期读数</h2>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>时间</th>
                <th>细度 %</th>
                <th>目标 %</th>
                <th>状态</th>
              </tr>
            </thead>
            <tbody>
              {mockCrushingFines.slice(-12).map((r) => (
                <tr key={r.id}>
                  <td className="font-mono text-steel-300">{r.timestamp.split(' ')[1]}</td>
                  <td className="font-mono">{r.fineness}</td>
                  <td className="font-mono text-steel-400">{r.targetFineness}</td>
                  <td>
                    <span className={r.qualified ? 'badge-success' : 'badge-danger'}>
                      {r.qualified ? '合格' : '不合格'}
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
