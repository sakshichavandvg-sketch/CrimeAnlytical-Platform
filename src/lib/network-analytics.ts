import Graph from 'graphology';
import { degreeCentrality } from 'graphology-metrics/centrality/degree';
import betweennessCentrality from 'graphology-metrics/centrality/betweenness';
import louvain from 'graphology-communities-louvain';
import { CriminalNetwork, NetworkNode, NetworkEdge } from '../data/criminal-networks';

export function enrichNetworkWithAnalytics(network: CriminalNetwork): CriminalNetwork {
  const graph = new Graph({ type: 'undirected', multi: true });

  network.nodes.forEach(node => {
    graph.addNode(node.id, { ...node });
  });

  network.edges.forEach((edge, i) => {
    if (graph.hasNode(edge.source) && graph.hasNode(edge.target)) {
      graph.addEdgeWithKey(`edge-${i}`, edge.source, edge.target, { type: edge.type, weight: edge.weight });
    }
  });

  if (graph.order === 0) return network;

  const degree = degreeCentrality(graph);
  const betweenness = betweennessCentrality(graph);

  // Compute Communities
  const communities = louvain(graph);

  const enrichedNodes = network.nodes.map(node => {
    const influenceScore = (degree[node.id] * 0.4) + (betweenness[node.id] * 0.6);
    
    return {
      ...node,
      centrality: influenceScore,
      community: communities[node.id],
      details: {
        ...node.details,
        Degree: degree[node.id].toFixed(2),
        Betweenness: betweenness[node.id].toFixed(2),
      }
    };
  });

  return {
    ...network,
    nodes: enrichedNodes
  };
}
