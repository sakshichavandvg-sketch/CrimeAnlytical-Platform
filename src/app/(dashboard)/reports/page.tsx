"use client";

import { useState } from "react";
import { FileText, Download, Calendar, Brain, Shield, Target, TrendingUp, Network, Clock } from "lucide-react";
import { cn, getRiskBadgeClass } from "@/lib/utils";
import { monthlyTrends } from "@/data/alerts-and-predictions";
import { criminalNetworks } from "@/data/criminal-networks";
import { districts } from "@/data/karnataka-districts";
import { patrolRecommendations } from "@/data/alerts-and-predictions";

type ReportType = 'daily' | 'weekly' | 'district' | 'threat';

const reportTemplates = [
  { type: 'daily' as ReportType, label: "Daily Intelligence Brief", icon: Clock, description: "24-hour crime overview with emerging threats" },
  { type: 'weekly' as ReportType, label: "Weekly Crime Summary", icon: Calendar, description: "7-day comprehensive crime analysis" },
  { type: 'district' as ReportType, label: "District Risk Assessment", icon: Target, description: "In-depth district analysis with risk scoring" },
  { type: 'threat' as ReportType, label: "Emerging Threat Report", icon: Shield, description: "Active threats and criminal network updates" },
];

export default function ReportsPage() {
  const [selectedType, setSelectedType] = useState<ReportType>('daily');
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 2000);
  };

  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const latestTrend = monthlyTrends[monthlyTrends.length - 1];
  const topRiskDistricts = [...districts].sort((a, b) => b.riskScore - a.riskScore).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary" />
            AI Intelligence Report Generator
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Generate comprehensive intelligence reports automatically
          </p>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Report Type Selection */}
        <div className="w-72 shrink-0 space-y-3">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Report Type</h3>
          {reportTemplates.map(t => (
            <button
              key={t.type}
              onClick={() => { setSelectedType(t.type); setGenerated(false); }}
              className={cn(
                "w-full p-3.5 rounded-lg text-left border transition-all",
                selectedType === t.type
                  ? "bg-primary/10 border-primary/30"
                  : "glass-card hover:border-primary/20"
              )}
            >
              <div className="flex items-center gap-2 mb-1">
                <t.icon className={cn("w-4 h-4", selectedType === t.type ? "text-primary" : "text-muted-foreground")} />
                <span className="text-xs font-semibold">{t.label}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">{t.description}</p>
            </button>
          ))}

          <button
            onClick={handleGenerate}
            disabled={generating}
            className={cn(
              "w-full py-3 rounded-lg text-sm font-semibold transition-all",
              generating
                ? "bg-primary/50 text-primary-foreground cursor-wait"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            )}
          >
            {generating ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generating...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Brain className="w-4 h-4" />
                Generate Report
              </span>
            )}
          </button>

          {generated && (
            <button className="w-full py-2.5 rounded-lg text-xs font-medium border border-primary/30 text-primary hover:bg-primary/10 transition-colors flex items-center justify-center gap-2">
              <Download className="w-3.5 h-3.5" />
              Export as PDF
            </button>
          )}
        </div>

        {/* Report Preview */}
        <div className="flex-1 glass-card p-6 overflow-y-auto max-h-[calc(100vh-12rem)]">
          {!generated ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <FileText className="w-12 h-12 text-muted-foreground/30 mb-4" />
              <p className="text-sm text-muted-foreground">Select a report type and click &quot;Generate Report&quot;</p>
              <p className="text-xs text-muted-foreground/60 mt-1">AI will compile intelligence data into a structured report</p>
            </div>
          ) : (
            <div className="space-y-6 text-sm">
              {/* Report Header */}
              <div className="text-center pb-4 border-b border-border/30">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="text-lg font-bold gradient-text">CrimeVision AI</span>
                </div>
                <h2 className="text-lg font-bold">
                  {reportTemplates.find(t => t.type === selectedType)?.label}
                </h2>
                <p className="text-xs text-muted-foreground mt-1">{today} • Karnataka State Police • CONFIDENTIAL</p>
              </div>

              {/* Executive Summary */}
              <div>
                <h3 className="text-sm font-bold text-primary mb-2 flex items-center gap-2">
                  <span className="w-1 h-4 bg-primary rounded-full" />
                  Executive Summary
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Total of <strong className="text-foreground">{latestTrend.total} crimes</strong> were recorded this month across Karnataka.
                  Cybercrime continues its upward trajectory with <strong className="text-foreground">{latestTrend.cybercrime} cases</strong> (+24.1% YoY).
                  <strong className="text-foreground"> 5 active criminal networks</strong> are under surveillance.
                  <strong className="text-foreground"> {patrolRecommendations.filter(p => p.priority === 'critical').length} critical areas</strong> require immediate patrol enhancement.
                  Overall state risk assessment: <strong className="text-amber-400">MEDIUM-HIGH (Score: 48/100)</strong>.
                </p>
              </div>

              {/* Crime Trends */}
              <div>
                <h3 className="text-sm font-bold text-primary mb-2 flex items-center gap-2">
                  <span className="w-1 h-4 bg-primary rounded-full" />
                  Crime Trends
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Theft", value: latestTrend.theft, change: "+4.7%", color: "#f59e0b" },
                    { label: "Cybercrime", value: latestTrend.cybercrime, change: "+24.1%", color: "#8b5cf6" },
                    { label: "Fraud", value: latestTrend.fraud, change: "+18.7%", color: "#ec4899" },
                    { label: "Assault", value: latestTrend.assault, change: "+5.1%", color: "#ef4444" },
                    { label: "Burglary", value: latestTrend.burglary, change: "+6.8%", color: "#f97316" },
                    { label: "Total", value: latestTrend.total, change: "+12.4%", color: "#3b82f6" },
                  ].map(item => (
                    <div key={item.label} className="p-2.5 rounded-md bg-secondary/50 text-center">
                      <p className="text-lg font-bold" style={{ color: item.color }}>{item.value}</p>
                      <p className="text-[10px] text-muted-foreground">{item.label}</p>
                      <p className="text-[10px] text-red-400 font-medium">{item.change}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* High-Risk Districts */}
              <div>
                <h3 className="text-sm font-bold text-primary mb-2 flex items-center gap-2">
                  <span className="w-1 h-4 bg-primary rounded-full" />
                  High-Risk Districts
                </h3>
                <div className="space-y-1.5">
                  {topRiskDistricts.map((d, idx) => (
                    <div key={d.id} className="flex items-center justify-between p-2 rounded-md bg-secondary/30">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-muted-foreground w-5">#{idx + 1}</span>
                        <span className="text-xs font-medium">{d.name}</span>
                      </div>
                      <span className={cn("text-xs font-bold", d.riskScore > 70 ? "text-red-400" : "text-amber-400")}>
                        Risk: {d.riskScore}/100
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Criminal Networks */}
              <div>
                <h3 className="text-sm font-bold text-primary mb-2 flex items-center gap-2">
                  <span className="w-1 h-4 bg-primary rounded-full" />
                  Active Criminal Networks
                </h3>
                <div className="space-y-2">
                  {criminalNetworks.slice(0, 3).map(net => (
                    <div key={net.id} className="p-3 rounded-md bg-secondary/30 border border-border/20">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold">{net.name}</span>
                        <span className={cn("text-[9px] px-1.5 py-0.5 rounded border font-medium", getRiskBadgeClass(net.threatLevel))}>
                          {net.threatLevel.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">{net.aiInsight.substring(0, 150)}...</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Patrol Recommendations */}
              <div>
                <h3 className="text-sm font-bold text-primary mb-2 flex items-center gap-2">
                  <span className="w-1 h-4 bg-primary rounded-full" />
                  Patrol Recommendations
                </h3>
                <div className="space-y-1.5">
                  {patrolRecommendations.slice(0, 3).map(rec => (
                    <div key={rec.id} className="p-2.5 rounded-md bg-secondary/30 text-xs">
                      <strong>{rec.area}</strong> — {rec.recommendedDays.join(', ')} • {rec.recommendedTime}
                      <br />
                      <span className="text-muted-foreground">{rec.reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-border/30 text-center text-[10px] text-muted-foreground/60">
                <p>This report was generated by CrimeVision AI Intelligence Engine</p>
                <p>Classification: CONFIDENTIAL • For Official Use Only</p>
                <p>Karnataka State Police • AI/ML Analytics Division</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
