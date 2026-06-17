import { create } from 'zustand';
import type { CoalBlendRecipe } from '@/types';
import { mockCoalBlendRecipes } from '@/data/mock';

interface CoalBlendingStore {
  recipes: CoalBlendRecipe[];
  addRecipe: (recipe: Omit<CoalBlendRecipe, 'id' | 'createdAt' | 'status'> & { status?: CoalBlendRecipe['status'] }) => void;
  updateRecipe: (id: string, recipe: Partial<CoalBlendRecipe>) => void;
  deleteRecipe: (id: string) => void;
  setActiveRecipe: (id: string) => void;
}

const COAL_TYPES = ['焦煤', '肥煤', '1/3焦煤', '瘦煤', '气煤'];

function calculateCoalProps(coalTypes: { name: string; ratio: number }[]): { volatility: number; ash: number; sulfur: number } {
  const baseProps: Record<string, { volatility: number; ash: number; sulfur: number }> = {
    '焦煤': { volatility: 22, ash: 9.5, sulfur: 0.6 },
    '肥煤': { volatility: 32, ash: 10, sulfur: 0.7 },
    '1/3焦煤': { volatility: 28, ash: 10.5, sulfur: 0.5 },
    '瘦煤': { volatility: 15, ash: 11, sulfur: 0.8 },
    '气煤': { volatility: 38, ash: 11.5, sulfur: 0.4 },
  };

  let totalV = 0, totalA = 0, totalS = 0;
  coalTypes.forEach((ct) => {
    const base = baseProps[ct.name] || { volatility: 25, ash: 10, sulfur: 0.6 };
    totalV += base.volatility * ct.ratio / 100;
    totalA += base.ash * ct.ratio / 100;
    totalS += base.sulfur * ct.ratio / 100;
  });

  return {
    volatility: Number(totalV.toFixed(1)),
    ash: Number(totalA.toFixed(1)),
    sulfur: Number(totalS.toFixed(2)),
  };
}

export const useCoalBlendingStore = create<CoalBlendingStore>((set) => ({
  recipes: mockCoalBlendRecipes,

  addRecipe: (recipe) => {
    const { volatility, ash, sulfur } = calculateCoalProps(recipe.coalTypes);
    const newRecipe: CoalBlendRecipe = {
      ...recipe,
      id: String(Date.now()),
      createdAt: new Date().toISOString().split('T')[0],
      status: recipe.status || 'active',
      volatility,
      ash,
      sulfur,
    };
    set((state) => ({ recipes: [newRecipe, ...state.recipes] }));
  },

  updateRecipe: (id, recipe) => {
    set((state) => ({
      recipes: state.recipes.map((r) =>
        r.id === id ? { ...r, ...recipe } : r
      ),
    }));
  },

  deleteRecipe: (id) => {
    set((state) => ({
      recipes: state.recipes.filter((r) => r.id !== id),
    }));
  },

  setActiveRecipe: (id) => {
    set((state) => ({
      recipes: state.recipes.map((r) =>
        r.id === id
          ? { ...r, status: 'active' as const }
          : r.status === 'active'
          ? { ...r, status: 'draft' as const }
          : r
      ),
    }));
  },
}));

export { COAL_TYPES, calculateCoalProps };
