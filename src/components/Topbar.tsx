import { Bell, Search, User } from 'lucide-react';

export default function Topbar() {
  return (
    <header className="h-14 bg-steel-950/80 backdrop-blur-md border-b border-steel-800/70 flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-steel-500" />
          <input
            type="text"
            placeholder="搜索功能模块..."
            className="input-field pl-9 w-64"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-lg hover:bg-steel-800/50 text-steel-400 hover:text-steel-200 transition-all duration-200">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-flame-500 rounded-full" />
        </button>
        <div className="h-6 w-px bg-steel-700" />
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-steel-700 flex items-center justify-center">
            <User className="w-4 h-4 text-steel-300" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-steel-200 leading-tight">张主任</p>
            <p className="text-xs text-steel-500 leading-tight">车间主任</p>
          </div>
        </div>
      </div>
    </header>
  );
}
