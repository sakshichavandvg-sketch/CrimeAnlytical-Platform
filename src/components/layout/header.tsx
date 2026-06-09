"use client";

import { useState, useEffect } from "react";
import {
  Bell,
  Search,
  User,
  Shield,
  ChevronDown,
} from "lucide-react";
import { alerts } from "@/data/alerts-and-predictions";

const roles = [
  { id: "admin", label: "State Administrator", badge: "Admin" },
  { id: "sp", label: "District SP", badge: "SP" },
  { id: "io", label: "Investigating Officer", badge: "IO" },
  { id: "constable", label: "Police Constable", badge: "PC" },
];

export default function Header() {
  const [currentTime, setCurrentTime] = useState("");
  const [currentRole, setCurrentRole] = useState(roles[0]);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadAlerts = alerts.filter(a => !a.isRead).length;

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Date().toLocaleString("en-IN", {
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-border/50 bg-background/80 backdrop-blur-xl flex items-center justify-between px-6">
      {/* Left: Search */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search crimes, suspects, FIR..."
            className="w-80 h-9 pl-10 pr-4 rounded-lg bg-secondary/50 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground bg-background px-1.5 py-0.5 rounded border border-border/50 font-mono">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right: Time, Notifications, Role, User */}
      <div className="flex items-center gap-4">
        {/* Live Time */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground font-mono">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {currentTime}
        </div>

        <div className="h-5 w-px bg-border/50" />

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg hover:bg-accent transition-colors"
          >
            <Bell className="w-4 h-4 text-muted-foreground" />
            {unreadAlerts > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                {unreadAlerts}
              </span>
            )}
          </button>

          {showNotifications && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
              <div className="absolute right-0 top-full mt-2 w-96 rounded-xl bg-card border border-border/50 shadow-2xl z-50 overflow-hidden">
                <div className="p-3 border-b border-border/50 flex items-center justify-between">
                  <h3 className="text-sm font-semibold">Alerts & Notifications</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 font-medium">
                    {unreadAlerts} unread
                  </span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {alerts.slice(0, 6).map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-3 border-b border-border/30 hover:bg-accent/50 transition-colors cursor-pointer ${
                        !alert.isRead ? "bg-primary/5" : ""
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-sm mt-0.5">
                          {alert.severity === "critical" ? "🔴" : alert.severity === "high" ? "🟠" : alert.severity === "medium" ? "🟡" : "🟢"}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-foreground truncate">{alert.title}</p>
                          <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">{alert.description}</p>
                          <p className="text-[10px] text-muted-foreground/60 mt-1">{alert.district}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-2 border-t border-border/50">
                  <button className="w-full text-xs text-primary hover:text-primary/80 font-medium py-1">
                    View All Alerts →
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="h-5 w-px bg-border/50" />

        {/* Role Switcher */}
        <div className="relative">
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-accent transition-colors"
          >
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium">{currentRole.badge}</span>
            <ChevronDown className="w-3 h-3 text-muted-foreground" />
          </button>
          {showRoleMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowRoleMenu(false)} />
              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl bg-card border border-border/50 shadow-2xl z-50 overflow-hidden py-1">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => { setCurrentRole(role); setShowRoleMenu(false); }}
                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-accent transition-colors flex items-center justify-between ${
                      currentRole.id === role.id ? "text-primary bg-primary/5" : "text-foreground"
                    }`}
                  >
                    <span>{role.label}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground font-mono">
                      {role.badge}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="h-5 w-px bg-border/50" />

        {/* User */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-medium leading-none">DGP Karnataka</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">Command Center</p>
          </div>
        </div>
      </div>
    </header>
  );
}
