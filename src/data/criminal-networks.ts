// CrimeVision AI — Criminal Network Synthetic Data

export interface NetworkNode {
  id: string;
  label: string;
  type: 'criminal' | 'phone' | 'bank_account' | 'vehicle' | 'address' | 'organization';
  risk: 'low' | 'medium' | 'high';
  details: Record<string, string>;
  centrality?: number;
  community?: number;
}

export interface NetworkEdge {
  source: string;
  target: string;
  type: 'calls' | 'financial' | 'shared_address' | 'shared_vehicle' | 'associate' | 'member';
  weight: number;
  label: string;
}

export interface CriminalNetwork {
  id: string;
  name: string;
  type: string;
  description: string;
  threatLevel: 'low' | 'medium' | 'high' | 'critical';
  nodes: NetworkNode[];
  edges: NetworkEdge[];
  aiInsight: string;
  detectedDate: string;
  activeDistricts: string[];
  estimatedLoss: number;
  strength: number; // 0–100
}

export const criminalNetworks: CriminalNetwork[] = [
  {
    id: "NET-001",
    name: "Bengaluru Cyber Fraud Ring",
    type: "Cyber Crime Syndicate",
    description: "Organized UPI and OTP fraud network operating across Bengaluru with connections to interstate handlers. Uses social engineering and fake call centers.",
    threatLevel: "critical",
    strength: 87,
    detectedDate: "2026-03-15",
    activeDistricts: ["Bengaluru Urban", "Bengaluru Rural", "Tumakuru"],
    estimatedLoss: 45000000,
    aiInsight: "Suspect Rajesh Kumar (N1) acts as the central coordinator connecting 14 individuals within this fraud network. He has the highest betweenness centrality (0.82), controlling information flow between the call center operators and money mule networks. Disrupting this node would fragment the network into 4 isolated clusters.",
    nodes: [
      { id: "N1", label: "Rajesh Kumar", type: "criminal", risk: "high", centrality: 0.82, community: 0, details: { age: "34", alias: "RK Boss", arrests: "3", specialization: "Social Engineering" } },
      { id: "N2", label: "Priya Sharma", type: "criminal", risk: "high", centrality: 0.65, community: 0, details: { age: "28", alias: "Priya Tech", arrests: "2", specialization: "SIM Cloning" } },
      { id: "N3", label: "Arjun Reddy", type: "criminal", risk: "medium", centrality: 0.45, community: 1, details: { age: "31", alias: "Arjun Caller", arrests: "1", specialization: "Call Center Ops" } },
      { id: "N4", label: "Suresh Babu", type: "criminal", risk: "high", centrality: 0.58, community: 0, details: { age: "42", alias: "Money Man", arrests: "4", specialization: "Money Laundering" } },
      { id: "N5", label: "Deepa Nair", type: "criminal", risk: "medium", centrality: 0.35, community: 1, details: { age: "26", alias: "Deepa", arrests: "1", specialization: "Identity Theft" } },
      { id: "N6", label: "Vikram Singh", type: "criminal", risk: "medium", centrality: 0.42, community: 2, details: { age: "38", alias: "Vicky", arrests: "2", specialization: "Fake Documents" } },
      { id: "N7", label: "Kavitha M", type: "criminal", risk: "low", centrality: 0.22, community: 1, details: { age: "24", alias: "Kavi", arrests: "0", specialization: "Data Entry" } },
      { id: "N8", label: "+91-98456-XXXXX", type: "phone", risk: "high", centrality: 0.55, community: 0, details: { carrier: "Airtel", registered_to: "Fake ID", call_count: "342" } },
      { id: "N9", label: "+91-87654-XXXXX", type: "phone", risk: "medium", centrality: 0.30, community: 1, details: { carrier: "Jio", registered_to: "Fake ID", call_count: "156" } },
      { id: "N10", label: "HDFC-XXXX4521", type: "bank_account", risk: "high", centrality: 0.48, community: 0, details: { bank: "HDFC", type: "Savings", suspicious_txns: "47", total_flow: "₹1.2 Cr" } },
      { id: "N11", label: "SBI-XXXX7832", type: "bank_account", risk: "medium", centrality: 0.28, community: 2, details: { bank: "SBI", type: "Current", suspicious_txns: "23", total_flow: "₹45 L" } },
      { id: "N12", label: "KA-01-AB-1234", type: "vehicle", risk: "medium", centrality: 0.18, community: 0, details: { type: "Car", model: "Swift Dzire", registered_to: "Rajesh Kumar" } },
      { id: "N13", label: "HSR Layout Office", type: "address", risk: "high", centrality: 0.40, community: 0, details: { address: "3rd Floor, HSR Layout Sector 2", type: "Call Center", surveillance: "Active" } },
      { id: "N14", label: "TechFraud Solutions", type: "organization", risk: "high", centrality: 0.52, community: 0, details: { type: "Shell Company", registered: "2024", status: "Under Investigation" } },
    ],
    edges: [
      { source: "N1", target: "N2", type: "associate", weight: 0.9, label: "Close associates, co-accused in 2 cases" },
      { source: "N1", target: "N3", type: "calls", weight: 0.7, label: "342 calls in 6 months" },
      { source: "N1", target: "N4", type: "financial", weight: 0.85, label: "₹45L transferred" },
      { source: "N1", target: "N8", type: "calls", weight: 0.8, label: "Primary phone" },
      { source: "N1", target: "N12", type: "shared_vehicle", weight: 0.5, label: "Registered owner" },
      { source: "N1", target: "N13", type: "shared_address", weight: 0.7, label: "Office operator" },
      { source: "N1", target: "N14", type: "member", weight: 0.9, label: "Director" },
      { source: "N2", target: "N5", type: "associate", weight: 0.6, label: "Known associates" },
      { source: "N2", target: "N8", type: "calls", weight: 0.65, label: "156 calls" },
      { source: "N2", target: "N10", type: "financial", weight: 0.7, label: "Account access" },
      { source: "N3", target: "N5", type: "associate", weight: 0.5, label: "Call center colleagues" },
      { source: "N3", target: "N7", type: "associate", weight: 0.4, label: "Recruited by N3" },
      { source: "N3", target: "N9", type: "calls", weight: 0.6, label: "Operational phone" },
      { source: "N3", target: "N13", type: "shared_address", weight: 0.7, label: "Works here" },
      { source: "N4", target: "N6", type: "financial", weight: 0.6, label: "₹12L transferred" },
      { source: "N4", target: "N10", type: "financial", weight: 0.9, label: "Primary mule account" },
      { source: "N4", target: "N11", type: "financial", weight: 0.7, label: "Secondary account" },
      { source: "N5", target: "N7", type: "associate", weight: 0.3, label: "Roommates" },
      { source: "N6", target: "N11", type: "financial", weight: 0.5, label: "Document charges" },
      { source: "N6", target: "N14", type: "member", weight: 0.4, label: "Contractor" },
    ],
  },
  {
    id: "NET-002",
    name: "North Karnataka Drug Network",
    type: "Drug Trafficking",
    description: "Interstate drug trafficking network smuggling ganja from Andhra Pradesh through North Karnataka districts. Uses highway transport routes.",
    threatLevel: "high",
    strength: 72,
    detectedDate: "2026-01-22",
    activeDistricts: ["Kalaburagi", "Raichur", "Yadgir", "Ballari"],
    estimatedLoss: 15000000,
    aiInsight: "Mohammed Farooq (N15) serves as the border liaison connecting AP suppliers with Karnataka distributors. The network shows a classic hub-and-spoke pattern with 3 distribution clusters. Increased activity correlates with festival seasons — 40% surge during Dussehra period.",
    nodes: [
      { id: "N15", label: "Mohammed Farooq", type: "criminal", risk: "high", centrality: 0.78, community: 0, details: { age: "45", alias: "Farooq Bhai", arrests: "5", specialization: "Supply Chain" } },
      { id: "N16", label: "Ravi Naik", type: "criminal", risk: "high", centrality: 0.62, community: 0, details: { age: "36", alias: "Ravi Transport", arrests: "3", specialization: "Transport" } },
      { id: "N17", label: "Basavaraj G", type: "criminal", risk: "medium", centrality: 0.45, community: 1, details: { age: "29", alias: "Basu", arrests: "2", specialization: "Distribution" } },
      { id: "N18", label: "Lakshmi Devi", type: "criminal", risk: "medium", centrality: 0.38, community: 1, details: { age: "33", alias: "Lakshmi", arrests: "1", specialization: "Local Sales" } },
      { id: "N19", label: "Santosh Y", type: "criminal", risk: "low", centrality: 0.25, community: 2, details: { age: "22", alias: "Sandy", arrests: "1", specialization: "Courier" } },
      { id: "N20", label: "KA-33-CD-5678", type: "vehicle", risk: "high", centrality: 0.35, community: 0, details: { type: "Truck", model: "Tata Ace", registered_to: "Shell Company" } },
      { id: "N21", label: "Canara-XXXX9012", type: "bank_account", risk: "medium", centrality: 0.32, community: 0, details: { bank: "Canara Bank", type: "Current", suspicious_txns: "18", total_flow: "₹28 L" } },
      { id: "N22", label: "NH-44 Warehouse", type: "address", risk: "high", centrality: 0.42, community: 0, details: { address: "NH-44 near Kalaburagi bypass", type: "Storage", surveillance: "Active" } },
      { id: "N23", label: "+91-99001-XXXXX", type: "phone", risk: "high", centrality: 0.50, community: 0, details: { carrier: "Vi", registered_to: "Fake ID", call_count: "267" } },
    ],
    edges: [
      { source: "N15", target: "N16", type: "associate", weight: 0.85, label: "Long-term partners" },
      { source: "N15", target: "N17", type: "associate", weight: 0.6, label: "Distributor" },
      { source: "N15", target: "N22", type: "shared_address", weight: 0.8, label: "Warehouse operator" },
      { source: "N15", target: "N23", type: "calls", weight: 0.75, label: "Primary contact" },
      { source: "N15", target: "N21", type: "financial", weight: 0.7, label: "Account holder" },
      { source: "N16", target: "N20", type: "shared_vehicle", weight: 0.9, label: "Primary driver" },
      { source: "N16", target: "N19", type: "associate", weight: 0.5, label: "Recruited courier" },
      { source: "N17", target: "N18", type: "associate", weight: 0.6, label: "Local network" },
      { source: "N17", target: "N22", type: "shared_address", weight: 0.5, label: "Pickup point" },
      { source: "N18", target: "N19", type: "associate", weight: 0.4, label: "Delivery chain" },
    ],
  },
  {
    id: "NET-003",
    name: "Real Estate Fraud Syndicate",
    type: "Financial Crime",
    description: "Organized property fraud ring creating fake documents to sell government land and agricultural property to unsuspecting buyers in Mysuru and surrounding districts.",
    threatLevel: "high",
    strength: 65,
    detectedDate: "2026-04-10",
    activeDistricts: ["Mysuru", "Mandya", "Hassan", "Chamarajanagara"],
    estimatedLoss: 85000000,
    aiInsight: "Nagesh Rao (N24) orchestrates the document forgery pipeline while Rekha M (N27) acts as the front-facing agent. Financial analysis reveals ₹8.5 Cr in fraudulent transactions routed through 3 shell companies. The network has defrauded 23 identified victims.",
    nodes: [
      { id: "N24", label: "Nagesh Rao", type: "criminal", risk: "high", centrality: 0.75, community: 0, details: { age: "52", alias: "Rao Sir", arrests: "2", specialization: "Document Forgery" } },
      { id: "N25", label: "Ganesh Hegde", type: "criminal", risk: "high", centrality: 0.60, community: 0, details: { age: "44", alias: "GH", arrests: "3", specialization: "Land Broker" } },
      { id: "N26", label: "Meena Kumari", type: "criminal", risk: "medium", centrality: 0.40, community: 1, details: { age: "38", alias: "Meena", arrests: "1", specialization: "Notary Fraud" } },
      { id: "N27", label: "Rekha M", type: "criminal", risk: "medium", centrality: 0.55, community: 0, details: { age: "35", alias: "Rekha Agent", arrests: "1", specialization: "Sales Agent" } },
      { id: "N28", label: "Prasad R", type: "criminal", risk: "low", centrality: 0.28, community: 1, details: { age: "30", alias: "Prasad", arrests: "0", specialization: "IT Support" } },
      { id: "N29", label: "ICICI-XXXX3456", type: "bank_account", risk: "high", centrality: 0.45, community: 0, details: { bank: "ICICI", type: "Current", suspicious_txns: "34", total_flow: "₹3.2 Cr" } },
      { id: "N30", label: "Horizon Properties", type: "organization", risk: "high", centrality: 0.50, community: 0, details: { type: "Shell Company", registered: "2023", status: "Under Investigation" } },
      { id: "N31", label: "MG Road Office", type: "address", risk: "medium", centrality: 0.35, community: 0, details: { address: "MG Road, Mysuru", type: "Office", surveillance: "Active" } },
    ],
    edges: [
      { source: "N24", target: "N25", type: "associate", weight: 0.85, label: "Business partners since 2020" },
      { source: "N24", target: "N26", type: "associate", weight: 0.6, label: "Document supplier" },
      { source: "N24", target: "N30", type: "member", weight: 0.9, label: "Shadow director" },
      { source: "N24", target: "N29", type: "financial", weight: 0.8, label: "Account signatory" },
      { source: "N25", target: "N27", type: "associate", weight: 0.7, label: "Sales pipeline" },
      { source: "N25", target: "N31", type: "shared_address", weight: 0.6, label: "Office user" },
      { source: "N26", target: "N28", type: "associate", weight: 0.4, label: "Technical support" },
      { source: "N27", target: "N30", type: "member", weight: 0.5, label: "Listed agent" },
      { source: "N27", target: "N31", type: "shared_address", weight: 0.7, label: "Works here" },
      { source: "N28", target: "N29", type: "financial", weight: 0.3, label: "IT services billing" },
    ],
  },
  {
    id: "NET-004",
    name: "Vehicle Theft Gang",
    type: "Organized Theft",
    description: "Inter-state vehicle theft ring stealing two-wheelers and cars from Bengaluru, altering VIN numbers, and selling in neighboring states.",
    threatLevel: "medium",
    strength: 58,
    detectedDate: "2026-02-18",
    activeDistricts: ["Bengaluru Urban", "Ramanagara", "Kolar", "Chikballapura"],
    estimatedLoss: 12000000,
    aiInsight: "Manjunath K (N32) leads the theft operations while Irfan (N34) handles vehicle modification. The gang operates primarily between 11 PM and 4 AM, targeting residential areas. Pattern analysis shows 68% of thefts occur on weekends near metro construction zones.",
    nodes: [
      { id: "N32", label: "Manjunath K", type: "criminal", risk: "high", centrality: 0.70, community: 0, details: { age: "29", alias: "Manju Rider", arrests: "4", specialization: "Vehicle Theft" } },
      { id: "N33", label: "Syed Imran", type: "criminal", risk: "medium", centrality: 0.50, community: 0, details: { age: "25", alias: "Imran", arrests: "2", specialization: "Lockpicking" } },
      { id: "N34", label: "Irfan Sheikh", type: "criminal", risk: "medium", centrality: 0.55, community: 1, details: { age: "40", alias: "Mechanic", arrests: "3", specialization: "VIN Alteration" } },
      { id: "N35", label: "Raju D", type: "criminal", risk: "low", centrality: 0.30, community: 0, details: { age: "22", alias: "Raju", arrests: "1", specialization: "Lookout" } },
      { id: "N36", label: "Peenya Workshop", type: "address", risk: "high", centrality: 0.40, community: 1, details: { address: "Peenya Industrial Area", type: "Workshop", surveillance: "Active" } },
      { id: "N37", label: "KA-05-EF-9012", type: "vehicle", risk: "medium", centrality: 0.25, community: 0, details: { type: "Car", model: "Alto 800", registered_to: "Fake Name" } },
    ],
    edges: [
      { source: "N32", target: "N33", type: "associate", weight: 0.8, label: "Theft team" },
      { source: "N32", target: "N34", type: "associate", weight: 0.7, label: "Modification partner" },
      { source: "N32", target: "N35", type: "associate", weight: 0.5, label: "Recruited lookout" },
      { source: "N32", target: "N37", type: "shared_vehicle", weight: 0.6, label: "Transport vehicle" },
      { source: "N33", target: "N35", type: "associate", weight: 0.4, label: "Field team" },
      { source: "N34", target: "N36", type: "shared_address", weight: 0.9, label: "Workshop operator" },
    ],
  },
  {
    id: "NET-005",
    name: "Investment Scam Network",
    type: "Financial Crime",
    description: "Ponzi scheme operation promising high returns on cryptocurrency investments. Operating through WhatsApp groups and social media campaigns targeting professionals.",
    threatLevel: "critical",
    strength: 81,
    detectedDate: "2026-05-02",
    activeDistricts: ["Bengaluru Urban", "Mysuru", "Dharwad", "Dakshina Kannada"],
    estimatedLoss: 120000000,
    aiInsight: "Anil Desai (N38) is the mastermind behind the ₹12 Cr ponzi scheme. Network analysis reveals 3 layers: recruitment (social media), collection (UPI/bank), and laundering (crypto). The scheme recruited 450+ victims through a referral pyramid. Community detection shows 2 distinct operational clusters — one for victim acquisition and another for fund movement.",
    nodes: [
      { id: "N38", label: "Anil Desai", type: "criminal", risk: "high", centrality: 0.88, community: 0, details: { age: "47", alias: "Crypto King", arrests: "1", specialization: "Ponzi Scheme" } },
      { id: "N39", label: "Swathi Rao", type: "criminal", risk: "high", centrality: 0.62, community: 0, details: { age: "32", alias: "Swathi", arrests: "1", specialization: "Social Media Marketing" } },
      { id: "N40", label: "Karthik N", type: "criminal", risk: "medium", centrality: 0.48, community: 1, details: { age: "28", alias: "Karthik Crypto", arrests: "0", specialization: "Crypto Trading" } },
      { id: "N41", label: "Pooja S", type: "criminal", risk: "low", centrality: 0.30, community: 0, details: { age: "25", alias: "Pooja", arrests: "0", specialization: "Recruiter" } },
      { id: "N42", label: "Axis-XXXX6789", type: "bank_account", risk: "high", centrality: 0.50, community: 0, details: { bank: "Axis Bank", type: "Current", suspicious_txns: "89", total_flow: "₹5.8 Cr" } },
      { id: "N43", label: "CryptoMax India", type: "organization", risk: "high", centrality: 0.55, community: 0, details: { type: "Unregistered Company", registered: "2025", status: "Absconding" } },
      { id: "N44", label: "Indiranagar Office", type: "address", risk: "high", centrality: 0.38, community: 0, details: { address: "100 Ft Road, Indiranagar", type: "Office", surveillance: "Closed" } },
      { id: "N45", label: "+91-77889-XXXXX", type: "phone", risk: "high", centrality: 0.45, community: 0, details: { carrier: "Airtel", registered_to: "Fake ID", call_count: "523" } },
    ],
    edges: [
      { source: "N38", target: "N39", type: "associate", weight: 0.9, label: "Co-founders" },
      { source: "N38", target: "N40", type: "associate", weight: 0.7, label: "Technical handler" },
      { source: "N38", target: "N42", type: "financial", weight: 0.95, label: "Primary account" },
      { source: "N38", target: "N43", type: "member", weight: 0.95, label: "Founder" },
      { source: "N38", target: "N44", type: "shared_address", weight: 0.7, label: "Office operator" },
      { source: "N38", target: "N45", type: "calls", weight: 0.8, label: "Primary phone" },
      { source: "N39", target: "N41", type: "associate", weight: 0.6, label: "Recruitment manager" },
      { source: "N39", target: "N43", type: "member", weight: 0.7, label: "Marketing head" },
      { source: "N39", target: "N44", type: "shared_address", weight: 0.5, label: "Works here" },
      { source: "N40", target: "N42", type: "financial", weight: 0.7, label: "Crypto conversion" },
      { source: "N41", target: "N45", type: "calls", weight: 0.5, label: "WhatsApp groups" },
    ],
  },
];

export function getAllNetworkNodes(): NetworkNode[] {
  return criminalNetworks.flatMap(n => n.nodes);
}

export function getAllNetworkEdges(): NetworkEdge[] {
  return criminalNetworks.flatMap(n => n.edges);
}

export const nodeTypeColors: Record<NetworkNode['type'], string> = {
  criminal: '#ef4444',
  phone: '#3b82f6',
  bank_account: '#22c55e',
  vehicle: '#f59e0b',
  address: '#a855f7',
  organization: '#f97316',
};

export const edgeTypeStyles: Record<NetworkEdge['type'], { color: string; dasharray: string }> = {
  calls: { color: '#60a5fa', dasharray: '5,5' },
  financial: { color: '#34d399', dasharray: '0' },
  shared_address: { color: '#c084fc', dasharray: '3,3' },
  shared_vehicle: { color: '#fbbf24', dasharray: '8,4' },
  associate: { color: '#94a3b8', dasharray: '0' },
  member: { color: '#fb923c', dasharray: '0' },
};
