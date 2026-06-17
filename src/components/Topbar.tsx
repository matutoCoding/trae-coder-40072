import { useLocation } from 'react-router-dom';
import { Bell, Search, User, ChevronRight } from 'lucide-react';
import { resolveBreadcrumb } from '@/config/modules';

export default function Topbar() {
  const location = useLocation();
  const crumb = resolveBreadcrumb(location.pathname);

  return (
    <header className="bg-steel-950/85 backdrop-blur-md border-b border-steel-800/70 sticky top-0 z-40">
      <div className="h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-steel-500" />
            <input
              type="text"
              placeholder="搜索功能模块..."
              className="input-field pl-9 w-56"
            />
          </div>

          {crumb && (
            <nav className="flex items-center gap-3 border-l border-steel-700/60 pl-6">
              {(() => {
                const Icon = crumb.module.icon;
                return <Icon className="w-5 h-5 text-flame-500 shrink-0" />;
              })()}
              <div className="flex items-center gap-2 text-sm">
                <span className="text-steel-400 font-medium hover:text-steel-300 cursor-default transition-colors">
                  {crumb.module.label}
                </span>
                {crumb.page && (
                  <>
                    <ChevronRight className="w-4 h-4 text-steel-600" />
                    <span className="text-steel-50 font-semibold tracking-wide">
                      {crumb.page.label}
                    </span>
                  </>
                )}
              </div>
            </nav>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-lg hover:bg-steel-800/60 text-steel-400 hover:text-steel-200 transition-all duration-200">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-flame-500 rounded-full ring-2 ring-steel-950" />
          </button>
          <div className="h-6 w-px bg-steel-700" />
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-flame-600 to-coke-500 flex items-center justify-center text-xs font-bold text-white">
              张
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-steel-200 leading-tight">
                张主任
              </p>
              <p className="text-xs text-steel-500 leading-tight">车间主任</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
