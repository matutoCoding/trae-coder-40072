import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Timer, Activity, Layers } from 'lucide-react';
import { mockOvenCycles } from '@/data/mock';
import type { OvenCycle } from '@/types';

const STAGE_COLORS: Record<string, string> = {
  '装煤': '#3b82f6',
  '结焦': '#f97316',
  '推焦': '#22c55e',
  '检修': '#6b7280',
};

const STAGE_BADGE: Record<string, string> = {
  '装煤': 'badge-info',
  '结焦': 'badge-warning',
  '推焦': 'badge-success',
  '检修': 'badge-neutral',
};

const TOTAL_CYCLE_MIN = 24 * 60;

const ovens = mockOvenCycles.slice(0, 10);

const ganttData = ovens.map((oven) => {
  const row: Record<string, string | number> = { oven: `${oven.ovenNumber}号炉` };
  oven.stages.forEach((s) => {
    row[s.name] = s.duration;
  });
  return row;
});

const totalCycles = ovens.length;
const avgCycleTime = Math.round(
  ovens.reduce((sum, o) => sum + o.stages.reduce((a, s) => a + s.duration, 0), 0) / ovens.length
);

const stageDist = ovens.reduce<Record<string, number>>((acc, o) => {
  acc[o.currentStage] = (acc[o.currentStage] || 0) + 1;
  return acc;
}, {});

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: Record<string, string | number> }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-steel-800 border border-steel-700 rounded-lg px-3 py-2 text-xs">
      <div className="text-steel-200 font-medium mb-1">{label}</div>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: STAGE_COLORS[p.name] }} />
          <span className="text-steel-400">{p.name}:</span>
          <span className="text-steel-100 font-mono">{p.value}min</span>
        </div>
      ))}
    </div>
  );
}

export default function OvenCyclePage() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">焦炉作业循环</h1>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-5">
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-blue-500/15 flex items-center justify-center">
            <Layers size={22} className="text-blue-400" />
          </div>
          <div>
            <div className="text-xs text-steel-400">总循环数</div>
            <div className="stat-value text-blue-400">{totalCycles}</div>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-orange-500/15 flex items-center justify-center">
            <Timer size={22} className="text-orange-400" />
          </div>
          <div>
            <div className="text-xs text-steel-400">平均周期</div>
            <div className="stat-value text-orange-400">{Math.floor(avgCycleTime / 60)}h{avgCycleTime % 60}m</div>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-green-500/15 flex items-center justify-center">
            <Activity size={22} className="text-green-400" />
          </div>
          <div>
            <div className="text-xs text-steel-400">当前阶段分布</div>
            <div className="flex gap-2 mt-1">
              {Object.entries(stageDist).map(([stage, count]) => (
                <span key={stage} className={STAGE_BADGE[stage]}>{stage} {count}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card mb-5">
        <h2 className="section-title mb-4">作业循环甘特图</h2>
        <div className="h-[420px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ganttData} layout="vertical" margin={{ left: 60, right: 20, top: 5, bottom: 5 }}>
              <XAxis type="number" tick={{ fill: '#8b95a5', fontSize: 11 }} unit="min" />
              <YAxis type="category" dataKey="oven" tick={{ fill: '#c9d1d9', fontSize: 12 }} width={55} />
              <Tooltip content={<CustomTooltip />} />
              {Object.entries(STAGE_COLORS).map(([name, color]) => (
                <Bar key={name} dataKey={name} stackId="cycle" fill={color} radius={name === '检修' ? [0, 4, 4, 0] : undefined}>
                  {name === '装煤' && ganttData.map((_, i) => (
                    <Cell key={i} fill={color} />
                  ))}
                </Bar>
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title mb-4">炉孔状态明细</h2>
        <div className="space-y-2">
          {ovens.map((oven) => (
            <div key={oven.ovenNumber} className="flex items-center gap-4 px-3 py-2 rounded-lg bg-steel-800/50">
              <span className="text-sm font-medium text-steel-100 w-16 shrink-0">{oven.ovenNumber}号炉</span>
              <span className={STAGE_BADGE[oven.currentStage]}>{oven.currentStage}</span>
              <div className="flex-1 h-2 bg-steel-700 rounded-full overflow-hidden flex">
                {oven.stages.map((stage, idx) => {
                  const pct = (stage.duration / TOTAL_CYCLE_MIN) * 100;
                  return (
                    <div
                      key={idx}
                      className="h-full"
                      style={{ width: `${pct}%`, backgroundColor: STAGE_COLORS[stage.name] }}
                    />
                  );
                })}
              </div>
              <span className="text-xs font-mono text-steel-400 w-10 text-right">{oven.progress}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card mt-5">
        <h2 className="section-title mb-3">阶段图例</h2>
        <div className="flex gap-6">
          {Object.entries(STAGE_COLORS).map(([name, color]) => (
            <div key={name} className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
              <span className="text-sm text-steel-300">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
