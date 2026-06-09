"use client";

import { useState } from "react";
import { Settings, Users, Shield, Eye, Clock, Database, Brain } from "lucide-react";
import { cn, getRiskBadgeClass } from "@/lib/utils";

const users = [
  { id: 1, name: "DGP Karnataka", email: "dgp@ksp.gov.in", role: "State Administrator", status: "active", lastLogin: "2026-06-08 15:30" },
  { id: 2, name: "SP Bengaluru Urban", email: "sp.blu@ksp.gov.in", role: "District SP", status: "active", lastLogin: "2026-06-08 14:22" },
  { id: 3, name: "IO Rajesh Kumar", email: "io.rk@ksp.gov.in", role: "Investigating Officer", status: "active", lastLogin: "2026-06-08 13:45" },
  { id: 4, name: "PC Venkatesh", email: "pc.venk@ksp.gov.in", role: "Police Constable", status: "active", lastLogin: "2026-06-08 12:10" },
  { id: 5, name: "SP Mysuru", email: "sp.mys@ksp.gov.in", role: "District SP", status: "active", lastLogin: "2026-06-07 18:30" },
  { id: 6, name: "IO Priya Sharma", email: "io.ps@ksp.gov.in", role: "Investigating Officer", status: "inactive", lastLogin: "2026-06-05 09:15" },
];

const auditLogs = [
  { id: 1, user: "DGP Karnataka", action: "Generated Weekly Intelligence Report", timestamp: "2026-06-08 15:30:42", ip: "10.0.1.101", type: "report" },
  { id: 2, user: "SP Bengaluru Urban", action: "Accessed Criminal Network NET-001 details", timestamp: "2026-06-08 14:22:15", ip: "10.0.2.45", type: "access" },
  { id: 3, user: "IO Rajesh Kumar", action: "Updated offender profile OFF-0032", timestamp: "2026-06-08 13:45:33", ip: "10.0.3.78", type: "modify" },
  { id: 4, user: "DGP Karnataka", action: "Viewed state-wide risk scores", timestamp: "2026-06-08 13:20:11", ip: "10.0.1.101", type: "access" },
  { id: 5, user: "SP Mysuru", action: "Downloaded District Risk Assessment PDF", timestamp: "2026-06-08 12:55:28", ip: "10.0.4.22", type: "download" },
  { id: 6, user: "IO Priya Sharma", action: "Queried geospatial data for Mysuru district", timestamp: "2026-06-08 12:30:45", ip: "10.0.3.91", type: "access" },
  { id: 7, user: "System", action: "Anomaly detection model retraining completed", timestamp: "2026-06-08 06:00:00", ip: "10.0.0.1", type: "system" },
  { id: 8, user: "System", action: "Risk scores recalculated for all districts", timestamp: "2026-06-08 05:30:00", ip: "10.0.0.1", type: "system" },
  { id: 9, user: "System", action: "Criminal network analysis refresh completed", timestamp: "2026-06-08 05:00:00", ip: "10.0.0.1", type: "system" },
  { id: 10, user: "PC Venkatesh", action: "Viewed crime map for patrol area", timestamp: "2026-06-07 22:15:08", ip: "10.0.5.33", type: "access" },
];

