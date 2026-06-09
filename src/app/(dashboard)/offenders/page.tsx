"use client";

import { useState, useMemo } from "react";
import { Users, Search, Shield, AlertTriangle, Clock, ChevronRight, MapPin, FileText } from "lucide-react";
import { cn, getRiskBadgeClass } from "@/lib/utils";
import { offenders, type Offender } from "@/data/offenders";

export default function OffendersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [riskFilter, setRiskFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [selectedOffender, setSelectedOffender] = useState<Offender | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15;

  const filtered = useMemo(() => {
    return offenders.filter(o => {
      if (searchQuery && !o.name.toLowerCase().includes(searchQuery.toLowerCase()) && !o.id.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (riskFilter && o.riskCategory !== riskFilter) return false;
      if (statusFilter && o.status !== statusFilter) return false;
      return true;
    }).sort((a, b) => b.riskScore - a.riskScore);
  }, [searchQuery, riskFilter, statusFilter]);

  const paged = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

  const stats = useMemo(() => ({
    total: offenders.length,
    high: offenders.filter(o => o.riskCategory === 'high').length,
    absconding: offenders.filter(o => o.status === 'absconding').length,
    incarcerated: offenders.filter(o => o.status === 'incarcerated').length,
  }), []);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-primary" />
            Repeat Offender Intelligence
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Track and analyze repeat offenders across Karnataka
          </p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Offenders", value: stats.total, color: "#3b82f6", icon: Users },
          { label: "High Risk", value: stats.high, color: "#ef4444", icon: AlertTriangle },
          { label: "Absconding", value: stats.absconding, color: "#f59e0b", icon: Shield },
          { label: "Incarcerated", value: stats.incarcerated, color: "#22c55e", icon: Shield },
        ].map(s => (
          <div key={s.label} className="glass-card p-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: s.color + "20" }}>
              <s.icon className="w-4 h-4" style={{ color: s.color }} />
            </div>
            <div>
              <p className="text-lg font-bold">{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        {/* Table */}
        <div className={cn("glass-card flex-1 flex flex-col", selectedOffender ? "" : "")}>
          {/* Filters */}
          <div className="p-3 border-b border-border/30 flex items-center gap-3">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name or ID..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="w-full h-8 pl-9 pr-3 rounded-md bg-secondary/50 border border-border/50 text-xs focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>
            <select
              value={riskFilter}
              onChange={e => { setRiskFilter(e.target.value); setCurrentPage(1); }}
              className="h-8 px-2 rounded-md bg-secondary/50 border border-border/50 text-xs focus:outline-none"
            >
              <option value="">All Risk</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
            </select>
            <select
              value={statusFilter}
              onChange={e => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="h-8 px-2 rounded-md bg-secondary/50 border border-border/50 text-xs focus:outline-none"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="incarcerated">Incarcerated</option>
              <option value="released">Released</option>
              <option value="absconding">Absconding</option>
            </select>
            <span className="text-xs text-muted-foreground ml-auto">{filtered.length} results</span>
          </div>

          {/* Table */}
          <div className="flex-1 overflow-y-auto">
            <table className="w-full">
              <thead>
                <tr className="text-[10px] text-muted-foreground uppercase tracking-wider border-b border-border/30">
                  <th className="text-left px-4 py-2.5 font-semibold">Offender</th>
                  <th className="text-left px-3 py-2.5 font-semibold">District</th>
                  <th className="text-center px-3 py-2.5 font-semibold">Arrests</th>
                  <th className="text-center px-3 py-2.5 font-semibold">Risk Score</th>
                  <th className="text-center px-3 py-2.5 font-semibold">Status</th>
                  <th className="text-center px-3 py-2.5 font-semibold">Category</th>
                </tr>
              </thead>
              <tbody>
                {paged.map(o => (
                  <tr
                    key={o.id}
                    onClick={() => setSelectedOffender(o)}
                    className={cn(
                      "data-row cursor-pointer border-b border-border/20",
                      selectedOffender?.id === o.id ? "bg-primary/5" : ""
                    )}
                  >
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center text-[10px] font-bold text-white">
                          {o.name.split(' ').map(w => w[0]).join('')}
                        </div>
                        <div>
                          <p className="text-xs font-medium">{o.name}</p>
                          <p className="text-[10px] text-muted-foreground">{o.id} • Age {o.age}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-xs text-muted-foreground">{o.district}</td>
                    <td className="px-3 py-2.5 text-center text-xs font-semibold">{o.totalArrests}</td>
                    <td className="px-3 py-2.5 text-center">
                      <span className={cn(
                        "text-xs font-bold",
                        o.riskScore > 70 ? "text-red-400" : o.riskScore > 40 ? "text-amber-400" : "text-emerald-400"
                      )}>
                        {o.riskScore}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      <span className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded capitalize font-medium",
                        o.status === 'absconding' ? "bg-red-500/20 text-red-400" :
                        o.status === 'active' ? "bg-amber-500/20 text-amber-400" :
                        o.status === 'incarcerated' ? "bg-blue-500/20 text-blue-400" :
                        "bg-emerald-500/20 text-emerald-400"
                      )}>
                        {o.status}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      <span className={cn("text-[10px] px-1.5 py-0.5 rounded border font-medium", getRiskBadgeClass(o.riskCategory))}>
                        {o.riskCategory.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-3 border-t border-border/30 flex items-center justify-between">
            <span className="text-[11px] text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
            <div className="flex items-center gap-1">
              <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-2 py-1 rounded text-xs hover:bg-accent disabled:opacity-30">Prev</button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = currentPage <= 3 ? i + 1 : currentPage + i - 2;
                if (page > totalPages || page < 1) return null;
                return (
                  <button key={page} onClick={() => setCurrentPage(page)} className={cn("w-7 h-7 rounded text-xs font-medium", currentPage === page ? "bg-primary text-white" : "hover:bg-accent")}>
                    {page}
                  </button>
                );
              })}
              <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-2 py-1 rounded text-xs hover:bg-accent disabled:opacity-30">Next</button>
            </div>
          </div>
        </div>

        {/* Profile Panel */}
        {selectedOffender && (
          <div className="w-80 shrink-0 glass-card p-4 overflow-y-auto space-y-4 max-h-[calc(100vh-14rem)]">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Offender Profile</h3>
              <button onClick={() => setSelectedOffender(null)} className="text-muted-foreground hover:text-foreground text-xs">✕</button>
            </div>

            {/* Avatar + Name */}
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-red-500/30 to-orange-500/30 border-2 border-red-500/30 flex items-center justify-center text-lg font-bold">
                {selectedOffender.name.split(' ').map(w => w[0]).join('')}
              </div>
              <p className="text-sm font-semibold mt-2">{selectedOffender.name}</p>
              <p className="text-[10px] text-muted-foreground">{selectedOffender.id} • {selectedOffender.gender} • Age {selectedOffender.age}</p>
              {selectedOffender.alias.length > 0 && (
                <p className="text-[10px] text-amber-400 mt-1">AKA: {selectedOffender.alias.join(', ')}</p>
              )}
            </div>

            {/* Risk Scores */}
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-lg bg-secondary/50 text-center">
                <p className={cn("text-xl font-bold", selectedOffender.riskScore > 70 ? "text-red-400" : selectedOffender.riskScore > 40 ? "text-amber-400" : "text-emerald-400")}>
                  {selectedOffender.riskScore}
                </p>
                <p className="text-[9px] text-muted-foreground">Risk Score</p>
              </div>
              <div className="p-2.5 rounded-lg bg-secondary/50 text-center">
                <p className="text-xl font-bold text-purple-400">{selectedOffender.recidivismScore}</p>
                <p className="text-[9px] text-muted-foreground">Recidivism</p>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-2 text-[11px]">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-3 h-3" />
                <span>{selectedOffender.district}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <FileText className="w-3 h-3" />
                <span>{selectedOffender.crimeCategories.join(', ')}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="w-3 h-3" />
                <span>{selectedOffender.totalArrests} arrests, {selectedOffender.totalConvictions} convictions</span>
              </div>
            </div>

            {/* MO */}
            <div className="p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/15">
              <p className="text-[10px] font-semibold text-amber-400 mb-1">Modus Operandi</p>
              <p className="text-[11px] text-muted-foreground">{selectedOffender.modusOperandi}</p>
            </div>

            {/* Criminal Timeline */}
            <div>
              <h4 className="text-xs font-semibold mb-2 flex items-center gap-1.5">
                <Clock className="w-3 h-3 text-primary" />
                Criminal Timeline
              </h4>
              <div className="space-y-0 relative">
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border/50" />
                {selectedOffender.arrests.map((arrest, idx) => (
                  <div key={idx} className="flex gap-3 py-1.5 relative">
                    <div className={cn(
                      "w-3.5 h-3.5 rounded-full border-2 shrink-0 mt-0.5 z-10",
                      arrest.outcome === 'convicted' ? "bg-red-500 border-red-400" :
                      arrest.outcome === 'pending' ? "bg-amber-500 border-amber-400" :
                      arrest.outcome === 'bail' ? "bg-blue-500 border-blue-400" :
                      "bg-emerald-500 border-emerald-400"
                    )} />
                    <div>
                      <p className="text-[11px] font-medium">{arrest.charge}</p>
                      <p className="text-[10px] text-muted-foreground">{arrest.date} • {arrest.policeStation}</p>
                      <span className={cn(
                        "text-[9px] px-1 py-0.5 rounded capitalize",
                        arrest.outcome === 'convicted' ? "bg-red-500/20 text-red-400" :
                        arrest.outcome === 'pending' ? "bg-amber-500/20 text-amber-400" :
                        "bg-emerald-500/20 text-emerald-400"
                      )}>
                        {arrest.outcome}{arrest.sentence ? ` — ${arrest.sentence}` : ''}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Associates */}
            {selectedOffender.knownAssociates.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold mb-1">Known Associates</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedOffender.knownAssociates.map(a => (
                    <span key={a} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">{a}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Notes */}
            <div className="p-2.5 rounded-lg bg-secondary/50">
              <p className="text-[10px] font-semibold text-muted-foreground mb-1">Intelligence Notes</p>
              <p className="text-[11px] text-muted-foreground">{selectedOffender.notes}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
