import { useState } from 'react';
import { X } from 'lucide-react';
import { useCoalBlendingStore, COAL_TYPES, calculateCoalProps } from '@/store/useCoalBlendingStore';

interface Props {
  onClose: () => void;
}

export default function NewRecipeModal({ onClose }: Props) {
  const addRecipe = useCoalBlendingStore((s) => s.addRecipe);
  const [name, setName] = useState('');
  const [coalRatios, setCoalRatios] = useState<Record<string, number>>(
    COAL_TYPES.reduce((acc, name, i) => {
      acc[name] = i === 0 ? 100 : 0;
      return acc;
    }, {} as Record<string, number>)
  );
  const [status, setStatus] = useState<'active' | 'draft'>('active');

  const totalRatio = Object.values(coalRatios).reduce((s, v) => s + v, 0);
  const isValid = name.trim() !== '' && Math.abs(totalRatio - 100) < 0.01;
  const coalTypeList = Object.entries(coalRatios).map(([name, ratio]) => ({ name, ratio }));
  const { volatility, ash, sulfur } = calculateCoalProps(coalTypeList);

  const handleRatioChange = (coalName: string, value: string) => {
    const num = Number(value) || 0;
    setCoalRatios((prev) => ({ ...prev, [coalName]: Math.max(0, Math.min(100, num)) }));
  };

  const handleSubmit = () => {
    if (!isValid) return;
    addRecipe({
      name: name.trim(),
      coalTypes: coalTypeList.filter((c) => c.ratio > 0),
      status,
      volatility,
      ash,
      sulfur,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-steel-900 border border-steel-700 rounded-xl w-full max-w-lg mx-4 shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-steel-700/50">
          <h3 className="text-base font-semibold text-steel-50">新建配煤方案</h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-steel-800 text-steel-400 hover:text-steel-200 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="block text-sm text-steel-300 mb-1.5">方案名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="请输入方案名称"
              className="input-field"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm text-steel-300">煤种配比 (%)</label>
              <span
                className={`text-xs font-mono ${
                  Math.abs(totalRatio - 100) < 0.01 ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                合计: {totalRatio.toFixed(1)}% / 100%
              </span>
            </div>
            <div className="space-y-2">
              {COAL_TYPES.map((coalName) => (
                <div key={coalName} className="flex items-center gap-3">
                  <span className="text-sm text-steel-400 w-16 shrink-0">{coalName}</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={coalRatios[coalName]}
                    onChange={(e) => handleRatioChange(coalName, e.target.value)}
                    className="input-field font-mono flex-1 py-1.5"
                  />
                  <span className="text-steel-500 text-sm w-6">%</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm text-steel-300 mb-2">煤质参数（自动计算）</label>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-steel-800/50 rounded-lg p-3 text-center">
                <p className="text-xs text-steel-500 mb-1">挥发分</p>
                <p className="font-mono text-lg font-bold text-flame-400">{volatility}%</p>
              </div>
              <div className="bg-steel-800/50 rounded-lg p-3 text-center">
                <p className="text-xs text-steel-500 mb-1">灰分</p>
                <p className="font-mono text-lg font-bold text-blue-400">{ash}%</p>
              </div>
              <div className="bg-steel-800/50 rounded-lg p-3 text-center">
                <p className="text-xs text-steel-500 mb-1">硫分</p>
                <p className="font-mono text-lg font-bold text-emerald-400">{sulfur}%</p>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm text-steel-300 mb-2">状态</label>
            <div className="flex gap-3">
              <button
                onClick={() => setStatus('active')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  status === 'active'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : 'bg-steel-800 text-steel-400 border border-transparent'
                }`}
              >
                使用中
              </button>
              <button
                onClick={() => setStatus('draft')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  status === 'draft'
                    ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                    : 'bg-steel-800 text-steel-400 border border-transparent'
                }`}
              >
                草稿
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-steel-700/50">
          <button onClick={onClose} className="btn-secondary">
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isValid}
            className={`btn-primary ${
              !isValid ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            保存方案
          </button>
        </div>
      </div>
    </div>
  );
}
