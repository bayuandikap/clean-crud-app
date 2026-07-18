'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, LayoutDashboard, Settings, Users, BarChart3, Menu, X } from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Activity Scheduler', href: '/admin/activities', icon: Calendar },
  { name: 'Analytics (Future)', href: '#', icon: BarChart3 },
  { name: 'Users (Future)', href: '#', icon: Users },
  { name: 'Settings', href: '#', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Helper function to handle mobile navigation clicks
  const handleToggle = () => setIsOpen(!isOpen);
  const handleClose = () => setIsOpen(false);

  return (
    <>
      {/* 1. Mobile Top Header Bar */}
      <div className="fixed top-0 left-0 right-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 md:hidden">
        <div className="flex items-center gap-2 font-semibold text-indigo-600">
          <Calendar className="h-5 w-5" />
          <span>CoreAdmin</span>
        </div>
        <button
          onClick={handleToggle}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* 2. Mobile Background Overlay (Clicking this dims the screen and auto-closes) */}
      {isOpen && (
        <div
          onClick={handleClose}
          className="fixed inset-0 z-20 bg-gray-900/40 backdrop-blur-sm md:hidden"
        />
      )}

      {/* 3. The Sidebar Menu Wrapper */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r bg-white px-4 py-6 transition-transform duration-300 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Close button inside sidebar for mobile accessibility */}
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2 font-semibold text-indigo-600 text-lg tracking-tight">
            <Calendar className="h-6 w-6" />
            <span>CoreAdmin v1.0</span>
          </div>
          <button onClick={handleClose} className="rounded-md p-1 text-gray-400 hover:bg-gray-100 md:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-8 flex-1 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                // Crucial fix: handleClose fires whenever a link is selected, auto-closing the tray
                onClick={handleClose}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}