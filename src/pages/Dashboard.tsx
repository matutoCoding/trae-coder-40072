import { Flame, ArrowDownToLine, Clock, CheckCircle, AlertTriangle, AlertCircle, Info, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { mockAlerts, mockDashboardStats, mockOvenCycles } from '@/data/mock';
import type { Alert } from '@/types';

const makeSparkline = (base: number, v: number) =>
  Array.from({ length: 8 }, (_, i) => ({ v: +(base + Math.sin(i * 0.8) * v + (i - 4) * v * 0.1).toFixed(1) }));

const statCards = [
  { icon: Flame, label: '日产焦量', value: `${mockDashboardStats.dailyCokeOutput}吨`, trend: +2.3, data: makeSparkline(3800, 80) },
  { icon: ArrowDownToLine, label: '装煤完成率', value: `${mockDashboardStats.chargingRate}%`, trend: +1.2, data: makeSparkline(95, 2) },
  { icon: Clock, label: '平均结焦时间', value: `${mockDashboardStats.avgCokingTime}h`, trend: -0.3, data: makeSparkline(18.5, 0.5) },
  { icon: CheckCircle, label: '焦炭合格率', value: `${mockDashboardStats.cokeQualityRate}%`, trend: +0.8, data: makeSparkline(94, 1.5) },
];

const alertLevelMap: Record<Alert['level'], { badge: string; icon: typeof AlertTriangle; color: string; label: string }> = {
  critical: { badge: 'badge-danger', icon: AlertTriangle, color: 'text-red-400', label: '严重' },
  warning: { badge: 'badge-warning', icon: AlertCircle, color: 'text-amber-400', label: '警告' },
  info: { badge: 'badge-info', icon: Info, color: 'text-blue-400', label: '信息' },
};

const stageStyle: Record<string, string> = {
  '装煤': 'bg-blue-500/20 border-blue-500/40 text-blue-400',
  '结焦': 'bg-orange-500/20 border-orange-500/40 text-orange-400',
  '推焦': 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400',
  '检修': 'bg-steel-500/20 border-steel-500/40 text-steel-400',
};

const trendData = Array.from({ length: 12 }, (_, i) => ({
  h: `${String(6 + i * 2).padStart(2, '0')}:00`,
  output: 3600 + Math.sin(i * 0.5) * 150 + i * 20,
}));

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">总览仪表盘</h1>
        <p className="page-desc">焦化厂生产运营实时监控与关键指标概览</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ icon: Icon, label, value, trend, data }) => (
          <div key={label} className="card-glow">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-flame-500/10 text-flame-400">
                  <Icon size={20} />
                </div>
                <span className="text-sm text-steel-400">{label}</span>
              </div>
              <span className={`flex items-center gap-0.5 text-xs font-medium ${trend >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {trend >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {trend >= 0 ? '+' : ''}{trend}%
              </span>
            </div>
            <div className="mt-3 stat-value text-steel-50">{value}</div>
            <div className="mt-2 h-10">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id={`g-${label}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f97316" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="v" stroke="#f97316" fill={`url(#g-${label})`} strokeWidth={1.5} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="section-title">日产焦量趋势</h2>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <Line type="monotone" dataKey="output" stroke="#f97316" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 card">
          <h2 className="section-title">炭化室运行状态</h2>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
            {mockOvenCycles.map((oven) => (
              <div
                key={oven.ovenNumber}
                className={`flex flex-col items-center justify-center rounded-lg border p-2 ${stageStyle[oven.currentStage]}`}
              >
                <span className="text-xs font-mono font-semibold">{oven.ovenNumber}号</span>
                <span className="text-[10px] mt-0.5">{oven.currentStage}</span>
                <div className="w-full mt-1 progress-bar">
                  <div
                    className="progress-fill bg-current opacity-60"
                    style={{ width: `${oven.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title mb-0">实时告警</h2>
            <span className="badge-danger">{mockAlerts.filter(a => !a.acknowledged).length} 未处理</span>
          </div>
          <div className="space-y-3 overflow-y-auto flex-1 max-h-80">
            {mockAlerts.map((alert) => {
              const cfg = alertLevelMap[alert.level];
              const AlertIcon = cfg.icon;
              return (
                <div
                  key={alert.id}
                  className={`flex items-start gap-3 p-3 rounded-lg bg-steel-800/50 ${!alert.acknowledged ? 'ring-1 ring-steel-700/50' : 'opacity-60'}`}
                >
                  <AlertIcon size={16} className={`mt-0.5 shrink-0 ${cfg.color}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={cfg.badge}>{cfg.label}</span>
                      <span className="text-xs text-steel-500">{alert.module}</span>
                    </div>
                    <p className="text-sm text-steel-200 mt-1 truncate">{alert.message}</p>
                    <span className="text-xs text-steel-500 mt-0.5 block">{alert.timestamp}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
