import { create } from 'zustand';
import type { PushSchedule } from '@/types';
import { mockPushSchedules } from '@/data/mock';

interface PushScheduleStore {
  schedules: PushSchedule[];
  confirmSchedule: (id: string) => void;
  executeSchedule: (id: string) => void;
  redoSchedule: (id: string) => void;
}

function formatTimestamp() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

export const usePushScheduleStore = create<PushScheduleStore>((set) => ({
  schedules: mockPushSchedules,

  confirmSchedule: (id) => {
    set((state) => ({
      schedules: state.schedules.map((s) =>
        s.id === id ? { ...s, status: 'in-progress' as const } : s
      ),
    }));
  },

  executeSchedule: (id) => {
    const actualTime = formatTimestamp();
    set((state) => ({
      schedules: state.schedules.map((s) =>
        s.id === id
          ? { ...s, status: 'completed' as const, actualTime }
          : s
      ),
    }));
  },

  redoSchedule: (id) => {
    set((state) => ({
      schedules: state.schedules.map((s) =>
        s.id === id ? { ...s, status: 'in-progress' as const, actualTime: undefined } : s
      ),
    }));
  },
}));
