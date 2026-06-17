import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PushSchedule } from '@/types';
import { mockPushSchedules } from '@/data/mock';

interface PushScheduleStore {
  schedules: PushSchedule[];
  addSchedule: (data: {
    ovenNumber: number;
    plannedTime: string;
  }) => void;
  confirmSchedule: (id: string) => void;
  executeSchedule: (id: string) => void;
  redoSchedule: (id: string) => void;
  cancelSchedule: (id: string) => void;
  removeSchedule: (id: string) => void;
}

function nowTimestamp() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

export const usePushScheduleStore = create<PushScheduleStore>()(
  persist(
    (set, get) => ({
      schedules: mockPushSchedules,

      addSchedule: ({ ovenNumber, plannedTime }) => {
        const newItem: PushSchedule = {
          id: 'ps-' + Date.now().toString(36),
          ovenNumber,
          plannedTime,
          status: 'planned',
        };
        set((state) => ({
          schedules: [newItem, ...state.schedules].sort((a, b) =>
            a.plannedTime.localeCompare(b.plannedTime)
          ),
        }));
      },

      confirmSchedule: (id) => {
        set((state) => ({
          schedules: state.schedules.map((s) =>
            s.id === id ? { ...s, status: 'in-progress' as const } : s
          ),
        }));
      },

      executeSchedule: (id) => {
        const t = nowTimestamp();
        set((state) => ({
          schedules: state.schedules.map((s) =>
            s.id === id
              ? { ...s, status: 'completed' as const, actualTime: t }
              : s
          ),
        }));
      },

      redoSchedule: (id) => {
        set((state) => ({
          schedules: state.schedules.map((s) =>
            s.id === id
              ? { ...s, status: 'in-progress' as const, actualTime: undefined }
              : s
          ),
        }));
      },

      cancelSchedule: (id) => {
        set((state) => ({
          schedules: state.schedules.map((s) =>
            s.id === id ? { ...s, status: 'delayed' as const } : s
          ),
        }));
      },

      removeSchedule: (id) => {
        set((state) => ({
          schedules: state.schedules.filter((s) => s.id !== id),
        }));
      },
    }),
    {
      name: 'coking-push-schedule-v1',
      partialize: (state) => ({ schedules: state.schedules }),
    }
  )
);
