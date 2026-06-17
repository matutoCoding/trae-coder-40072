import { Link, useLocation } from 'react-router-dom';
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
  Factory,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const navItems = [
  { path: '/dashboard', label: '总览仪表盘', icon: LayoutDashboard },
  { path: '/coal-blending', label: '配煤备煤', icon: FlaskConical },
  { path: '/charging-pushing', label: '装煤推焦', icon: ArrowDownToLine },
  { path: '/carbonization', label: '炭化炼焦', icon: Flame },
  { path: '/quenching-screening', label: '熄焦筛焦', icon: Droplets },
  { path: '/gas-purification', label: '煤气净化', icon: Wind },
  { path: '/byproduct', label: '副产回收', icon: Recycle },
  { path: '/scheduling', label: '生产调度', icon: CalendarClock },
];

export default function Sidebar() {
  const location = useLocation();
  const { sidebarCollapsed, toggleSidebar } = useAppStore();
  const currentBase = '/' + location.pathname.split('/')[1];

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
            <h1 className="text-sm font-bold text-steel-50 leading-tight whitespace-nowrap">焦化厂管理后台</h1>
            <p className="text-[10px] text-steel-500 leading-tight">炼焦炉生产管理系统</p>
          </div>
        )}
      </div>

      <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = currentBase === item.path;
          const Icon = item.icon;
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
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-flame-400' : 'text-steel-500 group-hover:text-steel-300'}`} />
              {!sidebarCollapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={toggleSidebar}
        className="flex items-center justify-center h-10 border-t border-steel-800/70 text-steel-500 hover:text-steel-300 hover:bg-steel-800/50 transition-all duration-200"
      >
        {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </aside>
  );
}
