import { useMemo, useState } from 'react';
import {
  Clock,
  CheckCircle2,
  AlertTriangle,
  CalendarCheck,
  Plus,
  Filter,
  X,
  RotateCcw,
  Play,
  Calendar as CalendarIcon,
  CalendarRange,
} from 'lucide-react';
import { usePushScheduleStore } from '@/store/usePushScheduleStore';
import type { PushSchedule } from '@/types';

const statusConfig: Record<
  PushSchedule['status'],
  { label: string; badge: string; bar: string; progress: number }
> = {
  planned: {
    label: '已计划',
    badge: 'badge-info',
    bar: 'bg-blue-500',
    progress: 20,
  },
  'in-progress': {
    label: '执行中',
    badge: 'badge-warning',
    bar: 'bg-amber-500',
    progress: 60,
  },
  completed: {
    label: '已完成',
    badge: 'badge-success',
    bar: 'bg-emerald-500',
    progress: 100,
  },
  delayed: {
    label: '延迟',
    badge: 'badge-danger',
    bar: 'bg-red-500',
    progress: 85,
  },
};

const OVEN_OPTIONS = Array.from({ length: 24 }, (_, i) => i + 1);

function buildDefaultDateTime(hourOffset = 2) {
  const now = new Date(Date.now() + hourOffset * 60 * 60 * 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function formatDTLocal(iso: string) {
  return iso.replace('T', ' ');
}

export default function PushSchedulePage() {
  const schedules = usePushScheduleStore((s) => s.schedules);
  const addSchedule = usePushScheduleStore((s) => s.addSchedule);
  const confirmSchedule = usePushScheduleStore((s) => s.confirmSchedule);
  const executeSchedule = usePushScheduleStore((s) => s.executeSchedule);
  const redoSchedule = usePushScheduleStore((s) => s.redoSchedule);
  const cancelSchedule = usePushScheduleStore((s) => s.cancelSchedule);
  const removeSchedule = usePushScheduleStore((s) => s.removeSchedule);

  const [ovenFilter, setOvenFilter] = useState<'all' | number>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | PushSchedule['status']>('all');
  const [showNew, setShowNew] = useState(false);
  const [newOven, setNewOven] = useState<number>(1);
  const [newPlanned, setNewPlanned] = useState(buildDefaultDateTime(2));

  const filtered = useMemo(() => {
    return schedules.filter((s) => {
      if (ovenFilter !== 'all' && s.ovenNumber !== ovenFilter) return false;
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      return true;
    });
  }, [schedules, ovenFilter, statusFilter]);

  const totalPlanned = filtered.filter((s) => s.status === 'planned').length;
  const inProgress = filtered.filter((s) => s.status === 'in-progress').length;
  const completedCount = filtered.filter((s) => s.status === 'completed').length;
  const delayedCount = filtered.filter((s) => s.status === 'delayed').length;

  const submitNew = () => {
    addSchedule({ ovenNumber: newOven, plannedTime: formatDTLocal(newPlanned) });
    setShowNew(false);
    setNewOven(1);
    setNewPlanned(buildDefaultDateTime(2));
  };

  return (
    <div>
      <div className="page-header flex items-center justify-between">
        <div>
          <h1 className="page-title">推焦计划编排</h1>
          <p className="page-desc">
            排班台管理各炭化室推焦作业进度 · 当前展示 {filtered.length} / {schedules.length} 条
          </p>
        </div>
        <button
          onClick={() => setShowNew(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          新增计划
        </button>
      </div>

      <div className="card mb-6 border-steel-700/60 bg-steel-900/60">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-steel-300 text-sm">
            <Filter size={15} />
            <span>筛选：</span>
          </div>
          <select
            value={ovenFilter === 'all' ? 'all' : String(ovenFilter)}
            onChange={(e) =>
              setOvenFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
            }
            className="select-field w-36"
          >
            <option value="all">全部炭化室</option>
            {OVEN_OPTIONS.map((n) => (
              <option value={n} key={n}>
                {n}号炭化室
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="select-field w-40"
          >
            <option value="all">全部状态</option>
            <option value="planned">已计划</option>
            <option value="in-progress">执行中</option>
            <option value="completed">已完成</option>
            <option value="delayed">延迟</option>
          </select>
          <div className="ml-auto flex items-center gap-2 text-xs text-steel-500">
            <CalendarRange className="w-4 h-4" />
            按计划时间升序排列
          </div>
          {(ovenFilter !== 'all' || statusFilter !== 'all') && (
            <button
              onClick={() => {
                setOvenFilter('all');
                setStatusFilter('all');
              }}
              className="btn-ghost text-xs flex items-center gap-1"
            >
              <X size={12} />
              清除筛选
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard
          icon={CalendarCheck}
          label="已计划"
          value={totalPlanned}
          color="text-blue-400"
          bg="bg-blue-500/10"
        />
        <StatCard
          icon={Play}
          label="执行中"
          value={inProgress}
          color="text-amber-400"
          bg="bg-amber-500/10"
        />
        <StatCard
          icon={CheckCircle2}
          label="已完成"
          value={completedCount}
          color="text-emerald-400"
          bg="bg-emerald-500/10"
        />
        <StatCard
          icon={AlertTriangle}
          label="延迟"
          value={delayedCount}
          color="text-red-400"
          bg="bg-red-500/10"
        />
      </div>

      <div className="card mb-6">
        <h3 className="section-title flex items-center gap-2">
          <Clock size={16} className="text-flame-400" />
          推焦时间线
        </h3>
        {filtered.length === 0 ? (
          <p className="text-center py-10 text-steel-500 text-sm">
            没有符合条件的计划，请调整筛选或新增计划
          </p>
        ) : (
          <div className="space-y-2">
            {filtered.map((s) => {
              const cfg = statusConfig[s.status];
              return (
                <div
                  key={s.id}
                  className="flex items-center gap-4 p-3 rounded-lg bg-steel-800/30 border border-steel-700/30 hover:bg-steel-800/40 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-steel-800 w-9 h-9 shrink-0 flex items-center justify-center">
                    <CalendarIcon className="w-4 h-4 text-steel-400" />
                  </div>
                  <span className="font-mono font-medium text-sm w-16 shrink-0 text-steel-200">
                    {s.ovenNumber}号
                  </span>
                  <div className="flex-1">
                    <div className="h-1.5 bg-steel-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${cfg.bar}`}
                        style={{ width: `${cfg.progress}%` }}
                      />
                    </div>
                  </div>
                  <span className={cfg.badge}>{cfg.label}</span>
                  <span className="text-xs text-steel-400 font-mono w-28 text-right shrink-0">
                    {s.actualTime
                      ? `完成 ${s.actualTime.split(' ')[1]}`
                      : s.plannedTime.split(' ')[1]}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="card">
        <h3 className="section-title">推焦明细表</h3>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>炭化室号</th>
                <th>计划时间</th>
                <th>实际时间</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-10 text-steel-500 text-sm"
                  >
                    没有符合条件的计划
                  </td>
                </tr>
              )}
              {filtered.map((s) => {
                const cfg = statusConfig[s.status];
                return (
                  <tr key={s.id}>
                    <td className="font-mono font-medium text-steel-100">
                      {s.ovenNumber}号
                    </td>
                    <td className="font-mono text-xs text-steel-300">
                      {s.plannedTime}
                    </td>
                    <td className="font-mono text-xs">
                      {s.actualTime ? (
                        <span className="text-emerald-400">{s.actualTime}</span>
                      ) : (
                        <span className="text-steel-600">—</span>
                      )}
                    </td>
                    <td>
                      <span className={cfg.badge}>{cfg.label}</span>
                    </td>
                    <td>
                      <div className="flex gap-1.5">
                        {s.status === 'planned' && (
                          <>
                            <button
                              onClick={() => confirmSchedule(s.id)}
                              className="btn-primary text-xs px-3 py-1"
                            >
                              确认
                            </button>
                            <button
                              onClick={() => cancelSchedule(s.id)}
                              className="btn-secondary text-xs px-3 py-1"
                            >
                              标记延迟
                            </button>
                          </>
                        )}
                        {s.status === 'in-progress' && (
                          <button
                            onClick={() => executeSchedule(s.id)}
                            className="btn-primary text-xs px-3 py-1"
                          >
                            执行完成
                          </button>
                        )}
                        {s.status === 'completed' && (
                          <>
                            <button
                              onClick={() => redoSchedule(s.id)}
                              className="btn-secondary text-xs px-3 py-1 flex items-center gap-1"
                            >
                              <RotateCcw size={12} />
                              重新执行
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`删除 ${s.ovenNumber}号 的完成记录？`))
                                  removeSchedule(s.id);
                              }}
                              className="btn-ghost text-xs px-2 py-1"
                            >
                              <X size={12} />
                            </button>
                          </>
                        )}
                        {s.status === 'delayed' && (
                          <>
                            <button
                              onClick={() => redoSchedule(s.id)}
                              className="btn-primary text-xs px-3 py-1"
                            >
                              重新执行
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`删除 ${s.ovenNumber}号 的计划？`))
                                  removeSchedule(s.id);
                              }}
                              className="btn-ghost text-xs px-2 py-1"
                            >
                              <X size={12} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-steel-900 border border-steel-700 rounded-xl w-full max-w-md mx-4 shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-steel-700/50">
              <h3 className="text-base font-semibold text-steel-50 flex items-center gap-2">
                <CalendarCheck className="w-4 h-4 text-flame-400" />
                新增推焦计划
              </h3>
              <button
                onClick={() => setShowNew(false)}
                className="p-1.5 rounded-lg hover:bg-steel-800 text-steel-400 hover:text-steel-200 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-sm text-steel-300 mb-1.5">
                  炭化室号
                </label>
                <select
                  value={newOven}
                  onChange={(e) => setNewOven(Number(e.target.value))}
                  className="select-field font-mono"
                >
                  {OVEN_OPTIONS.map((n) => (
                    <option value={n} key={n}>
                      {n}号炭化室
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-steel-300 mb-1.5">
                  计划推焦时间
                </label>
                <input
                  type="datetime-local"
                  value={newPlanned}
                  onChange={(e) => setNewPlanned(e.target.value)}
                  className="input-field font-mono text-sm"
                />
              </div>
              <p className="text-xs text-steel-500 bg-steel-800/50 border border-steel-700/40 rounded-lg p-3">
                提交后计划状态为「已计划」，需要人工点击「确认」后进入执行中
              </p>
            </div>
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-steel-700/50">
              <button onClick={() => setShowNew(false)} className="btn-secondary">
                取消
              </button>
              <button onClick={submitNew} className="btn-primary">
                加入排班
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface StatCardProps {
  icon: typeof CheckCircle2;
  label: string;
  value: number;
  color: string;
  bg: string;
}

function StatCard({ icon: Icon, label, value, color, bg }: StatCardProps) {
  return (
    <div className="card flex items-center gap-4">
      <div className={`p-3 rounded-lg ${bg}`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <div>
        <p className="text-xs text-steel-400 mb-1">{label}</p>
        <p className={`stat-value ${color}`}>{value}</p>
      </div>
    </div>
  );
}
