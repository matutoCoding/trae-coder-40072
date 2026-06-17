import { Clock, CheckCircle2, AlertTriangle, CalendarCheck } from 'lucide-react';
import { mockPushSchedules } from '@/data/mock';
import type { PushSchedule } from '@/types';

const schedules: PushSchedule[] = mockPushSchedules;

const totalPlanned = schedules.length;
const completedCount = schedules.filter(s => s.status === 'completed').length;
const delayedCount = schedules.filter(s => s.status === 'delayed').length;

const statusConfig: Record<PushSchedule['status'], { label: string; badge: string }> = {
  planned: { label: '已计划', badge: 'badge-info' },
  'in-progress': { label: '执行中', badge: 'badge-warning' },
  completed: { label: '已完成', badge: 'badge-success' },
  delayed: { label: '延迟', badge: 'badge-danger' },
};

export default function PushSchedulePage() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">推焦计划编排</h1>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card flex items-center gap-4">
          <div className="p-3 rounded-lg bg-blue-500/10">
            <CalendarCheck className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-steel-400 mb-1">计划总数</p>
            <p className="stat-value text-blue-400">{totalPlanned}</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 rounded-lg bg-emerald-500/10">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs text-steel-400 mb-1">已完成</p>
            <p className="stat-value text-emerald-400">{completedCount}</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 rounded-lg bg-red-500/10">
            <AlertTriangle className="w-6 h-6 text-red-400" />
          </div>
          <div>
            <p className="text-xs text-steel-400 mb-1">延迟数</p>
            <p className="stat-value text-red-400">{delayedCount}</p>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <h2 className="section-title">推焦时间线</h2>
        <div className="space-y-2">
          {schedules.map(s => {
            const cfg = statusConfig[s.status];
            return (
              <div key={s.id} className="flex items-center gap-4 p-3 rounded-lg bg-steel-800/30 border border-steel-700/30">
                <div className="p-2 rounded-lg bg-steel-800">
                  <Clock className="w-4 h-4 text-steel-400" />
                </div>
                <span className="font-mono font-medium text-sm w-16">{s.ovenNumber}号</span>
                <div className="flex-1">
                  <div className="h-1.5 bg-steel-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        s.status === 'completed' ? 'bg-emerald-500' :
                        s.status === 'delayed' ? 'bg-red-500' :
                        s.status === 'in-progress' ? 'bg-amber-500' : 'bg-blue-500'
                      }`}
                      style={{ width: s.status === 'completed' ? '100%' : s.status === 'in-progress' ? '60%' : '20%' }}
                    />
                  </div>
                </div>
                <span className={cfg.badge}>{cfg.label}</span>
                <span className="text-xs text-steel-400 font-mono">{s.plannedTime.split(' ')[1]}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">推焦明细</h2>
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
              {schedules.map(s => {
                const cfg = statusConfig[s.status];
                return (
                  <tr key={s.id}>
                    <td className="font-mono font-medium">{s.ovenNumber}号</td>
                    <td className="font-mono text-xs">{s.plannedTime}</td>
                    <td className="font-mono text-xs">{s.actualTime ?? '-'}</td>
                    <td><span className={cfg.badge}>{cfg.label}</span></td>
                    <td>
                      <div className="flex gap-2">
                        {s.status === 'planned' && (
                          <>
                            <button className="btn-primary text-xs px-3 py-1">确认</button>
                            <button className="btn-secondary text-xs px-3 py-1">编辑</button>
                          </>
                        )}
                        {s.status === 'in-progress' && (
                          <button className="btn-primary text-xs px-3 py-1">执行</button>
                        )}
                        {s.status === 'completed' && (
                          <button className="btn-ghost text-xs">查看</button>
                        )}
                        {s.status === 'delayed' && (
                          <button className="btn-primary text-xs px-3 py-1">重新执行</button>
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
    </div>
  );
}
