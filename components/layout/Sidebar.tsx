"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Music2,
  History,
  Users,
  ListMusic,
  Calendar,
  TrendingUp,
  Settings,
  Radio,
  LogOut,
} from "lucide-react";

const NAV_SECTIONS = [
  {
    label: "MAIN",
    items: [
      { href: "/", label: "Dashboard", icon: LayoutDashboard },
      { href: "/now-playing", label: "Now Playing", icon: Radio },
      { href: "/history", label: "History", icon: History },
    ],
  },
  {
    label: "ANALYTICS",
    items: [
      { href: "/top-artists", label: "Top Artists", icon: Users },
      { href: "/top-tracks", label: "Top Tracks", icon: ListMusic },
      { href: "/heatmap", label: "Heatmap", icon: Calendar },
      { href: "/trends", label: "Trends", icon: TrendingUp },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      { href: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <aside className="w-[200px] flex-shrink-0 bg-[hsl(220,15%,5%)] border-r border-border flex flex-col h-screen sticky top-0">

      {/* Logo */}
      <div className="px-4 py-5 border-b border-border">
        <div className="flex items-center gap-2 mb-1">
          <Music2 size={14} className="text-accent" />
          <span className="font-display text-sm font-bold text-accent tracking-[3px]">
            UNC
          </span>
        </div>
        <p className="text-[9px] text-text-muted tracking-[1.5px] pl-[22px]">
          UNA NECESIDAD CUH
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 overflow-y-auto">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="mb-2">
            <p className="text-[9px] text-[hsl(220,10%,22%)] tracking-[2px] px-4 py-2">
              {section.label}
            </p>
            {section.items.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2.5 text-[11px] tracking-wide transition-all duration-150 border-l-2",
                    isActive
                      ? "text-accent border-accent bg-accent/5"
                      : "text-text-muted border-transparent hover:text-text-secondary hover:border-border hover:bg-surface"
                  )}
                >
                  <Icon size={13} className="flex-shrink-0" />
                  {label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-4 py-4 border-t border-border space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-slow" />
          <span className="text-[9px] text-text-muted tracking-wide">
            Last.fm connected
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-[10px] text-text-muted font-mono hover:text-danger transition-colors w-full"
        >
          <LogOut size={11} />
          Logout
        </button>
      </div>
    </aside>
  );
}
