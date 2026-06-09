"use client";

import { AlertTriangle, TrendingUp, Activity, Shield, Brain } from "lucide-react";
import { cn, getRiskBadgeClass } from "@/lib/utils";
import { anomalies } from "@/data/alerts-and-predictions";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  Title, Tooltip, Legend, Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function AnomaliesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-amber-400" />
          Anomaly Detection Engine
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          AI-powered unusual activity detection using Isolation Forest and Statistical Outlier Analysis
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Active Anomalies", value: anomalies.length, color: "#f59e0b", icon: AlertTriangle },
          { label: "Critical", value: anomalies.filter(a => a.severity === 'critical').length, color: "#ef4444", icon: Shield },
          { label: "Avg Deviation", value: `${Math.round(anomalies.reduce((s, a) => s + a.deviation, 0) / anomalies.length)}%`, color: "#8b5cf6", icon: TrendingUp },
          { label: "Districts Affected", value: new Set(anomalies.map(a => a.district)).size, color: "#3b82f6", icon: Activity },
        ].map(s => (
          <div key={s.label} className="glass-card p-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: s.color + "20" }}>
              <s.icon className="w-4 h-4" style={{ color: s.color }} />
            </div>
            <div>
              <p className="text-lg font-bold">{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Anomaly Cards */}
      <div className="space-y-4">
        {anomalies.map(anomaly => (
          <div
            key={anomaly.id}
            className={cn(
              "glass-card p-5 border-l-4",
              anomaly.severity === 'critical' ? "border-l-red-500" :
              anomaly.severity === 'high' ? "border-l-amber-500" :
              anomaly.severity === 'medium' ? "border-l-blue-500" :
              "border-l-emerald-500"
            )}
          >
            <div className="flex items-start gap-6">
              {/* Info */}
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <span className={cn("text-[10px] px-2 py-0.5 rounded border font-medium", getRiskBadgeClass(anomaly.severity))}>
                    {anomaly.severity.toUpperCase()}
                  </span>
                  <span className="text-[10px] text-muted-foreground">{anomaly.id}</span>
                  <span className="text-[10px] text-muted-foreground">•</span>
                  <span className="text-[10px] text-muted-foreground">{anomaly.detectedDate}</span>
                </div>

                <h3 className="text-sm font-semibold">{anomaly.type} — {anomaly.district}</h3>
                <p className="text-xs text-muted-foreground">{anomaly.description}</p>

                {/* Stats */}
                <div className="flex items-center gap-6 text-xs">
                  <div>
                    <span className="text-muted-foreground">Baseline:</span>
                    <span className="font-semibold ml-1">{anomaly.baseline}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Actual:</span>
                    <span className="font-semibold ml-1 text-red-400">{anomaly.actual}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Deviation:</span>
                    <span className="font-semibold ml-1 text-amber-400">+{anomaly.deviation}%</span>
                  </div>
                </div>

                {/* Recommendation */}
                <div className="p-3 rounded-lg bg-primary/5 border border-primary/15">
                  <p className="text-[10px] font-semibold text-primary mb-1 flex items-center gap-1">
                    <Brain className="w-3 h-3" /> AI Recommendation
                  </p>
                  <p className="text-[11px] text-muted-foreground">{anomaly.recommendation}</p>
                </div>
              </div>

              {/* Trend Chart */}
              <div className="w-72 shrink-0">
                <p className="text-[10px] text-muted-foreground mb-2 font-medium">12-Month Trend</p>
                <div className="h-32">
                  <Line
                    data={{
                      labels: anomaly.trend.map((_, i) => `M${i + 1}`),
                      datasets: [
                        {
                          label: "Actual",
                          data: anomaly.trend,
                          borderColor: anomaly.severity === 'critical' ? "#ef4444" : "#f59e0b",
                          backgroundColor: (anomaly.severity === 'critical' ? "rgba(239, 68, 68, 0.1)" : "rgba(245, 158, 11, 0.1)"),
                          fill: true,
                          tension: 0.4,
                          borderWidth: 2,
                          pointRadius: 0,
                          pointHoverRadius: 4,
                        },
                        {
                          label: "Baseline",
                          data: anomaly.trend.map(() => anomaly.baseline),
                          borderColor: "#475569",
                          borderWidth: 1,
                          borderDash: [5, 5],
                          pointRadius: 0,
                          fill: false,
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { display: false },
                        tooltip: { backgroundColor: "rgba(15, 23, 42, 0.95)", cornerRadius: 6, padding: 8, bodyFont: { size: 10 }, titleFont: { size: 10 } },
                      },
                      scales: {
                        x: { display: false },
                        y: { grid: { color: "rgba(30, 41, 59, 0.2)" }, ticks: { font: { size: 9 } } },
                      },
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
