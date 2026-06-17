import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { BarChart3, TrendingUp } from 'lucide-react';
import { mockCokeGradings, mockCokeGradingDistribution } from '@/data/mock';
import type { CokeGrading } from '@/types';

const latestGrading = mockCokeGradings[mockCokeGradings.length - 1];
const m40Rate = latestGrading.grades.find((g) => g.name === '>40mm')?.percentage ?? 0;
const m10Rate = (
  (latestGrading.grades.find((g) => g.name === '5-10mm')?.percentage ?? 0) +
  (latestGrading.grades.find((g) => g.name === '<5mm')?.percentage ?? 0)
).toFixed(1);

const stackedData = mockCokeGradings.map((g) => {
  const entry: Record<string, string | number> = { time: g.timestamp.split(' ')[1] };
  g.grades.forEach((gr) => {
    entry[gr.name] = gr.percentage;
  });
  return entry;
});

const gradeColors: Record<string, string> = {
  '>40mm': '#f97316',
  '25-40mm': '#fb923c',
  '10-25mm': '#fdba74',
  '5-10mm': '#fed7aa',
  '<5mm': '#ffedd5',
};

const gradeNames = ['>40mm', '25-40mm', '10-25mm', '5-10mm', '<5mm'];

export default function CokeGrading() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">焦炭筛分分级</h1>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="card flex items-center gap-4">
          <div className="rounded-lg bg-orange-500/15 p-3">
            <TrendingUp className="h-5 w-5 text-orange-400" />
          </div>
          <div>
            <p className="text-steel-400 text-xs">M40率</p>
            <p className="stat-value text-2xl">{m40Rate}<span className="text-sm text-steel-400 ml-1">%</span></p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="rounded-lg bg-amber-500/15 p-3">
            <BarChart3 className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <p className="text-steel-400 text-xs">M10率</p>
            <p className="stat-value text-2xl">{m10Rate}<span className="text-sm text-steel-400 ml-1">%</span></p>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <h2 className="section-title">粒度分布</h2>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={mockCokeGradingDistribution}
              cx="50%"
              cy="50%"
              outerRadius={100}
              innerRadius={50}
              dataKey="value"
              nameKey="name"
              label={({ name, value }) => `${name} ${value}%`}
            >
              {mockCokeGradingDistribution.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: '#2a303b', border: '1px solid #424c5a', borderRadius: 8, fontSize: 12 }}
              formatter={(v: number) => [`${v}%`, '占比']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="card mb-6">
        <h2 className="section-title">各批次筛分组成</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={stackedData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#39404c" />
            <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#77818f' }} />
            <YAxis tick={{ fontSize: 11, fill: '#77818f' }} />
            <Tooltip
              contentStyle={{ background: '#2a303b', border: '1px solid #424c5a', borderRadius: 8, fontSize: 12 }}
              formatter={(v: number) => [`${v}%`]}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            {gradeNames.map((name) => (
              <Bar key={name} dataKey={name} stackId="a" fill={gradeColors[name]} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h2 className="section-title">筛分记录</h2>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>时间</th>
                <th>总重 (t)</th>
                {gradeNames.map((n) => (
                  <th key={n}>{n}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockCokeGradings.map((g: CokeGrading) => (
                <tr key={g.id}>
                  <td className="font-mono text-steel-300">{g.timestamp.split(' ')[1]}</td>
                  <td className="font-mono">{g.totalWeight}</td>
                  {g.grades.map((gr) => (
                    <td key={gr.name} className="font-mono">{gr.percentage}%</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
