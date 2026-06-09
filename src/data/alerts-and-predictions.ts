// CrimeVision AI — Alerts, Anomalies, Predictions, and Patrol Data

export interface Alert {
  id: string;
  type: 'spike' | 'hotspot' | 'network' | 'offender' | 'anomaly' | 'pattern';
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  district: string;
  timestamp: string;
  isRead: boolean;
  actionRequired: boolean;
}

export const alerts: Alert[] = [
  { id: "ALT-001", type: "spike", severity: "critical", title: "Cybercrime Surge Detected", description: "UPI fraud cases increased 340% in Electronic City area over the past 72 hours. 23 new cases reported matching the same modus operandi.", district: "Bengaluru Urban", timestamp: "2026-06-08T14:23:00", isRead: false, actionRequired: true },
  { id: "ALT-002", type: "hotspot", severity: "high", title: "New Theft Hotspot Emerging", description: "Vehicle theft cluster forming in Whitefield-Marathahalli corridor. 12 incidents in 5 days — 3x above baseline.", district: "Bengaluru Urban", timestamp: "2026-06-08T12:45:00", isRead: false, actionRequired: true },
  { id: "ALT-003", type: "network", severity: "critical", title: "Criminal Network Expansion", description: "Bengaluru Cyber Fraud Ring (NET-001) has added 3 new nodes. Financial transactions to 2 new bank accounts detected.", district: "Bengaluru Urban", timestamp: "2026-06-08T11:30:00", isRead: false, actionRequired: true },
  { id: "ALT-004", type: "offender", severity: "high", title: "Repeat Offender Released", description: "High-risk offender Manjunath K (OFF-0032, Risk Score: 87) released on bail. Last known for vehicle theft ring leadership.", district: "Bengaluru Urban", timestamp: "2026-06-08T09:15:00", isRead: true, actionRequired: false },
  { id: "ALT-005", type: "anomaly", severity: "medium", title: "Unusual Pattern: Kalaburagi", description: "Burglary cases in Kalaburagi district show 180% increase compared to seasonal average. Investigating correlation with recent festival period.", district: "Kalaburagi", timestamp: "2026-06-07T22:00:00", isRead: true, actionRequired: false },
  { id: "ALT-006", type: "pattern", severity: "high", title: "Organized Crime Indicator", description: "Investment fraud campaigns matching CryptoMax India pattern detected in 3 new districts. 15 complaints received with identical scheme structure.", district: "Mysuru", timestamp: "2026-06-07T18:30:00", isRead: false, actionRequired: true },
  { id: "ALT-007", type: "spike", severity: "medium", title: "Chain Snatching Increase", description: "Chain snatching incidents near temple areas in Hassan increased 45% during morning hours (6-9 AM).", district: "Hassan", timestamp: "2026-06-07T16:00:00", isRead: true, actionRequired: false },
  { id: "ALT-008", type: "hotspot", severity: "medium", title: "Drug Activity Hotspot", description: "Increased drug-related activities detected near college campuses in Dharwad. 8 arrests in past 2 weeks.", district: "Dharwad", timestamp: "2026-06-07T14:20:00", isRead: true, actionRequired: false },
  { id: "ALT-009", type: "anomaly", severity: "low", title: "Weekend Pattern Shift", description: "Crime distribution shows unusual shift from weekends to weekdays in Dakshina Kannada. Monitoring for trend confirmation.", district: "Dakshina Kannada", timestamp: "2026-06-07T10:00:00", isRead: true, actionRequired: false },
  { id: "ALT-010", type: "offender", severity: "high", title: "Absconding Offender Sighted", description: "Known absconder Rajesh Kumar (OFF-0001, linked to NET-001) potentially sighted near Electronic City. Verification pending.", district: "Bengaluru Urban", timestamp: "2026-06-08T15:10:00", isRead: false, actionRequired: true },
];

export interface PatrolRecommendation {
  id: string;
  area: string;
  district: string;
  priority: 'critical' | 'high' | 'medium';
  recommendedDays: string[];
  recommendedTime: string;
  reason: string;
  crimeType: string;
  changePercent: number;
  resourcesNeeded: number;
  lat: number;
  lng: number;
}

