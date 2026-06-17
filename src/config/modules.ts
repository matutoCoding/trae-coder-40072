import {
  LayoutDashboard,
  FlaskConical,
  ArrowDownToLine,
  Flame,
  Droplets,
  Wind,
  Recycle,
  CalendarClock,
  type LucideIcon,
} from 'lucide-react';

export interface ModuleChild {
  path: string;
  label: string;
}

export interface ModuleDef {
  path: string;
  label: string;
  icon: LucideIcon;
  defaultPath: string;
  children: ModuleChild[];
}

export const MODULES: ModuleDef[] = [
  {
    path: '/dashboard',
    label: '总览仪表盘',
    icon: LayoutDashboard,
    defaultPath: '/dashboard',
    children: [{ path: '/dashboard', label: '生产概览' }],
  },
  {
    path: '/coal-blending',
    label: '配煤备煤',
    icon: FlaskConical,
    defaultPath: '/coal-blending/ratio',
    children: [
      { path: '/coal-blending/ratio', label: '配煤比例方案' },
      { path: '/coal-blending/fines', label: '备煤粉碎细度' },
    ],
  },
  {
    path: '/charging-pushing',
    label: '装煤推焦',
    icon: ArrowDownToLine,
    defaultPath: '/charging-pushing/schedule',
    children: [
      { path: '/charging-pushing/record', label: '装煤量记录' },
      { path: '/charging-pushing/schedule', label: '推焦计划编排' },
    ],
  },
  {
    path: '/carbonization',
    label: '炭化炼焦',
    icon: Flame,
    defaultPath: '/carbonization/time-control',
    children: [
      { path: '/carbonization/temperature', label: '炭化室温度' },
      { path: '/carbonization/time-control', label: '结焦时间控制' },
    ],
  },
  {
    path: '/quenching-screening',
    label: '熄焦筛焦',
    icon: Droplets,
    defaultPath: '/quenching-screening/grading',
    children: [
      { path: '/quenching-screening/wet-quench', label: '湿法熄焦' },
      { path: '/quenching-screening/grading', label: '焦炭筛分分级' },
    ],
  },
  {
    path: '/gas-purification',
    label: '煤气净化',
    icon: Wind,
    defaultPath: '/gas-purification/separation',
    children: [
      { path: '/gas-purification/raw-gas', label: '荒煤气导出' },
      { path: '/gas-purification/separation', label: '焦油氨水分离' },
    ],
  },
  {
    path: '/byproduct',
    label: '副产回收',
    icon: Recycle,
    defaultPath: '/byproduct/ammonium-sulfate',
    children: [{ path: '/byproduct/ammonium-sulfate', label: '硫铵回收' }],
  },
  {
    path: '/scheduling',
    label: '生产调度',
    icon: CalendarClock,
    defaultPath: '/scheduling/oven-cycle',
    children: [{ path: '/scheduling/oven-cycle', label: '焦炉作业循环' }],
  },
];

export function resolveBreadcrumb(pathname: string) {
  for (const mod of MODULES) {
    if (pathname === mod.path || pathname.startsWith(mod.path + '/')) {
      const child =
        mod.children.find((c) => c.path === pathname) ||
        mod.children.find((c) => c.path === mod.defaultPath) ||
        mod.children[0];
      return {
        module: { path: mod.path, label: mod.label, icon: mod.icon },
        page: child ? { path: child.path, label: child.label } : undefined,
      };
    }
  }
  return null;
}
