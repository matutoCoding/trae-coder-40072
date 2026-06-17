import { Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { mockCokingTimeControls } from '@/data/mock';
import type { CokingTimeControl } from '@/types';

const statusConfig: Record<
  CokingTimeControl['status'],
  { color: string; ring: string; badge: string; icon: typeof Clock; label: string }
> = {
  coking: {
    color: 'text-amber-400',
    ring: 'amber',
    badge: 'badge-warning',
    icon: Clock,
    label: '结焦中',
  },
  completed: {
    color: 'text-emerald-400',
    ring: 'emerald',
    badge: 'badge-success',
    icon: CheckCircle,
    label: '已完成',
  },
  overtime: {
    color: 'text-red-400',
    ring: 'red',
    badge: 'badge-danger',
    icon: AlertTriangle,
    label: '超时',
  },
};

const formatMin = (m: number) => {
  const h = Math.floor(m / 60);
  const min = m % 60;
  return `${h}h${min > 0 ? ` ${min}m` : ''}`;
};

const ringGradient = (percent: number, status: CokingTimeControl['status']) => {
  const colors: Record<CokingTimeControl['status'], string> = {
    coking: '#f59e0b',
    completed: '#10b981',
    overtime: '#ef4444',
  };
  const main = colors[status];
  const deg = (percent / 100) * 360;
  return `conic-gradient(${main} ${deg}deg, #39404c ${deg}deg)`;
};

export default function CokingTimeControlPage() {
  const coking = mockCokingTimeControls.filter((o) => o.status === 'coking').length;
  const completed = mockCokingTimeControls.filter((o) => o.status === 'completed').length;
  const overtime = mockCokingTimeControls.filter((o) => o.status === 'overtime').length;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">结焦时间控制</h1>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-5">
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-amber-500/15 flex items-center justify-center">
            <Clock size={22} className="text-amber-400" />
          </div>
          <div>
            <div className="text-xs text-steel-400">结焦中</div>
            <div className="stat-value text-amber-400">{coking}</div>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-emerald-500/15 flex items-center justify-center">
            <CheckCircle size={22} className="text-emerald-400" />
          </div>
          <div>
            <div className="text-xs text-steel-400">已完成</div>
            <div className="stat-value text-emerald-400">{completed}</div>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-red-500/15 flex items-center justify-center">
            <AlertTriangle size={22} className="text-red-400" />
          </div>
          <div>
            <div className="text-xs text-steel-400">超时</div>
            <div className="stat-value text-red-400">{overtime}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {mockCokingTimeControls.map((oven) => {
          const cfg = statusConfig[oven.status];
          const Icon = cfg.icon;
          const progress = Math.min(
            100,
            (oven.elapsed / oven.targetDuration) * 100
          );

          return (
            <div key={oven.ovenNumber} className="card flex flex-col items-center py-5">
              <div
                className="relative w-20 h-20 rounded-full flex items-center justify-center mb-3"
                style={{ background: ringGradient(progress, oven.status) }}
              >
                <div className="w-16 h-16 rounded-full bg-steel-900 flex flex-col items-center justify-center">
                  <span className="font-mono text-lg font-bold text-steel-50">
                    {Math.round(progress)}%
                  </span>
                </div>
              </div>

              <div className="text-sm font-medium text-steel-100 mb-1">
                {oven.ovenNumber}号炉
              </div>

              <span className={cfg.badge + ' mb-3'}>
                <Icon size={12} className="mr-1" />
                {cfg.label}
              </span>

              <div className="w-full space-y-1 text-xs text-steel-400 px-2">
                <div className="flex justify-between">
                  <span>已用时</span>
                  <span className="font-mono text-steel-200">
                    {formatMin(oven.elapsed)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>剩余</span>
                  <span className="font-mono text-steel-200">
                    {formatMin(oven.remaining)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
