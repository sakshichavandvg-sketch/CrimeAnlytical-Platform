"use client";

import { useState, useMemo } from "react";
import { Network as NetworkIcon, Brain, Users, AlertTriangle, Shield, ChevronRight } from "lucide-react";
import { cn, formatCurrency, getRiskBadgeClass } from "@/lib/utils";
import { criminalNetworks, type CriminalNetwork, type NetworkNode, nodeTypeColors } from "@/data/criminal-networks";
import { enrichNetworkWithAnalytics } from "@/lib/network-analytics";
import dynamic from "next/dynamic";

const NetworkGraph = dynamic(() => import("@/components/network/network-graph"), { ssr: false });

export default function NetworksPage() {
  const enrichedNetworks = useMemo(() => criminalNetworks.map(enrichNetworkWithAnalytics), []);
  const [selectedNetwork, setSelectedNetwork] = useState<CriminalNetwork>(enrichedNetworks[0]);
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);

  return (
    <div className="space-y-4 h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <NetworkIcon className="w-6 h-6 text-primary" />
            Criminal Network Intelligence
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Graph-based analysis of criminal organizations and their relationships
          </p>
          <div className="mt-2 text-[10px] text-amber-500/80 max-w-xl">
            Disclaimer: This module demonstrates graph intelligence capabilities using processed data and is designed for future integration with FIR, CDR, banking, and investigation systems.
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 font-medium">
            {enrichedNetworks.length} Networks Detected
          </span>
        </div>
      </div>

      <div className="flex gap-4 h-[calc(100%-3rem)]">
        {/* Network List */}
        <div className="w-72 shrink-0 glass-card p-3 overflow-y-auto space-y-2">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">
            Detected Networks
          </h3>
          {enrichedNetworks.map(net => (
            <button
              key={net.id}
              onClick={() => { setSelectedNetwork(net); setSelectedNode(null); }}
              className={cn(
                "w-full p-3 rounded-lg text-left transition-all border",
                selectedNetwork.id === net.id
                  ? "bg-primary/10 border-primary/30"
                  : "border-transparent hover:bg-accent"
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold">{net.name}</span>
                <ChevronRight className="w-3 h-3 text-muted-foreground" />
              </div>
              <p className="text-[10px] text-muted-foreground">{net.type}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={cn("text-[9px] px-1.5 py-0.5 rounded border font-medium", getRiskBadgeClass(net.threatLevel))}>
                  {net.threatLevel.toUpperCase()}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {net.nodes.length} nodes
                </span>
                <span className="text-[10px] text-muted-foreground">
                  Str: {net.strength}%
                </span>
              </div>
            </button>
          ))}

          {/* Legend */}
          <div className="mt-4 pt-4 border-t border-border/30">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">
              Node Types
            </h3>
            <div className="space-y-1 px-2">
              {Object.entries(nodeTypeColors).map(([type, color]) => (
                <div key={type} className="flex items-center gap-2 text-[11px] text-muted-foreground">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                  <span className="capitalize">{type.replace('_', ' ')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Graph + Details */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Network Graph */}
          <div className="flex-1 glass-card overflow-hidden relative">
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
              <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-background/80 backdrop-blur border border-border/50">
                {selectedNetwork.name}
              </span>
              <span className={cn("text-[10px] px-2 py-1 rounded-lg border font-medium", getRiskBadgeClass(selectedNetwork.threatLevel))}>
                {selectedNetwork.threatLevel.toUpperCase()} THREAT
              </span>
            </div>
            <NetworkGraph
              network={selectedNetwork}
              onNodeSelect={setSelectedNode}
              selectedNode={selectedNode}
            />
          </div>

          {/* Bottom panels */}
          <div className="grid grid-cols-2 gap-4 h-52">
            {/* AI Insight */}
            <div className="glass-card p-4 overflow-y-auto">
              <h3 className="text-xs font-semibold flex items-center gap-1.5 mb-2">
                <Brain className="w-3.5 h-3.5 text-purple-400" />
                AI Intelligence Insight
              </h3>
              <p className="text-[12px] text-muted-foreground leading-relaxed">
                {selectedNetwork.aiInsight}
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-md bg-secondary/50">
                  <p className="text-lg font-bold text-primary">{selectedNetwork.nodes.length}</p>
                  <p className="text-[9px] text-muted-foreground">Entities</p>
                </div>
                <div className="p-2 rounded-md bg-secondary/50">
                  <p className="text-lg font-bold text-amber-400">{selectedNetwork.edges.length}</p>
                  <p className="text-[9px] text-muted-foreground">Connections</p>
                </div>
                <div className="p-2 rounded-md bg-secondary/50">
                  <p className="text-lg font-bold text-red-400">{formatCurrency(selectedNetwork.estimatedLoss)}</p>
                  <p className="text-[9px] text-muted-foreground">Est. Loss</p>
                </div>
              </div>
            </div>

            {/* Entity Details */}
            <div className="glass-card p-4 overflow-y-auto">
              <h3 className="text-xs font-semibold flex items-center gap-1.5 mb-2">
                <Users className="w-3.5 h-3.5 text-blue-400" />
                {selectedNode ? "Entity Details" : "Select a node"}
              </h3>
              {selectedNode ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: nodeTypeColors[selectedNode.type] }} />
                    <span className="text-sm font-semibold">{selectedNode.label}</span>
                    <span className={cn("text-[9px] px-1.5 py-0.5 rounded border font-medium", getRiskBadgeClass(selectedNode.risk))}>
                      {selectedNode.risk.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-[10px] text-muted-foreground capitalize">Type: {selectedNode.type.replace('_', ' ')}</p>
                  {selectedNode.centrality !== undefined && (
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="text-muted-foreground">Centrality:</span>
                      <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${selectedNode.centrality * 100}%` }} />
                      </div>
                      <span className="font-mono">{selectedNode.centrality.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="space-y-1 mt-2">
                    {Object.entries(selectedNode.details).map(([key, val]) => (
                      <div key={key} className="flex justify-between text-[11px]">
                        <span className="text-muted-foreground capitalize">{key.replace(/_/g, ' ')}:</span>
                        <span className="font-medium">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground/60">Click on a node in the graph to view its details, centrality scores, and connected entities.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
