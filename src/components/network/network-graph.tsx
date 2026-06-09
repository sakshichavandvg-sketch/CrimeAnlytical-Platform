"use client";

import { useEffect, useRef, useCallback } from "react";
import * as d3 from "d3";
import { type CriminalNetwork, type NetworkNode, nodeTypeColors, edgeTypeStyles } from "@/data/criminal-networks";

interface NetworkGraphProps {
  network: CriminalNetwork;
  onNodeSelect: (node: NetworkNode | null) => void;
  selectedNode: NetworkNode | null;
}

interface SimNode extends d3.SimulationNodeDatum {
  id: string;
  label: string;
  type: NetworkNode['type'];
  risk: NetworkNode['risk'];
  centrality?: number;
  details: Record<string, string>;
  community?: number;
}

interface SimLink extends d3.SimulationLinkDatum<SimNode> {
  type: string;
  weight: number;
  label: string;
}

function getLinkId(linkProp: string | number | SimNode): string {
  if (typeof linkProp === "object" && linkProp !== null) {
    return (linkProp as SimNode).id;
  }
  return String(linkProp);
}

export default function NetworkGraph({ network, onNodeSelect, selectedNode }: NetworkGraphProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const drawGraph = useCallback(() => {
    if (!svgRef.current || !containerRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    svg.attr("width", width).attr("height", height);

    // Create deep copies of nodes and edges for D3 mutation
    const nodes: SimNode[] = network.nodes.map(n => ({ ...n }));
    const links: SimLink[] = network.edges.map(e => ({
      source: e.source,
      target: e.target,
      type: e.type,
      weight: e.weight,
      label: e.label,
    }));

    // Create zoom behavior
    const g = svg.append("g");
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.3, 4])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });
    svg.call(zoom);

    // Initial zoom to center
    svg.call(zoom.transform, d3.zoomIdentity.translate(width / 2, height / 2).scale(0.8));

    // Create simulation
    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink<SimNode, SimLink>(links).id(d => d.id).distance(100).strength(d => d.weight * 0.5))
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(0, 0))
      .force("collision", d3.forceCollide().radius(30));

    // Draw links
    const link = g.append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("class", "network-link")
      .attr("stroke", d => edgeTypeStyles[d.type as keyof typeof edgeTypeStyles]?.color || "#475569")
      .attr("stroke-width", d => Math.max(1, d.weight * 3))
      .attr("stroke-dasharray", d => edgeTypeStyles[d.type as keyof typeof edgeTypeStyles]?.dasharray || "0");

    // Draw link labels on hover
    const linkLabels = g.append("g")
      .selectAll("text")
      .data(links)
      .join("text")
      .attr("class", "link-label")
      .attr("text-anchor", "middle")
      .attr("font-size", "8px")
      .attr("fill", "#64748b")
      .attr("opacity", 0)
      .text(d => d.label.substring(0, 30));

    // Draw node groups
    const nodeGroup = g.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .attr("class", "network-node")
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .call(d3.drag<any, SimNode>()
        .on("start", (event: d3.D3DragEvent<SVGGElement, SimNode, SimNode>, d: SimNode) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (event: d3.D3DragEvent<SVGGElement, SimNode, SimNode>, d: SimNode) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on("end", (event: d3.D3DragEvent<SVGGElement, SimNode, SimNode>, d: SimNode) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        })
      );

    // Node glow
    nodeGroup.append("circle")
      .attr("r", d => getNodeRadius(d) + 4)
      .attr("fill", d => nodeTypeColors[d.type])
      .attr("opacity", 0.15)
      .attr("filter", "blur(4px)");

    // Node circles
    nodeGroup.append("circle")
      .attr("r", d => getNodeRadius(d))
      .attr("fill", d => nodeTypeColors[d.type])
      .attr("stroke", "#0f172a")
      .attr("stroke-width", 2)
      .attr("opacity", 0.9);

    // Node icons (first letter)
    nodeGroup.append("text")
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "central")
      .attr("font-size", d => d.type === 'criminal' ? "10px" : "8px")
      .attr("font-weight", "bold")
      .attr("fill", "#fff")
      .text(d => {
        if (d.type === 'criminal') return d.label.split(' ').map(w => w[0]).join('');
        if (d.type === 'phone') return '📱';
        if (d.type === 'bank_account') return '🏦';
        if (d.type === 'vehicle') return '🚗';
        if (d.type === 'address') return '📍';
        if (d.type === 'organization') return '🏢';
        return '?';
      });

    // Node labels
    nodeGroup.append("text")
      .attr("y", d => getNodeRadius(d) + 14)
      .attr("text-anchor", "middle")
      .attr("font-size", "9px")
      .attr("fill", "#94a3b8")
      .attr("font-weight", "500")
      .text(d => d.label.length > 18 ? d.label.substring(0, 18) + '…' : d.label);

    // Click handler
    nodeGroup.on("click", (event, d) => {
      event.stopPropagation();
      const originalNode = network.nodes.find(n => n.id === d.id);
      if (originalNode) onNodeSelect(originalNode);

      // Highlight connected nodes
      const connectedIds = new Set<string>();
      connectedIds.add(d.id);
      links.forEach(l => {
        const sourceId = getLinkId(l.source);
        const targetId = getLinkId(l.target);
        if (sourceId === d.id) connectedIds.add(targetId);
        if (targetId === d.id) connectedIds.add(sourceId);
      });

      nodeGroup.select("circle:nth-child(2)")
        .attr("opacity", nd => connectedIds.has(nd.id) ? 1 : 0.2);
      link.attr("opacity", l => {
        const sourceId = getLinkId(l.source);
        const targetId = getLinkId(l.target);
        return sourceId === d.id || targetId === d.id ? 1 : 0.1;
      });
    });

    // Click on background to deselect
    svg.on("click", () => {
      onNodeSelect(null);
      nodeGroup.select("circle:nth-child(2)").attr("opacity", 0.9);
      link.attr("opacity", 0.6);
    });

    // Hover effects
    nodeGroup
      .on("mouseenter", (event, d) => {
        linkLabels
          .attr("opacity", l => {
            const sourceId = getLinkId(l.source);
            const targetId = getLinkId(l.target);
            return sourceId === d.id || targetId === d.id ? 1 : 0;
          });
      })
      .on("mouseleave", () => {
        linkLabels.attr("opacity", 0);
      });

    // Simulation tick
    simulation.on("tick", () => {
      link
        .attr("x1", d => (d.source as SimNode).x!)
        .attr("y1", d => (d.source as SimNode).y!)
        .attr("x2", d => (d.target as SimNode).x!)
        .attr("y2", d => (d.target as SimNode).y!);

      linkLabels
        .attr("x", d => ((d.source as SimNode).x! + (d.target as SimNode).x!) / 2)
        .attr("y", d => ((d.source as SimNode).y! + (d.target as SimNode).y!) / 2);

      nodeGroup.attr("transform", d => `translate(${d.x},${d.y})`);
    });

    return () => {
      simulation.stop();
    };
  }, [network, onNodeSelect]);

  useEffect(() => {
    const cleanup = drawGraph();
    return cleanup;
  }, [drawGraph]);

  // Redraw on resize
  useEffect(() => {
    const observer = new ResizeObserver(() => drawGraph());
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [drawGraph]);

  return (
    <div ref={containerRef} className="w-full h-full">
      <svg ref={svgRef} className="w-full h-full" />
    </div>
  );
}

function getNodeRadius(node: SimNode): number {
  const base = node.type === 'criminal' ? 16 : 12;
  const centralityBonus = (node.centrality || 0) * 8;
  return base + centralityBonus;
}
