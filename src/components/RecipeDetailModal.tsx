import { X, PieChart as PieIcon, History, Clock, FileText } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import {
  useCoalBlendingStore,
  type RecipeVersionRecord,
} from '@/store/useCoalBlendingStore';
import type { CoalBlendRecipe } from '@/types';

const COLORS = ['#f97316', '#fb923c', '#fdba74', '#fed7aa', '#ffedd5'];

const statusBadge: Record<CoalBlendRecipe['status'], string> = {
  active: 'badge-success',
  draft: 'badge-warning',
  archived: 'badge-neutral',
};
const statusLabel: Record<CoalBlendRecipe['status'], string> = {
  active: '使用中',
  draft: '草稿',
  archived: '已归档',
};

const actionBadge: Record<RecipeVersionRecord['action'], string> = {
  created: 'badge-info',
  'status-changed': 'badge-warning',
  'ratio-updated': 'badge-success',
};
const actionLabel: Record<RecipeVersionRecord['action'], string> = {
  created: '创建',
  'status-changed': '状态变更',
  'ratio-updated': '配比调整',
};

interface Props {
  recipeId: string;
  onClose: () => void;
}

export default function RecipeDetailModal({ recipeId, onClose }: Props) {
  const recipes = useCoalBlendingStore((s) => s.recipes);
  const setRecipeStatus = useCoalBlendingStore((s) => s.setRecipeStatus);
  const getVersions = useCoalBlendingStore((s) => s.getVersions);
  const recipe = recipes.find((r) => r.id === recipeId);
  const versions = recipe ? getVersions(recipe.id) : [];

  if (!recipe) return null;

  const totalRatio = recipe.coalTypes.reduce((s, c) => s + c.ratio, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-steel-900 border border-steel-700 rounded-xl w-full max-w-3xl max-h-[85vh] shadow-2xl overflow-hidden flex flex-col">
        <div className="flex items-start justify-between px-6 py-4 border-b border-steel-700/60 shrink-0">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-steel-50">
                {recipe.name}
              </h2>
              <span className={statusBadge[recipe.status]}>
                {statusLabel[recipe.status]}
              </span>
            </div>
            <p className="text-xs text-steel-500 mt-1 font-mono flex items-center gap-1.5">
              <Clock className="w-3 h-3" />
              创建于 {recipe.createdAt} · ID {recipe.id}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-steel-800 text-steel-400 hover:text-steel-200 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-5 gap-4">
            <div className="col-span-2 card !p-4 bg-steel-800/40 border-steel-700/50">
              <h3 className="text-sm font-semibold text-steel-200 mb-3 flex items-center gap-1.5">
                <PieIcon className="w-4 h-4 text-flame-400" />
                煤种占比
              </h3>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={recipe.coalTypes}
                      dataKey="ratio"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={32}
                      outerRadius={60}
                      paddingAngle={2}
                      label={({ ratio }) => `${ratio}%`}
                      labelLine={false}
                    >
                      {recipe.coalTypes.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number, name: string) => [
                        `${value}% (合计 ${totalRatio}%)`,
                        name,
                      ]}
                      contentStyle={{
                        background: '#2a303b',
                        border: '1px solid #424c5a',
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 space-y-1">
                {recipe.coalTypes.map((ct, i) => (
                  <div
                    key={ct.name}
                    className="flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-sm"
                        style={{ background: COLORS[i % COLORS.length] }}
                      />
                      <span className="text-steel-300">{ct.name}</span>
                    </div>
                    <span className="font-mono text-steel-200">{ct.ratio}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-3 space-y-3">
              <div className="card !p-4 bg-steel-800/40 border-steel-700/50">
                <h3 className="text-sm font-semibold text-steel-200 mb-3 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-blue-400" />
                  煤质参数
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-steel-900/60 rounded-lg p-3 text-center border border-steel-700/30">
                    <p className="text-[11px] text-steel-500 uppercase tracking-wider mb-1">
                      挥发分 V
                    </p>
                    <p className="font-mono text-xl font-bold text-flame-400">
                      {recipe.volatility}
                      <span className="text-xs ml-0.5 text-steel-500">%</span>
                    </p>
                  </div>
                  <div className="bg-steel-900/60 rounded-lg p-3 text-center border border-steel-700/30">
                    <p className="text-[11px] text-steel-500 uppercase tracking-wider mb-1">
                      灰分 A
                    </p>
                    <p className="font-mono text-xl font-bold text-blue-400">
                      {recipe.ash}
                      <span className="text-xs ml-0.5 text-steel-500">%</span>
                    </p>
                  </div>
                  <div className="bg-steel-900/60 rounded-lg p-3 text-center border border-steel-700/30">
                    <p className="text-[11px] text-steel-500 uppercase tracking-wider mb-1">
                      硫分 S
                    </p>
                    <p className="font-mono text-xl font-bold text-emerald-400">
                      {recipe.sulfur}
                      <span className="text-xs ml-0.5 text-steel-500">%</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="card !p-4 bg-steel-800/40 border-steel-700/50">
                <h3 className="text-sm font-semibold text-steel-200 mb-3">
                  快捷状态变更
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(['active', 'draft', 'archived'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setRecipeStatus(recipe.id, s)}
                      disabled={recipe.status === s}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        recipe.status === s
                          ? 'bg-steel-700/60 text-steel-400 cursor-not-allowed'
                          : 'bg-steel-700 hover:bg-steel-600 text-steel-200'
                      }`}
                    >
                      设为{statusLabel[s]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="card !p-4 bg-steel-800/40 border-steel-700/50">
            <h3 className="text-sm font-semibold text-steel-200 mb-3 flex items-center gap-1.5">
              <History className="w-4 h-4 text-purple-400" />
              版本/状态 变更记录
              <span className="ml-auto text-xs font-normal text-steel-500">
                共 {versions.length} 条
              </span>
            </h3>
            <div className="relative pl-5 space-y-3">
              <div className="absolute left-1.5 top-1 bottom-1 w-px bg-steel-700/60" />
              {versions.length === 0 && (
                <p className="text-xs text-steel-500">暂无变更记录</p>
              )}
              {versions.map((v) => (
                <div key={v.id} className="relative">
                  <span
                    className={`absolute -left-[22px] top-1 w-3 h-3 rounded-full border-2 border-steel-900 ${
                      v.action === 'created'
                        ? 'bg-blue-500'
                        : v.action === 'status-changed'
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                  />
                  <div className="bg-steel-900/60 rounded-lg p-3 border border-steel-700/30">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className={actionBadge[v.action]}>
                          {actionLabel[v.action]}
                        </span>
                        <span className="text-xs text-steel-200">{v.note}</span>
                      </div>
                      <span className="text-[11px] text-steel-500 font-mono whitespace-nowrap">
                        {v.timestamp}
                      </span>
                    </div>
                    <p className="text-[11px] text-steel-500">操作人：{v.operator}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-3 border-t border-steel-700/60 shrink-0 flex items-center justify-end gap-3">
          <button onClick={onClose} className="btn-secondary text-xs">
            关闭详情
          </button>
        </div>
      </div>
    </div>
  );
}
