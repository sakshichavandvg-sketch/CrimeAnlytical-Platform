"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Map,
  Network,
  Users,
  Target,
  Brain,
  FileText,
  Settings,
  Shield,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Radio,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  {
    section: "OVERVIEW",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    section: "INTELLIGENCE",
    items: [
      { name: "Geospatial Intel", href: "/geospatial", icon: Map },
      { name: "Crime Hotspots", href: "/hotspots", icon: Target },
      { name: "Network Analysis", href: "/networks", icon: Network },
      { name: "Offender Tracking", href: "/offenders", icon: Users },
    ],
  },
  {
    section: "ANALYTICS",
    items: [
      { name: "Predictions & Risk", href: "/predictions", icon: Brain },
      { name: "Anomaly Detection", href: "/anomalies", icon: AlertTriangle },
    ],
  },
  {
    section: "OPERATIONS",
    items: [
      { name: "Intel Reports", href: "/reports", icon: FileText },
      { name: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 bottom-0 z-50 flex flex-col border-r border-border/50 bg-sidebar-background transition-all duration-300",
        collapsed ? "w-[68px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-border/50">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/20 shrink-0">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <h1 className="text-sm font-bold tracking-wide gradient-text">
              CrimeVision AI
            </h1>
            <p className="text-[10px] text-muted-foreground tracking-wider uppercase">
              Karnataka Police Intel
            </p>
          </div>
        )}
      </div>

      {/* Live indicator */}
      {!collapsed && (
        <div className="mx-4 mt-4 mb-2 flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
          <span className="text-[11px] font-medium text-emerald-400 tracking-wide">SYSTEM ACTIVE</span>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {navigation.map((group) => (
          <div key={group.section} className="mb-4">
            {!collapsed && (
              <h3 className="px-3 mb-2 text-[10px] font-semibold tracking-[0.15em] text-muted-foreground/60 uppercase">
                {group.section}
              </h3>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-200 group relative",
                      isActive
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )}
                    title={collapsed ? item.name : undefined}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-primary rounded-r-full" />
                    )}
                    <item.icon
                      className={cn(
                        "shrink-0 transition-colors",
                        collapsed ? "w-5 h-5" : "w-4 h-4",
                        isActive ? "text-primary" : "text-muted-foreground group-hover:text-accent-foreground"
                      )}
                    />
                    {!collapsed && <span>{item.name}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center mx-2 mb-4 py-2.5 rounded-lg border border-border/50 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <>
            <ChevronLeft className="w-4 h-4 mr-2" />
            <span className="text-[12px] font-medium">Collapse</span>
          </>
        )}
      </button>
    </aside>
  );
}
