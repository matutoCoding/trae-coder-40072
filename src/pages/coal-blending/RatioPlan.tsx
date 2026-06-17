import { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip } from 'recharts';
import { Plus } from 'lucide-react';
import { useCoalBlendingStore } from '@/store/useCoalBlendingStore';
import NewRecipeModal from '@/components/NewRecipeModal';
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
  const setActive = useCoalBlendingStore((s) => s.setActiveRecipe);
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <div className="page-header flex items-center justify-between">
        <div>
          <h1 className="page-title">配煤比例方案</h1>
          <p className="page-desc">管理和维护配煤比例配方方案</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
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
            </tr>
          </thead>
          <tbody>
            {recipes.map((recipe) => (
              <tr key={recipe.id}>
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
                        formatter={(value: number, name: string) => [`${value}%`, name]}
                        contentStyle={{
                          background: '#2a303b',
                          border: '1px solid #424c5a',
                          borderRadius: 8,
                          fontSize: 12,
                        }}
                      />
                    </PieChart>
                    <div className="flex flex-wrap gap-1.5">
                      {recipe.coalTypes.map((ct, i) => (
                        <span
                          key={ct.name}
                          className="text-xs px-1.5 py-0.5 rounded"
                          style={{ background: `${COLORS[i % COLORS.length]}20`, color: COLORS[i % COLORS.length] }}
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
                <td className="text-xs text-steel-400 font-mono">{recipe.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && <NewRecipeModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