const rolePermissions = [
  { permission: "View Dashboard", constable: true, io: true, sp: true, admin: true },
  { permission: "View Crime Map", constable: true, io: true, sp: true, admin: true },
  { permission: "View Hotspot Alerts", constable: true, io: true, sp: true, admin: true },
  { permission: "Analyze Suspects", constable: false, io: true, sp: true, admin: true },
  { permission: "View Criminal Networks", constable: false, io: true, sp: true, admin: true },
  { permission: "Generate Reports", constable: false, io: true, sp: true, admin: true },
  { permission: "Monitor District Crime", constable: false, io: false, sp: true, admin: true },
  { permission: "Compare Stations", constable: false, io: false, sp: true, admin: true },
  { permission: "View Risk Scores", constable: false, io: false, sp: true, admin: true },
  { permission: "Manage Users", constable: false, io: false, sp: false, admin: true },
  { permission: "View Audit Logs", constable: false, io: false, sp: false, admin: true },
  { permission: "Configure AI Models", constable: false, io: false, sp: false, admin: true },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'users' | 'audit' | 'rbac' | 'system'>('users');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-primary" />
          System Administration
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          User management, audit logging, and system configuration
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-lg bg-secondary/50 w-fit">
        {[
          { id: 'users', label: 'User Management', icon: Users },
          { id: 'audit', label: 'Audit Log', icon: Eye },
          { id: 'rbac', label: 'Access Control', icon: Shield },
          { id: 'system', label: 'System Config', icon: Database },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-medium transition-colors",
              activeTab === tab.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* User Management */}
      {activeTab === 'users' && (
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold">Platform Users</h3>
            <button className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors">
              + Add User
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr className="text-[10px] text-muted-foreground uppercase tracking-wider border-b border-border/30">
                <th className="text-left px-4 py-2.5">User</th>
                <th className="text-left px-3 py-2.5">Role</th>
                <th className="text-center px-3 py-2.5">Status</th>
                <th className="text-right px-4 py-2.5">Last Login</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="data-row border-b border-border/20">
                  <td className="px-4 py-3">
                    <p className="text-xs font-medium">{u.name}</p>
                    <p className="text-[10px] text-muted-foreground">{u.email}</p>
                  </td>
                  <td className="px-3 py-3">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">{u.role}</span>
                  </td>
                  <td className="px-3 py-3 text-center">
                    <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium", u.status === 'active' ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-500/20 text-slate-400")}>
                      {u.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-[10px] text-muted-foreground font-mono">{u.lastLogin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Audit Log */}
      {activeTab === 'audit' && (
        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold mb-4">Activity Audit Trail</h3>
          <div className="space-y-1">
            {auditLogs.map(log => (
              <div key={log.id} className="flex items-center gap-3 p-2.5 rounded-md hover:bg-accent/50 transition-colors">
                <div className={cn("w-2 h-2 rounded-full shrink-0",
                  log.type === 'system' ? "bg-blue-400" :
                  log.type === 'modify' ? "bg-amber-400" :
                  log.type === 'download' ? "bg-purple-400" :
                  "bg-emerald-400"
                )} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs">
                    <span className="font-medium text-foreground">{log.user}</span>
                    <span className="text-muted-foreground"> — {log.action}</span>
                  </p>
                </div>
                <span className="text-[10px] text-muted-foreground font-mono shrink-0">{log.ip}</span>
                <span className="text-[10px] text-muted-foreground font-mono shrink-0">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RBAC */}
      {activeTab === 'rbac' && (
        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold mb-4">Role-Based Access Control Matrix</h3>
          <table className="w-full">
            <thead>
              <tr className="text-[10px] text-muted-foreground uppercase tracking-wider border-b border-border/30">
                <th className="text-left px-4 py-2.5">Permission</th>
                <th className="text-center px-3 py-2.5">Constable</th>
                <th className="text-center px-3 py-2.5">Investigating Officer</th>
                <th className="text-center px-3 py-2.5">District SP</th>
                <th className="text-center px-3 py-2.5">State Admin</th>
              </tr>
            </thead>
            <tbody>
              {rolePermissions.map(rp => (
                <tr key={rp.permission} className="data-row border-b border-border/20">
                  <td className="px-4 py-2.5 text-xs">{rp.permission}</td>
                  {[rp.constable, rp.io, rp.sp, rp.admin].map((has, i) => (
                    <td key={i} className="px-3 py-2.5 text-center">
                      {has ? (
                        <span className="text-emerald-400 text-sm">✓</span>
                      ) : (
                        <span className="text-red-400/40 text-sm">✗</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* System Config */}
      {activeTab === 'system' && (
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-4 space-y-4">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <Brain className="w-4 h-4 text-primary" />
              AI Model Configuration
            </h3>
            {[
              { label: "Hotspot Detection (DBSCAN)", status: "Active", accuracy: "92.3%", lastTrained: "2026-06-07" },
              { label: "Risk Scorer (Random Forest + XGBoost)", status: "Active", accuracy: "87.1%", lastTrained: "2026-06-08" },
              { label: "Anomaly Detector (Isolation Forest)", status: "Active", accuracy: "89.5%", lastTrained: "2026-06-08" },
              { label: "Recidivism Predictor (Gradient Boosting)", status: "Active", accuracy: "84.2%", lastTrained: "2026-06-06" },
              { label: "Network Analyzer (Louvain)", status: "Active", accuracy: "N/A", lastTrained: "2026-06-08" },
            ].map(model => (
              <div key={model.label} className="p-3 rounded-lg bg-secondary/50 border border-border/30">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium">{model.label}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400">{model.status}</span>
                </div>
                <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
                  <span>Accuracy: <strong className="text-foreground">{model.accuracy}</strong></span>
                  <span>Last trained: {model.lastTrained}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="glass-card p-4 space-y-4">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <Database className="w-4 h-4 text-primary" />
              System Status
            </h3>
            {[
              { label: "PostgreSQL Database", status: "Connected", detail: "5,000 crime records • 200 offenders" },
              { label: "Neo4j Graph Database", status: "Connected", detail: "45 nodes • 5 networks" },
              { label: "Redis Cache", status: "Connected", detail: "Hit rate: 94.2%" },
              { label: "ML Pipeline", status: "Running", detail: "Next training: 2026-06-09 05:00" },
              { label: "API Server", status: "Healthy", detail: "Avg response: 42ms • 99.9% uptime" },
              { label: "Data Sync", status: "Active", detail: "Last sync: 2 minutes ago" },
            ].map(sys => (
              <div key={sys.label} className="p-3 rounded-lg bg-secondary/50 border border-border/30">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium">{sys.label}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {sys.status}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground">{sys.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