export const patrolRecommendations: PatrolRecommendation[] = [
  { id: "PAT-001", area: "Electronic City Phase 1 & 2", district: "Bengaluru Urban", priority: "critical", recommendedDays: ["Friday", "Saturday", "Sunday"], recommendedTime: "8 PM – 2 AM", reason: "Vehicle theft increased 32%. Cybercrime calls peak during these hours.", crimeType: "Vehicle Theft / Cybercrime", changePercent: 32, resourcesNeeded: 8, lat: 12.839, lng: 77.677 },
  { id: "PAT-002", area: "Whitefield Main Road Corridor", district: "Bengaluru Urban", priority: "high", recommendedDays: ["Monday", "Wednesday", "Friday"], recommendedTime: "10 PM – 4 AM", reason: "Chain snatching and robbery cluster forming. 3x above baseline.", crimeType: "Robbery / Snatching", changePercent: 200, resourcesNeeded: 6, lat: 12.969, lng: 77.750 },
  { id: "PAT-003", area: "Koramangala 4th & 5th Block", district: "Bengaluru Urban", priority: "high", recommendedDays: ["Thursday", "Friday", "Saturday"], recommendedTime: "9 PM – 1 AM", reason: "Assault and eve-teasing complaints surging near nightlife establishments.", crimeType: "Assault", changePercent: 45, resourcesNeeded: 4, lat: 12.934, lng: 77.626 },
  { id: "PAT-004", area: "Kalaburagi Market Area", district: "Kalaburagi", priority: "medium", recommendedDays: ["Saturday", "Sunday"], recommendedTime: "6 PM – 11 PM", reason: "Pickpocketing and theft during weekly market days.", crimeType: "Theft", changePercent: 28, resourcesNeeded: 4, lat: 17.330, lng: 76.834 },
  { id: "PAT-005", area: "Mysuru Palace Surroundings", district: "Mysuru", priority: "medium", recommendedDays: ["Daily"], recommendedTime: "4 PM – 9 PM", reason: "Tourist-targeting fraud and mobile theft during peak visitor hours.", crimeType: "Fraud / Mobile Theft", changePercent: 22, resourcesNeeded: 3, lat: 12.305, lng: 76.655 },
  { id: "PAT-006", area: "NH-44 Highway Stretch", district: "Raichur", priority: "high", recommendedDays: ["Wednesday", "Thursday", "Friday"], recommendedTime: "11 PM – 5 AM", reason: "Highway robbery and drug trafficking route. Intelligence from NET-002.", crimeType: "Robbery / Drug Trafficking", changePercent: 55, resourcesNeeded: 6, lat: 16.212, lng: 77.344 },
];

export interface AnomalyDetection {
  id: string;
  type: string;
  district: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  detectedDate: string;
  baseline: number;
  actual: number;
  deviation: number;
  recommendation: string;
  trend: number[]; // last 12 data points
}

export const anomalies: AnomalyDetection[] = [
  { id: "ANM-001", type: "Fraud Spike", district: "Bengaluru Urban", severity: "critical", description: "Online fraud cases exceeded 3σ threshold. 340% above monthly average.", detectedDate: "2026-06-08", baseline: 45, actual: 198, deviation: 340, recommendation: "Deploy cyber cell rapid response team. Coordinate with RBI for suspicious transaction holds.", trend: [42, 38, 45, 51, 43, 48, 52, 47, 44, 89, 156, 198] },
  { id: "ANM-002", type: "Burglary Cluster", district: "Kalaburagi", severity: "high", description: "House break-ins concentrated in 2km radius. 180% above seasonal average.", detectedDate: "2026-06-07", baseline: 12, actual: 34, deviation: 183, recommendation: "Increase night patrols in affected wards. Install mobile CCTV units.", trend: [10, 14, 11, 13, 12, 15, 14, 18, 22, 28, 31, 34] },
  { id: "ANM-003", type: "Drug Activity Surge", district: "Dharwad", severity: "high", description: "Drug-related offenses near campus areas increased significantly. New supply chain suspected.", detectedDate: "2026-06-06", baseline: 8, actual: 24, deviation: 200, recommendation: "Coordinate with NCB. Conduct campus awareness drives. Surveillance on suspected distribution points.", trend: [6, 8, 7, 9, 8, 10, 12, 14, 16, 19, 21, 24] },
  { id: "ANM-004", type: "Assault Pattern Shift", district: "Mysuru", severity: "medium", description: "Assault cases shifting from weekends to weekdays. Possible correlation with construction labor disputes.", detectedDate: "2026-06-05", baseline: 22, actual: 35, deviation: 59, recommendation: "Investigate labor camp conditions. Increase presence near construction zones during shift changes.", trend: [20, 22, 24, 21, 23, 25, 28, 26, 30, 32, 33, 35] },
  { id: "ANM-005", type: "Vehicle Theft Wave", district: "Bengaluru Urban", severity: "high", description: "Two-wheeler thefts in metro construction zones. Correlated with NET-004 activity.", detectedDate: "2026-06-07", baseline: 35, actual: 68, deviation: 94, recommendation: "Coordinate with metro authorities for perimeter security. Deploy ANPR cameras at exit points.", trend: [32, 35, 38, 34, 36, 40, 42, 48, 52, 58, 64, 68] },
];

export interface SocioEconomicData {
  district: string;
  population: number;
  literacyRate: number;
  unemploymentRate: number;
  urbanization: number;
  incomeLevel: number;
  crimeRate: number; // per 100k
  crimeCount: number;
}

