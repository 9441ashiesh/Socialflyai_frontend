"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", href: "/dashboard", icon: null }, // Active
    { label: "AI Studio", href: "/dashboard/ai-studio", icon: null },
    { label: "Calendar", href: "/dashboard/calendar", icon: null },
    { label: "Inbox", href: "/dashboard/inbox", icon: null },
    { label: "Inspiration", href: "/dashboard/inspiration", icon: null },
    { label: "Media Library", href: "/dashboard/media-library", icon: null },
    { label: "Analytics", href: "/dashboard/analytics", icon: null },
  ];

  return (
    <div className="min-h-screen bg-background text-white flex font-sans">
      {/* Sidebar */}
      <aside className="w-[280px] bg-background border-r border-[#1a1a1a] flex flex-col p-6 sticky top-0 h-screen">
        {/* Logo */}
        <div className="mb-12 pl-2">
          <Image
            src="/assets/socialflyai_logo/socialflyai.svg"
            alt="Socialfly"
            width={140}
            height={32}
            priority
          />
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`py-3 px-4 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="mt-auto bg-[#0A2616] rounded-xl p-3 flex items-center gap-3 border border-[#1a1a1a]">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 overflow-hidden relative">
             <Image 
               src="/assets/onboarding/creator.svg" // Placeholder avatar if no user image
               alt="User"
               fill
               className="object-cover p-1"
             />
          </div>
          <div>
            <div className="text-sm font-bold text-primary">Kushal bysani</div>
            <div className="text-[10px] text-gray-400">Workspace Admin</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-20 border-b border-[#1a1a1a] flex items-center justify-between px-8 bg-background sticky top-0 z-20">
          <div className="flex items-center gap-12">
            <h1 className="text-xl font-medium text-white">Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
             {/* Workspace Selector */}
             <div className="bg-[#0A2616] px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer border border-[#1a1a1a] hover:border-primary/30 transition-colors">
                <span className="text-sm font-medium text-primary">Athyuthama</span>
                <Image src="/assets/dashboard/arrow.svg" alt="Down" width={10} height={10} className="opacity-70" />
             </div>

             {/* Search */}
             <div className="bg-[#111] px-4 py-2 rounded-lg flex items-center gap-3 border border-[#1a1a1a] w-[300px]">
                <Image src="/assets/dashboard/search.svg" alt="Search" width={14} height={14} className="opacity-50" />
                <input 
                  type="text" 
                  placeholder="Search something" 
                  className="bg-transparent border-none outline-none text-sm text-white placeholder:text-gray-600 w-full"
                />
             </div>

             {/* Notifications */}
             <div className="w-10 h-10 rounded-full bg-[#111] flex items-center justify-center border border-[#1a1a1a] relative cursor-pointer hover:bg-[#1a1a1a]">
                <Image src="/assets/dashboard/notifications.svg" alt="Bell" width={16} height={16} />
                <div className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-[#111]">
                   <span className="absolute -top-1 -right-1 flex h-2 w-2">
                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                     <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                   </span>
                </div>
                {/* Badge Number */}
                <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-600 rounded-full flex items-center justify-center text-[8px] font-bold text-white border border-[#111]">3</div>
             </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
