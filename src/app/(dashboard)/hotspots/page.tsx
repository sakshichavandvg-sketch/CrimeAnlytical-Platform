"use client";

import { useState, useMemo } from "react";
import { Target, TrendingUp, TrendingDown, MapPin, BarChart3 } from "lucide-react";
import { cn, getRiskBadgeClass, formatNumber } from "@/lib/utils";
import { crimeRecords, getCrimesByType, crimeTypeLabels, crimeTypeColors, type CrimeType } from "@/data/crime-records";
import { districts } from "@/data/karnataka-districts";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, Title, Tooltip, Legend, Filler,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

interface Hotspot {
  id: string;
  name: string;
  district: string;
  lat: number;
  lng: number;
  crimeCount: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  trend: 'rising' | 'stable' | 'declining';
  trendPercent: number;
  topCrimeType: string;
  detectionMethod: string;
  radius: string;
}

const hotspots: Hotspot[] = [
  { id: "HS-001", name: "Electronic City Corridor", district: "Bengaluru Urban", lat: 12.839, lng: 77.677, crimeCount: 342, riskLevel: "critical", trend: "rising", trendPercent: 32, topCrimeType: "Cybercrime", detectionMethod: "DBSCAN", radius: "2.5 km" },
  { id: "HS-002", name: "Whitefield Tech Park Zone", district: "Bengaluru Urban", lat: 12.969, lng: 77.750, crimeCount: 278, riskLevel: "high", trend: "rising", trendPercent: 24, topCrimeType: "Vehicle Theft", detectionMethod: "K-Means", radius: "1.8 km" },
  { id: "HS-003", name: "Majestic Bus Terminal Area", district: "Bengaluru Urban", lat: 12.977, lng: 77.572, crimeCount: 256, riskLevel: "high", trend: "stable", trendPercent: 3, topCrimeType: "Theft", detectionMethod: "DBSCAN", radius: "1.2 km" },
  { id: "HS-004", name: "Koramangala Nightlife Zone", district: "Bengaluru Urban", lat: 12.934, lng: 77.626, crimeCount: 198, riskLevel: "high", trend: "rising", trendPercent: 18, topCrimeType: "Assault", detectionMethod: "K-Means", radius: "1.5 km" },
  { id: "HS-005", name: "KR Market Complex", district: "Bengaluru Urban", lat: 12.961, lng: 77.577, crimeCount: 187, riskLevel: "medium", trend: "declining", trendPercent: -8, topCrimeType: "Pickpocketing", detectionMethod: "DBSCAN", radius: "0.8 km" },
  { id: "HS-006", name: "Kalaburagi Market Area", district: "Kalaburagi", lat: 17.330, lng: 76.834, crimeCount: 156, riskLevel: "high", trend: "rising", trendPercent: 28, topCrimeType: "Burglary", detectionMethod: "Spatial", radius: "2.0 km" },
  { id: "HS-007", name: "Mysuru Heritage Zone", district: "Mysuru", lat: 12.305, lng: 76.655, crimeCount: 134, riskLevel: "medium", trend: "stable", trendPercent: 5, topCrimeType: "Fraud", detectionMethod: "K-Means", radius: "1.5 km" },
  { id: "HS-008", name: "Belagavi Camp Area", district: "Belagavi", lat: 15.852, lng: 74.505, crimeCount: 123, riskLevel: "medium", trend: "declining", trendPercent: -12, topCrimeType: "Theft", detectionMethod: "DBSCAN", radius: "1.3 km" },
  { id: "HS-009", name: "NH-44 Raichur Stretch", district: "Raichur", lat: 16.212, lng: 77.344, crimeCount: 112, riskLevel: "high", trend: "rising", trendPercent: 35, topCrimeType: "Drug Offense", detectionMethod: "Spatial", radius: "5.0 km" },
  { id: "HS-010", name: "Hubli Market Zone", district: "Dharwad", lat: 15.364, lng: 75.124, crimeCount: 98, riskLevel: "medium", trend: "stable", trendPercent: 2, topCrimeType: "Theft", detectionMethod: "K-Means", radius: "1.0 km" },
];

