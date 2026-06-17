import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ChevronDown, Factory } from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { MODULES } from '@/config/modules';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { sidebarCollapsed, toggleSidebar } = useAppStore();
  const currentBase = '/' + location.pathname.split('/')[1];
  const [expandedMenus, setExpandedMenus] = useState<string[]>([currentBase]);

  const toggleExpand = (modulePath: string, defaultPath?: string) => {
    if (!expandedMenus.includes(modulePath)) {
      setExpandedMenus((prev) => [...prev, modulePath]);
    } else {
      setExpandedMenus((prev) => prev.filter((p) => p !== modulePath));
    }
    if (defaultPath && location.pathname !== defaultPath) {
      navigate(defaultPath);
    }
  };

  const isChildActive = (children: { path: string }[]) => {
    return children.some((c) => location.pathname === c.path);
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
        {MODULES.map((mod) => {
          const Icon = mod.icon;
          const isBaseActive = currentBase === mod.path;
          const hasChildren = mod.children && mod.children.length > 1;
          const childActive = hasChildren ? isChildActive(mod.children) : false;
          const isActive = isBaseActive || childActive;
          const isExpanded = expandedMenus.includes(mod.path);
          const singleChild = mod.children[0];

          if (!hasChildren) {
            return (
              <Link
                key={mod.path}
                to={singleChild?.path ?? mod.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-flame-600/15 text-flame-400 border border-flame-500/20'
                    : 'text-steel-400 hover:text-steel-200 hover:bg-steel-800/50 border border-transparent'
                }`}
                title={sidebarCollapsed ? mod.label : undefined}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    isActive
                      ? 'text-flame-400'
                      : 'text-steel-500 group-hover:text-steel-300'
                  }`}
                />
                {!sidebarCollapsed && (
                  <span className="whitespace-nowrap">{mod.label}</span>
                )}
              </Link>
            );
          }

          return (
            <div key={mod.path}>
              <button
                onClick={() => toggleExpand(mod.path, mod.defaultPath)}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-flame-600/10 text-flame-400 border border-flame-500/15'
                    : 'text-steel-400 hover:text-steel-200 hover:bg-steel-800/50 border border-transparent'
                }`}
                title={sidebarCollapsed ? mod.label : undefined}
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
                    <span className="whitespace-nowrap">{mod.label}</span>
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

              {!sidebarCollapsed && isExpanded && (
                <div className="mt-1 mb-2 ml-4 space-y-0.5 border-l border-steel-700/50 pl-3">
                  {mod.children.map((child) => {
                    const childIsActive = location.pathname === child.path;
                    return (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={`block px-3 py-2 rounded-md text-xs font-medium transition-all duration-200 ${
                          childIsActive
                            ? 'text-flame-400 bg-flame-500/10 border-l-2 border-flame-500 -ml-[13px] pl-3.5'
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
