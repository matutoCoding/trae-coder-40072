import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CoalBlendRecipe } from '@/types';
import { mockCoalBlendRecipes } from '@/data/mock';

export interface RecipeVersionRecord {
  id: string;
  recipeId: string;
  timestamp: string;
  action: 'created' | 'status-changed' | 'ratio-updated';
  note: string;
  prev?: Record<string, unknown>;
  after?: Record<string, unknown>;
  operator: string;
}

interface CoalBlendingStore {
  recipes: CoalBlendRecipe[];
  versionHistory: RecipeVersionRecord[];
  addRecipe: (
    recipe: Omit<CoalBlendRecipe, 'id' | 'createdAt' | 'status'> & {
      status?: CoalBlendRecipe['status'];
    }
  ) => void;
  updateRecipe: (
    id: string,
    patch: Partial<CoalBlendRecipe> & { _note?: string }
  ) => void;
  deleteRecipe: (id: string) => void;
  setRecipeStatus: (
    id: string,
    status: CoalBlendRecipe['status'],
    operator?: string
  ) => void;
  getVersions: (recipeId: string) => RecipeVersionRecord[];
}

const COAL_TYPES_BASE: Record<
  string,
  { volatility: number; ash: number; sulfur: number }
> = {
  焦煤: { volatility: 22, ash: 9.5, sulfur: 0.6 },
  肥煤: { volatility: 32, ash: 10, sulfur: 0.7 },
  '1/3焦煤': { volatility: 28, ash: 10.5, sulfur: 0.5 },
  瘦煤: { volatility: 15, ash: 11, sulfur: 0.8 },
  气煤: { volatility: 38, ash: 11.5, sulfur: 0.4 },
};

function calcProps(coalTypes: { name: string; ratio: number }[]) {
  let v = 0,
    a = 0,
    s = 0;
  coalTypes.forEach((ct) => {
    const base = COAL_TYPES_BASE[ct.name] ?? {
      volatility: 25,
      ash: 10,
      sulfur: 0.6,
    };
    v += (base.volatility * ct.ratio) / 100;
    a += (base.ash * ct.ratio) / 100;
    s += (base.sulfur * ct.ratio) / 100;
  });
  return {
    volatility: Number(v.toFixed(1)),
    ash: Number(a.toFixed(1)),
    sulfur: Number(s.toFixed(2)),
  };
}

function nowISO() {
  return new Date().toLocaleString('zh-CN', { hour12: false });
}

const COAL_TYPES = ['焦煤', '肥煤', '1/3焦煤', '瘦煤', '气煤'];

export const useCoalBlendingStore = create<CoalBlendingStore>()(
  persist(
    (set, get) => ({
      recipes: mockCoalBlendRecipes,
      versionHistory: mockCoalBlendRecipes.flatMap((r) => [
        {
          id: `v-${r.id}-0`,
          recipeId: r.id,
          timestamp: r.createdAt + ' 09:00:00',
          action: 'created' as const,
          note: '初始方案创建',
          operator: '工艺科',
        },
        r.status === 'active'
          ? {
              id: `v-${r.id}-1`,
              recipeId: r.id,
              timestamp: r.createdAt + ' 10:30:00',
              action: 'status-changed' as const,
              note: '审批通过，启用方案',
              operator: '李工',
            }
          : r.status === 'archived'
          ? {
              id: `v-${r.id}-1`,
              recipeId: r.id,
              timestamp: r.createdAt + ' 14:20:00',
              action: 'status-changed' as const,
              note: '被新方案替代，归档',
              operator: '王主任',
            }
          : null,
      ]).filter(Boolean) as RecipeVersionRecord[],

      addRecipe: (recipe) => {
        const { volatility, ash, sulfur } = calcProps(recipe.coalTypes);
        const id = 'rec-' + Date.now().toString(36);
        const status = recipe.status ?? 'active';
        const createdAt = new Date().toISOString().split('T')[0];
        const newRecipe: CoalBlendRecipe = {
          id,
          name: recipe.name,
          coalTypes: recipe.coalTypes,
          volatility,
          ash,
          sulfur,
          createdAt,
          status,
        };
        const version: RecipeVersionRecord = {
          id: 'v-' + id + '-' + Date.now(),
          recipeId: id,
          timestamp: nowISO(),
          action: 'created',
          note: `新建方案，状态：${
            status === 'active' ? '使用中' : status === 'draft' ? '草稿' : '已归档'
          }`,
          after: {
            coalTypes: recipe.coalTypes,
            volatility,
            ash,
            sulfur,
          },
          operator: '当前用户',
        };
        set((state) => ({
          recipes: [newRecipe, ...state.recipes],
          versionHistory: [version, ...state.versionHistory],
        }));
      },

      updateRecipe: (id, patch) => {
        const { _note, ...rest } = patch;
        const prev = get().recipes.find((r) => r.id === id);
        if (!prev) return;
        const nextCoal = rest.coalTypes ?? prev.coalTypes;
        const props = calcProps(nextCoal);
        const updated: CoalBlendRecipe = {
          ...prev,
          ...rest,
          coalTypes: nextCoal,
          ...props,
        };
        const changed =
          JSON.stringify(prev.coalTypes) !== JSON.stringify(nextCoal);
        const versions = [...get().versionHistory];
        if (changed) {
          versions.unshift({
            id: 'v-' + id + '-' + Date.now(),
            recipeId: id,
            timestamp: nowISO(),
            action: 'ratio-updated',
            note: _note ?? '调整煤种配比',
            prev: { coalTypes: prev.coalTypes },
            after: { coalTypes: nextCoal, ...props },
            operator: '当前用户',
          });
        }
        if (rest.status && rest.status !== prev.status) {
          versions.unshift({
            id: 'v-' + id + '-s-' + Date.now(),
            recipeId: id,
            timestamp: nowISO(),
            action: 'status-changed',
            note:
              _note ??
              `状态变更：${prev.status} → ${rest.status}`,
            operator: '当前用户',
          });
        }
        set({ recipes: get().recipes.map((r) => (r.id === id ? updated : r)), versionHistory: versions });
      },

      deleteRecipe: (id) => {
        set((state) => ({
          recipes: state.recipes.filter((r) => r.id !== id),
          versionHistory: state.versionHistory.filter((v) => v.recipeId !== id),
        }));
      },

      setRecipeStatus: (id, status, operator = '当前用户') => {
        const prev = get().recipes.find((r) => r.id === id);
        if (!prev || prev.status === status) return;
        const version: RecipeVersionRecord = {
          id: 'v-' + id + '-' + Date.now(),
          recipeId: id,
          timestamp: nowISO(),
          action: 'status-changed',
          note: `状态变更：${labelStatus(prev.status)} → ${labelStatus(status)}`,
          operator,
        };
        set((state) => ({
          recipes: state.recipes.map((r) =>
            r.id === id ? { ...r, status } : r
          ),
          versionHistory: [version, ...state.versionHistory],
        }));
      },

      getVersions: (recipeId) =>
        get()
          .versionHistory.filter((v) => v.recipeId === recipeId)
          .sort((a, b) => b.timestamp.localeCompare(a.timestamp)),
    }),
    {
      name: 'coking-coal-blending-v1',
      partialize: (state) => ({
        recipes: state.recipes,
        versionHistory: state.versionHistory,
      }),
    }
  )
);

function labelStatus(s: CoalBlendRecipe['status']) {
  return s === 'active' ? '使用中' : s === 'draft' ? '草稿' : '已归档';
}

export { COAL_TYPES, calcProps };
