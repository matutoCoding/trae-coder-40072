import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FlaskConical,
  ArrowDownToLine,
  Flame,
  Droplets,
  Wind,
  Recycle,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Factory,
} from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';

interface NavChild {
  path: string;
  label: string;
}

interface NavItem {
  path: string;
  label: string;
  icon: typeof LayoutDashboard;
  children?: NavChild[];
  defaultPath?: string;
}

const navItems: NavItem[] = [
  { path: '/dashboard', label: '总览仪表盘', icon: LayoutDashboard },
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
    children: [
      { path: '/byproduct/ammonium-sulfate', label: '硫铵回收' },
    ],
  },
  {
    path: '/scheduling',
    label: '生产调度',
    icon: CalendarClock,
    defaultPath: '/scheduling/oven-cycle',
    children: [
      { path: '/scheduling/oven-cycle', label: '焦炉作业循环' },
    ],
  },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { sidebarCollapsed, toggleSidebar } = useAppStore();
  const currentBase = '/' + location.pathname.split('/')[1];
  const [expandedMenus, setExpandedMenus] = useState<string[]>([
    currentBase,
  ]);

  const toggleExpand = (item: NavItem) => {
    if (!expandedMenus.includes(item.path)) {
      setExpandedMenus((prev) => [...prev, item.path]);
      if (item.defaultPath && location.pathname !== item.defaultPath) {
        navigate(item.defaultPath);
      }
    } else {
      setExpandedMenus((prev) => prev.filter((p) => p !== item.path));
    }
  };

  const isChildActive = (item: NavItem) => {
    return item.children?.some((c) => location.pathname === c.path);
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-steel-950 border-r border-steel-800/70 flex flex-col z-50 transition-all duration-300 ${
        sidebarCollapsed ? 'w-[68px]' : 'w-[220px]'
      }`}
    >
      <div className="flex items-center gap-3 px-4 h-16 border-b border-steel-800/70 shrink-0">
        <div className="w-9 h-9 rounded-lg bg-flame-600 flex items-center justify-center shrink-0">
          <Factory className="w-5 h-5 text-white" />
        </div>
        {!sidebarCollapsed && (
          <div className="overflow-hidden">
            <h1 className="text-sm font-bold text-steel-50 leading-tight whitespace-nowrap">
              焦化厂管理后台
            </h1>
            <p className="text-[10px] text-steel-500 leading-tight">
              炼焦炉生产管理系统
            </p>
          </div>
        )}
      </div>

      <nav className="flex-1 py-2 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isBaseActive = currentBase === item.path;
          const hasChildren = item.children && item.children.length > 0;
          const isExpanded = expandedMenus.includes(item.path);
          const childActive = isChildActive(item);
          const isActive = isBaseActive || childActive;

          if (!hasChildren) {
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-flame-600/15 text-flame-400 border border-flame-500/20'
                    : 'text-steel-400 hover:text-steel-200 hover:bg-steel-800/50 border border-transparent'
                }`}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    isActive
                      ? 'text-flame-400'
                      : 'text-steel-500 group-hover:text-steel-300'
                  }`}
                />
                {!sidebarCollapsed && (
                  <span className="whitespace-nowrap">{item.label}</span>
                )}
              </Link>
            );
          }

          return (
            <div key={item.path}>
              <button
                onClick={() => toggleExpand(item)}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-flame-600/10 text-flame-400 border border-flame-500/15'
                    : 'text-steel-400 hover:text-steel-200 hover:bg-steel-800/50 border border-transparent'
                }`}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isActive
                        ? 'text-flame-400'
                        : 'text-steel-500 group-hover:text-steel-300'
                    }`}
                  />
                  {!sidebarCollapsed && (
                    <span className="whitespace-nowrap">{item.label}</span>
                  )}
                </div>
                {!sidebarCollapsed && (
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </button>

              {!sidebarCollapsed && isExpanded && item.children && (
                <div className="mt-1 mb-2 ml-4 space-y-0.5 border-l border-steel-700/50 pl-3">
                  {item.children.map((child) => {
                    const childIsActive = location.pathname === child.path;
                    return (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={`block px-3 py-2 rounded-md text-xs font-medium transition-all duration-200 ${
                          childIsActive
                            ? 'text-flame-400 bg-flame-500/10'
                            : 'text-steel-500 hover:text-steel-300 hover:bg-steel-800/30'
                        }`}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <button
        onClick={toggleSidebar}
        className="flex items-center justify-center h-10 border-t border-steel-800/70 text-steel-500 hover:text-steel-300 hover:bg-steel-800/50 transition-all duration-200"
      >
        {sidebarCollapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>
    </aside>
  );
}
