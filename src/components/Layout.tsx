import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useAppStore } from '@/store/useAppStore';

export default function Layout() {
  const { sidebarCollapsed } = useAppStore();

  return (
    <div className="min-h-screen bg-steel-950 flex">
      <Sidebar />
      <div className={`flex-1 min-h-screen flex flex-col transition-all duration-300 ${
        sidebarCollapsed ? 'ml-[68px]' : 'ml-[220px]'
      }`}>
        <Topbar />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
