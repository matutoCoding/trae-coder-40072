import { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip } from 'recharts';
import { Plus, Eye, Trash2 } from 'lucide-react';
import { useCoalBlendingStore } from '@/store/useCoalBlendingStore';
import NewRecipeModal from '@/components/NewRecipeModal';
import RecipeDetailModal from '@/components/RecipeDetailModal';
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

export default function RatioPlan() {
  const recipes = useCoalBlendingStore((s) => s.recipes);
  const deleteRecipe = useCoalBlendingStore((s) => s.deleteRecipe);
  const [showNew, setShowNew] = useState(false);
  const [detailId, setDetailId] = useState<string | null>(null);

  return (
    <div>
      <div className="page-header flex items-center justify-between">
        <div>
          <h1 className="page-title">配煤比例方案</h1>
          <p className="page-desc">
            管理和维护配煤比例配方方案 · 共 {recipes.length} 套
          </p>
        </div>
        <button
          onClick={() => setShowNew(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          新建方案
        </button>
      </div>

      <div className="overflow-x-auto card">
        <table className="data-table">
          <thead>
            <tr>
              <th>方案名称</th>
              <th>煤种配比</th>
              <th>挥发分 %</th>
              <th>灰分 %</th>
              <th>硫分 %</th>
              <th>状态</th>
              <th>创建时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {recipes.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="text-center py-12 text-steel-500 text-sm"
                >
                  暂无配煤方案，点击右上角「新建方案」创建
                </td>
              </tr>
            )}
            {recipes.map((recipe) => (
              <tr key={recipe.id} className="group">
                <td className="font-medium text-steel-100">{recipe.name}</td>
                <td>
                  <div className="flex items-center gap-3">
                    <PieChart width={48} height={48}>
                      <Pie
                        data={recipe.coalTypes}
                        dataKey="ratio"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={8}
                        outerRadius={20}
                        paddingAngle={2}
                      >
                        {recipe.coalTypes.map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: number, name: string) => [
                          `${value}%`,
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
                    <div className="flex flex-wrap gap-1.5 max-w-md">
                      {recipe.coalTypes.map((ct, i) => (
                        <span
                          key={ct.name}
                          className="text-xs px-1.5 py-0.5 rounded"
                          style={{
                            background: `${COLORS[i % COLORS.length]}20`,
                            color: COLORS[i % COLORS.length],
                          }}
                        >
                          {ct.name} {ct.ratio}%
                        </span>
                      ))}
                    </div>
                  </div>
                </td>
                <td className="font-mono">{recipe.volatility}</td>
                <td className="font-mono">{recipe.ash}</td>
                <td className="font-mono">{recipe.sulfur}</td>
                <td>
                  <span className={statusBadge[recipe.status]}>
                    {statusLabel[recipe.status]}
                  </span>
                </td>
                <td className="text-xs text-steel-400 font-mono">
                  {recipe.createdAt}
                </td>
                <td>
                  <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => setDetailId(recipe.id)}
                      title="查看详情与版本记录"
                      className="p-1.5 rounded-md text-steel-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`确定删除方案「${recipe.name}」吗？`)) {
                          deleteRecipe(recipe.id);
                        }
                      }}
                      title="删除方案"
                      className="p-1.5 rounded-md text-steel-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showNew && <NewRecipeModal onClose={() => setShowNew(false)} />}
      {detailId && (
        <RecipeDetailModal recipeId={detailId} onClose={() => setDetailId(null)} />
      )}
    </div>
  );
}