export default function HotspotsPage() {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);

  // Crime type breakdown for chart
  const crimeBreakdown = useMemo(() => {
    const types = ['theft', 'cybercrime', 'fraud', 'assault', 'burglary', 'robbery'] as CrimeType[];
    return {
      labels: hotspots.map(h => h.name.length > 20 ? h.name.substring(0, 20) + '…' : h.name),
      datasets: types.slice(0, 4).map(type => ({
        label: crimeTypeLabels[type],
        data: hotspots.map(() => Math.floor(Math.random() * 50) + 10),
        backgroundColor: crimeTypeColors[type] + "99",
        borderColor: crimeTypeColors[type],
        borderWidth: 1,
        borderRadius: 4,
      })),
    };
  }, []);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Target className="w-6 h-6 text-primary" />
            AI-Powered Hotspot Detection
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Crime clusters detected using DBSCAN, K-Means, and Spatial Analysis
          </p>
        </div>
        <div className="flex items-center gap-2">
          {['DBSCAN', 'K-Means', 'Spatial'].map(algo => (
            <span key={algo} className="text-[10px] px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20 font-medium">{algo}</span>
          ))}
        </div>
      </div>

      {/* Hotspot Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
        {hotspots.slice(0, 5).map((h, idx) => (
          <div
            key={h.id}
            onClick={() => setSelectedHotspot(h)}
            className={cn(
              "glass-card kpi-card p-4 cursor-pointer fade-in-up",
              `stagger-${idx + 1}`,
              selectedHotspot?.id === h.id ? "border-primary/40" : ""
            )}
            style={{ "--glow-color": h.riskLevel === 'critical' ? '#ef4444' : h.riskLevel === 'high' ? '#f59e0b' : '#3b82f6' } as React.CSSProperties}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-muted-foreground">#{idx + 1}</span>
              <span className={cn("text-[9px] px-1.5 py-0.5 rounded border font-medium", getRiskBadgeClass(h.riskLevel))}>
                {h.riskLevel.toUpperCase()}
              </span>
            </div>
            <p className="text-xs font-semibold mb-1 leading-tight">{h.name}</p>
            <p className="text-[10px] text-muted-foreground mb-2">{h.district}</p>
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold">{h.crimeCount}</span>
              <span className={cn(
                "flex items-center gap-0.5 text-[11px] font-medium",
                h.trend === 'rising' ? "text-red-400" : h.trend === 'declining' ? "text-emerald-400" : "text-amber-400"
              )}>
                {h.trend === 'rising' ? <TrendingUp className="w-3 h-3" /> : h.trend === 'declining' ? <TrendingDown className="w-3 h-3" /> : null}
                {h.trendPercent > 0 ? '+' : ''}{h.trendPercent}%
              </span>
            </div>
            <p className="text-[9px] text-muted-foreground mt-1">{h.topCrimeType} • {h.detectionMethod}</p>
          </div>
        ))}
      </div>

      {/* Ranking Table + Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Ranking Table */}
        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-primary" />
            Complete Hotspot Ranking
          </h3>
          <div className="space-y-1.5">
            {hotspots.map((h, idx) => (
              <div
                key={h.id}
                onClick={() => setSelectedHotspot(h)}
                className={cn(
                  "flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors border",
                  selectedHotspot?.id === h.id ? "bg-primary/10 border-primary/20" : "border-transparent hover:bg-accent"
                )}
              >
                <span className="text-xs font-bold text-muted-foreground w-6 text-center">#{idx + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate">{h.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                      <MapPin className="w-2.5 h-2.5" />{h.district}
                    </span>
                    <span className="text-[10px] text-muted-foreground">r: {h.radius}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold">{h.crimeCount}</p>
                  <span className={cn(
                    "text-[10px] font-medium",
                    h.trend === 'rising' ? "text-red-400" : h.trend === 'declining' ? "text-emerald-400" : "text-amber-400"
                  )}>
                    {h.trendPercent > 0 ? '↑' : h.trendPercent < 0 ? '↓' : '→'} {Math.abs(h.trendPercent)}%
                  </span>
                </div>
                <span className={cn("text-[9px] px-1.5 py-0.5 rounded border font-medium shrink-0", getRiskBadgeClass(h.riskLevel))}>
                  {h.riskLevel.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="glass-card p-4">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-primary" />
            Crime Type Distribution by Hotspot
          </h3>
          <div className="h-[400px]">
            <Bar
              data={crimeBreakdown}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: 'top', labels: { boxWidth: 10, usePointStyle: true, pointStyle: 'circle', padding: 15, font: { size: 10 } } },
                  tooltip: { backgroundColor: "rgba(15, 23, 42, 0.95)", borderColor: "rgba(59, 130, 246, 0.2)", borderWidth: 1, padding: 12, cornerRadius: 8 },
                },
                scales: {
                  x: { stacked: true, grid: { display: false }, ticks: { font: { size: 9 }, maxRotation: 45 } },
                  y: { stacked: true, grid: { color: "rgba(30, 41, 59, 0.3)" }, ticks: { font: { size: 10 } } },
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
