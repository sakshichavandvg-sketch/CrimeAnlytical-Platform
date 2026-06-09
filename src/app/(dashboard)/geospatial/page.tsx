"use client";

import dynamic from "next/dynamic";
import { useState, useMemo } from "react";
import { Map, Filter, Layers, Target, BarChart3, ChevronDown } from "lucide-react";
import { cn, getRiskBadgeClass } from "@/lib/utils";
import { crimeRecords, crimeTypeLabels, crimeTypeColors, type CrimeType } from "@/data/crime-records";
import { districts, getRiskLevel } from "@/data/karnataka-districts";

const CrimeMap = dynamic(() => import("@/components/map/crime-map"), { ssr: false });

const crimeTypes = Object.keys(crimeTypeLabels) as CrimeType[];

export default function GeospatialPage() {
  const [selectedTypes, setSelectedTypes] = useState<CrimeType[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("");
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showMarkers, setShowMarkers] = useState(true);

  const filteredRecords = useMemo(() => {
    return crimeRecords.filter(r => {
      if (selectedTypes.length > 0 && !selectedTypes.includes(r.type)) return false;
      if (selectedDistrict && r.district !== selectedDistrict) return false;
      if (selectedSeverity && r.severity !== selectedSeverity) return false;
      return true;
    });
  }, [selectedTypes, selectedDistrict, selectedSeverity]);

  const toggleType = (type: CrimeType) => {
    setSelectedTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  // Hotspot summary
  const hotspots = useMemo(() => {
    const districtCounts: Record<string, { count: number; types: Record<string, number> }> = {};
    for (const r of filteredRecords) {
      if (!districtCounts[r.district]) districtCounts[r.district] = { count: 0, types: {} };
      districtCounts[r.district].count++;
      districtCounts[r.district].types[r.type] = (districtCounts[r.district].types[r.type] || 0) + 1;
    }
    return Object.entries(districtCounts)
      .sort(([, a], [, b]) => b.count - a.count)
      .slice(0, 8)
      .map(([district, data]) => {
        const d = districts.find(dd => dd.name === district);
        return { district, ...data, riskScore: d?.riskScore || 0 };
      });
  }, [filteredRecords]);

  return (
    <div className="space-y-4 h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Map className="w-6 h-6 text-primary" />
            Geospatial Crime Intelligence
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Interactive crime mapping across Karnataka — {filteredRecords.length.toLocaleString()} records displayed
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
              showHeatmap
                ? "bg-primary/15 text-primary border-primary/30"
                : "bg-secondary text-muted-foreground border-border/50 hover:border-primary/30"
            )}
          >
            <Layers className="w-3 h-3 inline mr-1" />
            Heatmap
          </button>
          <button
            onClick={() => setShowMarkers(!showMarkers)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
              showMarkers
                ? "bg-primary/15 text-primary border-primary/30"
                : "bg-secondary text-muted-foreground border-border/50 hover:border-primary/30"
            )}
          >
            <Target className="w-3 h-3 inline mr-1" />
            Markers
          </button>
        </div>
      </div>

      <div className="flex gap-4 h-[calc(100%-3rem)]">
        {/* Filters Panel */}
        <div className="w-72 shrink-0 glass-card p-4 overflow-y-auto space-y-5">
          {/* Crime Type Filter */}
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Filter className="w-3 h-3" /> Crime Type
            </h3>
            <div className="space-y-1">
              {crimeTypes.map(type => (
                <button
                  key={type}
                  onClick={() => toggleType(type)}
                  className={cn(
                    "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors text-left",
                    selectedTypes.includes(type)
                      ? "bg-primary/15 text-foreground"
                      : "text-muted-foreground hover:bg-accent"
                  )}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: crimeTypeColors[type] }}
                  />
                  {crimeTypeLabels[type]}
                </button>
              ))}
            </div>
          </div>

          {/* District Filter */}
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">District</h3>
            <select
              value={selectedDistrict}
              onChange={e => setSelectedDistrict(e.target.value)}
              className="w-full h-8 px-2 rounded-md bg-secondary/50 border border-border/50 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
            >
              <option value="">All Districts</option>
              {districts.map(d => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>

          {/* Severity Filter */}
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Severity</h3>
            <div className="grid grid-cols-2 gap-1">
              {(['', 'low', 'medium', 'high', 'critical'] as const).map(sev => (
                <button
                  key={sev}
                  onClick={() => setSelectedSeverity(sev)}
                  className={cn(
                    "px-2 py-1.5 rounded-md text-[11px] font-medium border transition-colors",
                    selectedSeverity === sev
                      ? sev ? getRiskBadgeClass(sev as 'low') : "bg-primary/15 text-primary border-primary/30"
                      : "bg-secondary/30 text-muted-foreground border-border/30 hover:border-primary/20"
                  )}
                >
                  {sev || "All"}
                </button>
              ))}
            </div>
          </div>

          {/* Hotspot Ranking */}
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BarChart3 className="w-3 h-3" /> Hotspot Ranking
            </h3>
            <div className="space-y-1.5">
              {hotspots.map((h, idx) => (
                <button
                  key={h.district}
                  onClick={() => setSelectedDistrict(h.district === selectedDistrict ? "" : h.district)}
                  className={cn(
                    "w-full flex items-center gap-2 p-2 rounded-md text-left transition-colors",
                    selectedDistrict === h.district
                      ? "bg-primary/10 border border-primary/20"
                      : "hover:bg-accent border border-transparent"
                  )}
                >
                  <span className="text-[10px] font-bold text-muted-foreground w-4">#{idx + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-medium text-foreground truncate">{h.district}</p>
                    <p className="text-[10px] text-muted-foreground">{h.count} crimes</p>
                  </div>
                  <span className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded font-semibold border",
                    getRiskBadgeClass(getRiskLevel(h.riskScore))
                  )}>
                    {h.riskScore}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="flex-1 glass-card overflow-hidden">
          <CrimeMap
            records={filteredRecords}
            showHeatmap={showHeatmap}
            showMarkers={showMarkers}
          />
        </div>
      </div>
    </div>
  );
}