export const socioEconomicData: SocioEconomicData[] = [
  { district: "Bengaluru Urban", population: 9621551, literacyRate: 87.67, unemploymentRate: 4.2, urbanization: 90.94, incomeLevel: 485000, crimeRate: 470, crimeCount: 4521 },
  { district: "Mysuru", population: 3001127, literacyRate: 72.79, unemploymentRate: 5.1, urbanization: 41.03, incomeLevel: 320000, crimeRate: 607, crimeCount: 1823 },
  { district: "Belagavi", population: 4779661, literacyRate: 73.48, unemploymentRate: 6.3, urbanization: 27.81, incomeLevel: 218000, crimeRate: 446, crimeCount: 2134 },
  { district: "Kalaburagi", population: 2564892, literacyRate: 64.85, unemploymentRate: 8.1, urbanization: 28.54, incomeLevel: 165000, crimeRate: 611, crimeCount: 1567 },
  { district: "Ballari", population: 2532383, literacyRate: 67.43, unemploymentRate: 7.2, urbanization: 34.21, incomeLevel: 195000, crimeRate: 487, crimeCount: 1234 },
  { district: "Dharwad", population: 1846993, literacyRate: 80.23, unemploymentRate: 5.5, urbanization: 45.78, incomeLevel: 298000, crimeRate: 485, crimeCount: 897 },
  { district: "Dakshina Kannada", population: 2083625, literacyRate: 88.62, unemploymentRate: 3.8, urbanization: 47.62, incomeLevel: 385000, crimeRate: 325, crimeCount: 678 },
  { district: "Raichur", population: 1924773, literacyRate: 59.56, unemploymentRate: 9.2, urbanization: 23.85, incomeLevel: 142000, crimeRate: 698, crimeCount: 1345 },
  { district: "Davangere", population: 1946905, literacyRate: 75.74, unemploymentRate: 6.8, urbanization: 35.42, incomeLevel: 225000, crimeRate: 422, crimeCount: 823 },
  { district: "Vijayapura", population: 2175102, literacyRate: 67.15, unemploymentRate: 7.8, urbanization: 26.34, incomeLevel: 175000, crimeRate: 516, crimeCount: 1123 },
  { district: "Tumakuru", population: 2681449, literacyRate: 75.14, unemploymentRate: 5.9, urbanization: 24.98, incomeLevel: 215000, crimeRate: 282, crimeCount: 756 },
  { district: "Yadgir", population: 1174271, literacyRate: 51.83, unemploymentRate: 9.8, urbanization: 16.89, incomeLevel: 128000, crimeRate: 549, crimeCount: 645 },
  { district: "Hassan", population: 1776421, literacyRate: 76.07, unemploymentRate: 5.4, urbanization: 21.84, incomeLevel: 235000, crimeRate: 300, crimeCount: 534 },
  { district: "Shimoga", population: 1752753, literacyRate: 80.47, unemploymentRate: 4.9, urbanization: 33.02, incomeLevel: 265000, crimeRate: 279, crimeCount: 489 },
  { district: "Udupi", population: 1177908, literacyRate: 86.24, unemploymentRate: 3.5, urbanization: 36.58, incomeLevel: 365000, crimeRate: 292, crimeCount: 345 },
  { district: "Kodagu", population: 554519, literacyRate: 82.61, unemploymentRate: 4.1, urbanization: 24.72, incomeLevel: 285000, crimeRate: 337, crimeCount: 187 },
];

// Monthly trend data for dashboard charts
export interface MonthlyTrend {
  month: string;
  theft: number;
  cybercrime: number;
  fraud: number;
  assault: number;
  burglary: number;
  total: number;
}

export const monthlyTrends: MonthlyTrend[] = [
  { month: "Jul 2025", theft: 312, cybercrime: 187, fraud: 156, assault: 134, burglary: 98, total: 887 },
  { month: "Aug 2025", theft: 298, cybercrime: 201, fraud: 142, assault: 128, burglary: 105, total: 874 },
  { month: "Sep 2025", theft: 334, cybercrime: 215, fraud: 167, assault: 141, burglary: 112, total: 969 },
  { month: "Oct 2025", theft: 356, cybercrime: 234, fraud: 189, assault: 156, burglary: 124, total: 1059 },
  { month: "Nov 2025", theft: 378, cybercrime: 256, fraud: 201, assault: 148, burglary: 118, total: 1101 },
  { month: "Dec 2025", theft: 345, cybercrime: 278, fraud: 178, assault: 162, burglary: 108, total: 1071 },
  { month: "Jan 2026", theft: 289, cybercrime: 298, fraud: 165, assault: 138, burglary: 95, total: 985 },
  { month: "Feb 2026", theft: 267, cybercrime: 312, fraud: 172, assault: 125, burglary: 88, total: 964 },
  { month: "Mar 2026", theft: 301, cybercrime: 345, fraud: 198, assault: 142, burglary: 102, total: 1088 },
  { month: "Apr 2026", theft: 323, cybercrime: 367, fraud: 212, assault: 152, burglary: 115, total: 1169 },
  { month: "May 2026", theft: 342, cybercrime: 389, fraud: 234, assault: 158, burglary: 120, total: 1243 },
  { month: "Jun 2026", theft: 358, cybercrime: 412, fraud: 256, assault: 165, burglary: 128, total: 1319 },
];
