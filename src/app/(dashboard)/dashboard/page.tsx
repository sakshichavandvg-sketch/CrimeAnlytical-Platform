"use client";

import { useState, useEffect, useRef } from "react";
import {
  Shield, AlertTriangle, TrendingUp, TrendingDown, Users, Globe,
  Network, Target, Eye, Zap, ArrowUpRight, ArrowDownRight,
  Activity, BarChart3, PieChart as PieChartIcon, Clock, Brain,
} from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Title, Tooltip, Legend, Filler,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import { cn, formatNumber, getRiskBadgeClass, getSeverityIcon } from "@/lib/utils";
import { monthlyTrends } from "@/data/alerts-and-predictions";
import { alerts } from "@/data/alerts-and-predictions";
import { districts } from "@/data/karnataka-districts";
import { crimeRecords, getCrimesByType, crimeTypeLabels, crimeTypeColors, type CrimeType } from "@/data/crime-records";

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Title, Tooltip, Legend, Filler
);

ChartJS.defaults.color = "#94a3b8";
ChartJS.defaults.borderColor = "rgba(30, 41, 59, 0.5)";
ChartJS.defaults.font.family = "Inter, system-ui, sans-serif";

export default function DashboardPage() {
  const crimesByType = getCrimesByType(crimeRecords);
  
  const avgRiskScore = Math.round(districts.reduce((sum, d) => sum + d.riskScore, 0) / districts.length);
  const activeAlerts = alerts.filter(a => a.severity === 'critical' || a.severity === 'high').length;

  const kpiData = [
    { label: "Total Crimes", value: crimeRecords.length, change: 12.4, trend: "up" as const, icon: Shield, color: "#3b82f6", desc: "Generated dataset volume" },
    { label: "Cyber Crimes", value: crimesByType['cybercrime'] || 0, change: 24.1, trend: "up" as const, icon: Globe, color: "#8b5cf6", desc: "Rising sharply" },
    { label: "Theft Cases", value: crimesByType['theft'] || 0, change: -3.2, trend: "down" as const, icon: Eye, color: "#f59e0b", desc: "Slight decline" },
    { label: "Assault Cases", value: crimesByType['assault'] || 0, change: 5.1, trend: "up" as const, icon: Zap, color: "#ef4444", desc: "Moderate increase" },
    { label: "Networks Detected", value: 5, change: 66.7, trend: "up" as const, icon: Network, color: "#a855f7", desc: "Active networks" },
    { label: "Avg Risk Score", value: avgRiskScore, change: 2.3, trend: "up" as const, icon: Target, color: "#22c55e", desc: "State average" },
    { label: "Priority Alerts", value: activeAlerts, change: 40.0, trend: "up" as const, icon: AlertTriangle, color: "#dc2626", desc: "Action required" },
  ];

  function AnimatedNumber({ value, duration = 1500 }: { value: number; duration?: number }) {
    const [display, setDisplay] = useState(0);
    const ref = useRef<number | null>(null);

    useEffect(() => {
      const start = performance.now();
      const animate = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.floor(eased * value));
        if (progress < 1) ref.current = requestAnimationFrame(animate);
      };
      ref.current = requestAnimationFrame(animate);
      return () => { if (ref.current) cancelAnimationFrame(ref.current); };
    }, [value, duration]);

    return <>{formatNumber(display)}</>;
  }
  // Crime trend chart data
  const trendData = {
    labels: monthlyTrends.map(t => t.month),
    datasets: [
      {
        label: "Total",
        data: monthlyTrends.map(t => t.total),
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: "#3b82f6",
      },
      {
        label: "Cyber Crime",
        data: monthlyTrends.map(t => t.cybercrime),
        borderColor: "#8b5cf6",
        backgroundColor: "transparent",
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 0,
        borderDash: [5, 5],
      },
      {
        label: "Theft",
        data: monthlyTrends.map(t => t.theft),
        borderColor: "#f59e0b",
        backgroundColor: "transparent",
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 0,
      },
    ],
  };

  const trendOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" as const, labels: { boxWidth: 12, usePointStyle: true, pointStyle: "circle", padding: 20, font: { size: 11 } } },
      tooltip: { mode: "index" as const, intersect: false, backgroundColor: "rgba(15, 23, 42, 0.95)", borderColor: "rgba(59, 130, 246, 0.2)", borderWidth: 1, padding: 12, titleFont: { size: 12 }, bodyFont: { size: 11 }, cornerRadius: 8 },
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 10 } } },
      y: { grid: { color: "rgba(30, 41, 59, 0.3)" }, ticks: { font: { size: 10 } } },
    },
    interaction: { mode: "nearest" as const, axis: "x" as const, intersect: false },
  };

  // District comparison data (top 10 by crime count)
  const topDistricts = [...districts].sort((a, b) => b.crimeCount - a.crimeCount).slice(0, 10);
  const districtData = {
    labels: topDistricts.map(d => d.name),
    datasets: [{
      label: "Crime Count",
      data: topDistricts.map(d => d.crimeCount),
      backgroundColor: topDistricts.map(d =>
        d.riskScore > 70 ? "rgba(239, 68, 68, 0.7)" :
        d.riskScore > 40 ? "rgba(245, 158, 11, 0.7)" :
        "rgba(34, 197, 94, 0.7)"
      ),
      borderColor: topDistricts.map(d =>
        d.riskScore > 70 ? "#ef4444" :
        d.riskScore > 40 ? "#f59e0b" :
        "#22c55e"
      ),
      borderWidth: 1,
      borderRadius: 6,
    }],
  };

  const districtOptions = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: "y" as const,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: "rgba(15, 23, 42, 0.95)", borderColor: "rgba(59, 130, 246, 0.2)", borderWidth: 1, padding: 12, cornerRadius: 8 },
    },
    scales: {
      x: { grid: { color: "rgba(30, 41, 59, 0.3)" }, ticks: { font: { size: 10 } } },
      y: { grid: { display: false }, ticks: { font: { size: 11 } } },
    },
  };

  // Crime type distribution
  const typeLabels = Object.keys(crimesByType) as CrimeType[];
  const distributionData = {
    labels: typeLabels.map(t => crimeTypeLabels[t]),
    datasets: [{
      data: typeLabels.map(t => crimesByType[t]),
      backgroundColor: typeLabels.map(t => crimeTypeColors[t] + "cc"),
      borderColor: typeLabels.map(t => crimeTypeColors[t]),
      borderWidth: 2,
      hoverOffset: 8,
    }],
  };

  const distributionOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "65%",
    plugins: {
      legend: { position: "right" as const, labels: { boxWidth: 10, usePointStyle: true, pointStyle: "circle", padding: 12, font: { size: 11 } } },
      tooltip: { backgroundColor: "rgba(15, 23, 42, 0.95)", borderColor: "rgba(59, 130, 246, 0.2)", borderWidth: 1, padding: 12, cornerRadius: 8 },
    },
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Command Center Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time crime analytics overview for Karnataka State
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live Data
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary border border-border/50 text-muted-foreground">
            <Clock className="w-3 h-3" />
            Last 24 months
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpiData.map((kpi, idx) => (
          <div
            key={kpi.label}
            className={cn("glass-card kpi-card p-4 fade-in-up", `stagger-${idx + 1}`)}
            style={{ "--glow-color": kpi.color } as React.CSSProperties}
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: kpi.color + "20" }}
              >
                <kpi.icon className="w-4 h-4" style={{ color: kpi.color }} />
              </div>
              <div className={cn(
                "flex items-center gap-0.5 text-[11px] font-semibold px-1.5 py-0.5 rounded",
                kpi.trend === "up"
                  ? kpi.label.includes("Risk") || kpi.label.includes("Alert") || kpi.label.includes("Offender")
                    ? "text-red-400 bg-red-500/10"
                    : kpi.change > 15
                      ? "text-red-400 bg-red-500/10"
                      : "text-amber-400 bg-amber-500/10"
                  : "text-emerald-400 bg-emerald-500/10"
              )}>
                {kpi.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {Math.abs(kpi.change)}%
              </div>
            </div>
            <div className="text-2xl font-bold tracking-tight mb-0.5">
              <AnimatedNumber value={kpi.value} />
            </div>
            <div className="text-[11px] text-muted-foreground font-medium">{kpi.label}</div>
            <div className="text-[10px] text-muted-foreground/60 mt-0.5">{kpi.desc}</div>
          </div>
        ))}
      </div>

      {/* Intelligence Panel */}
      <div className="glass-card p-5 border-l-4 border-l-primary">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <Brain className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground">Command Center Intelligence Panel</h3>
            <p className="text-xs text-muted-foreground mt-1">
              AI analysis of latest data imports. State average risk score is <strong className="text-foreground">{avgRiskScore}</strong>.
              <br />
              <strong className="text-primary mt-1 inline-block">Emerging Threat Engine:</strong> {activeAlerts > 0 ? `${activeAlerts} priority patterns detected.` : "No critical threats detected."} Review priority alerts below for actionable intelligence on hotspots and anomalies.
            </p>
          </div>
        </div>
      </div>

      {/* Charts Row 1: Trends + Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Crime Trend Chart */}
        <div className="lg:col-span-2 glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-primary" />
                Crime Trends — 12 Month Analysis
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">Monthly crime count by category</p>
            </div>
          </div>
          <div className="h-72">
            <Line data={trendData} options={trendOptions} />
          </div>
        </div>

        {/* Crime Distribution */}
        <div className="glass-card p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <PieChartIcon className="w-4 h-4 text-primary" />
              Crime Type Distribution
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">Breakdown by category</p>
          </div>
          <div className="h-72">
            <Doughnut data={distributionData} options={distributionOptions} />
          </div>
        </div>
      </div>

      {/* Charts Row 2: District Comparison + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* District Comparison */}
        <div className="lg:col-span-2 glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-primary" />
                Top 10 Districts by Crime Volume
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Color coded by risk level —{" "}
                <span className="text-red-400">High</span>{" "}
                <span className="text-amber-400">Medium</span>{" "}
                <span className="text-emerald-400">Low</span>
              </p>
            </div>
          </div>
          <div className="h-80">
            <Bar data={districtData} options={districtOptions} />
          </div>
        </div>

        {/* Alert Panel */}
        <div className="glass-card p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              Priority Alerts
            </h3>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 font-medium animate-pulse">
              {alerts.filter(a => !a.isRead).length} NEW
            </span>
          </div>
          <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-80">
            {alerts.map((alert, idx) => (
              <div
                key={alert.id}
                className={cn(
                  "p-3 rounded-lg border transition-all cursor-pointer slide-in",
                  alert.severity === 'critical'
                    ? "bg-red-500/5 border-red-500/20 alert-critical"
                    : alert.severity === 'high'
                      ? "bg-orange-500/5 border-orange-500/20"
                      : "bg-secondary/50 border-border/30",
                  `stagger-${idx + 1}`
                )}
              >
                <div className="flex items-start gap-2">
                  <span className="text-sm shrink-0 mt-0.5">{getSeverityIcon(alert.severity)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground leading-tight">{alert.title}</p>
                    <p className="text-[11px] text-muted-foreground mt-1 line-clamp-2">{alert.description}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className={cn("text-[10px] px-1.5 py-0.5 rounded border font-medium", getRiskBadgeClass(alert.severity))}>
                        {alert.severity.toUpperCase()}
                      </span>
                      <span className="text-[10px] text-muted-foreground/60">{alert.district}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risk Scores Row */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              District Risk Score Overview
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">AI-computed risk assessment for each district</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {districts
            .sort((a, b) => b.riskScore - a.riskScore)
            .slice(0, 16)
            .map((d) => (
              <div key={d.id} className="text-center p-3 rounded-lg bg-secondary/30 border border-border/30 hover:border-primary/30 transition-colors">
                <div
                  className="w-10 h-10 mx-auto rounded-full flex items-center justify-center text-sm font-bold mb-2"
                  style={{
                    backgroundColor: d.riskScore > 70 ? "rgba(239, 68, 68, 0.15)" : d.riskScore > 40 ? "rgba(245, 158, 11, 0.15)" : "rgba(34, 197, 94, 0.15)",
                    color: d.riskScore > 70 ? "#ef4444" : d.riskScore > 40 ? "#f59e0b" : "#22c55e",
                    border: `2px solid ${d.riskScore > 70 ? "#ef444440" : d.riskScore > 40 ? "#f59e0b40" : "#22c55e40"}`,
                  }}
                >
                  {d.riskScore}
                </div>
                <p className="text-[11px] font-medium text-foreground leading-tight">{d.name}</p>
                <p className="text-[9px] text-muted-foreground mt-0.5">{formatNumber(d.crimeCount)} cases</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
