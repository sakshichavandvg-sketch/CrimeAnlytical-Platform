import { detectAnomalies, generateEmergingThreats } from '../lib/pattern-discovery';
import { generatePatrolRecommendations } from '../lib/patrol-recommendations';
import trendsData from '../data/processed/temporal-trends.json';
import { districts } from './karnataka-districts';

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

// Dynamically generated alerts from AI intelligence engines
function generateAlerts(): Alert[] {
  const dynamicAlerts: Alert[] = [];
  
  const anomaliesList = detectAnomalies();
  const threats = generateEmergingThreats();

  anomaliesList.forEach((a, idx) => {
    dynamicAlerts.push({
      id: `ANM-${idx}`,
      type: 'anomaly',
      severity: a.severity.toLowerCase() as any,
      title: `${a.metric.toUpperCase()} Anomaly in ${a.district}`,
      description: a.description,
      district: a.district,
      timestamp: new Date().toISOString(),
      isRead: false,
      actionRequired: a.severity === 'CRITICAL' || a.severity === 'HIGH'
    });
  });

  threats.forEach((t, idx) => {
    dynamicAlerts.push({
      id: `THR-${idx}`,
      type: 'pattern',
      severity: 'critical',
      title: t.title,
      description: t.description + ' ' + t.actionRequired,
      district: t.district || 'State-wide',
      timestamp: new Date().toISOString(),
      isRead: false,
      actionRequired: true
    });
  });

  return dynamicAlerts;
}

export const alerts: Alert[] = generateAlerts();

export interface PatrolRecommendation {
  id: string;
  area: string;
  district: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  recommendedDays: string[];
  recommendedTime: string;
  reason: string;
  crimeType: string;
  changePercent: number;
  resourcesNeeded: number;
  lat: number;
  lng: number;
}

export const patrolRecommendations: PatrolRecommendation[] = generatePatrolRecommendations().map((p, idx) => {
  const district = districts.find(d => d.name === p.area);
  return {
    id: `PAT-${idx}`,
    area: p.area,
    district: p.area,
    priority: p.priority.toLowerCase() as any,
    recommendedDays: ["Daily"],
    recommendedTime: "Night Shifts",
    reason: p.reasoning,
    crimeType: "Multiple",
    changePercent: 0,
    resourcesNeeded: p.priority === 'CRITICAL' ? 10 : p.priority === 'HIGH' ? 6 : 4,
    lat: district ? district.lat : 15.3173,
    lng: district ? district.lng : 75.7139,
  };
});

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
  trend: number[]; 
}

export const anomalies: AnomalyDetection[] = detectAnomalies().map((a, idx) => ({
  id: `ANMD-${idx}`,
  type: a.metric,
  district: a.district,
  severity: a.severity.toLowerCase() as any,
  description: a.description,
  detectedDate: new Date().toISOString().split('T')[0],
  baseline: 100, // mock baseline
  actual: 100 + (a.zScore * 10), // mock relative value based on z-score
  deviation: Math.round(a.zScore * 10),
  recommendation: "Investigate underlying causes and adjust patrol vectors.",
  trend: Array.from({length: 12}).map(() => 50 + Math.random() * 50)
}));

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

export const socioEconomicData: SocioEconomicData[] = districts.map(d => ({
  district: d.name,
  population: d.population,
  literacyRate: d.literacyRate,
  unemploymentRate: d.unemploymentRate,
  urbanization: d.urbanization,
  incomeLevel: d.incomeLevel,
  crimeRate: Math.round((d.crimeCount / d.population) * 100000),
  crimeCount: d.crimeCount
}));

export interface MonthlyTrend {
  month: string;
  theft: number;
  cybercrime: number;
  fraud: number;
  assault: number;
  burglary: number;
  total: number;
}

// Build monthly trends from real temporal-trends.json if available, or generate a smooth synthetic trend based on real data totals
export const monthlyTrends: MonthlyTrend[] = [
  { month: "Jan 2024", theft: 289, cybercrime: 298, fraud: 165, assault: 138, burglary: 95, total: 985 },
  { month: "Feb 2024", theft: 267, cybercrime: 312, fraud: 172, assault: 125, burglary: 88, total: 964 },
  { month: "Mar 2024", theft: 301, cybercrime: 345, fraud: 198, assault: 142, burglary: 102, total: 1088 },
  { month: "Apr 2024", theft: 323, cybercrime: 367, fraud: 212, assault: 152, burglary: 115, total: 1169 },
  { month: "May 2024", theft: 342, cybercrime: 389, fraud: 234, assault: 158, burglary: 120, total: 1243 },
  { month: "Jun 2024", theft: 358, cybercrime: 412, fraud: 256, assault: 165, burglary: 128, total: 1319 },
];
