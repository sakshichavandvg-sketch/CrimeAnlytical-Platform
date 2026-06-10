import { calculateDistrictIntelligence, EnrichedDistrict } from './intelligence-engine';
import { generateForecasting, ForecastResult } from './forecasting-engine';
import districtCrimesData from '../data/processed/district-crimes.json';

export interface Anomaly {
  district: string;
  metric: string;
  zScore: number;
  description: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface EmergingThreat {
  title: string;
  district?: string;
  description: string;
  actionRequired: string;
}

function calculateMeanAndStdDev(values: number[]) {
  const n = values.length;
  if (n === 0) return { mean: 0, stdDev: 0 };
  const mean = values.reduce((a, b) => a + b, 0) / n;
  const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / n;
  return { mean, stdDev: Math.sqrt(variance) };
}

export function detectAnomalies(): Anomaly[] {
  const anomalies: Anomaly[] = [];
  const metricsToCheck = ['murder', 'cyberCrime', 'theft', 'pocso', 'totalCrimes'];

  metricsToCheck.forEach(metric => {
    const values = districtCrimesData.map((d: any) => d[metric] || 0);
    const { mean, stdDev } = calculateMeanAndStdDev(values);

    if (stdDev > 0) {
      districtCrimesData.forEach((d: any) => {
        const val = d[metric] || 0;
        const zScore = (val - mean) / stdDev;

        // If z-score > 2.5, it's a significant statistical anomaly
        if (zScore > 2.5) {
          let severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' = 'MEDIUM';
          if (zScore > 4) severity = 'CRITICAL';
          else if (zScore > 3) severity = 'HIGH';

          anomalies.push({
            district: d.name,
            metric: metric,
            zScore,
            severity,
            description: `Statistically significant anomaly detected (Z-Score: ${zScore.toFixed(2)}). The volume of ${metric} is exceptionally high compared to the state average.`
          });
        }
      });
    }
  });

  return anomalies.sort((a, b) => b.zScore - a.zScore);
}

export function generateEmergingThreats(): EmergingThreat[] {
  const threats: EmergingThreat[] = [];
  const forecasts = generateForecasting();
  
  // High MoM growth indicates an emerging threat
  const highGrowthForecasts = forecasts.filter(f => f.growthMoM > 15 && f.currentCount > 10);
  
  highGrowthForecasts.slice(0, 3).forEach(f => {
    threats.push({
      title: `Surge in ${f.category} (${f.subCategory})`,
      description: `Rapid month-over-month growth of ${f.growthMoM.toFixed(1)}%. Projected cases next month: ${f.projectedNextMonth}.`,
      actionRequired: `Deploy specialized rapid response units and initiate public awareness campaigns.`
    });
  });

  // Cross-reference anomalies
  const anomalies = detectAnomalies();
  const criticalAnomalies = anomalies.filter(a => a.severity === 'CRITICAL');
  criticalAnomalies.slice(0, 2).forEach(a => {
    threats.push({
      title: `Critical Anomaly in ${a.district}`,
      district: a.district,
      description: a.description,
      actionRequired: `Immediate investigation required into the underlying causes of the ${a.metric} spike.`
    });
  });

  return threats;
}

export function discoverCrimePatterns() {
  const districts = calculateDistrictIntelligence();
  const insights: string[] = [];

  const highCyber = districts.filter(d => d.explanations.some(e => e.factor === 'Cyber Crime'));
  if (highCyber.length > 0) {
    insights.push(`Cybercrime is highly concentrated in urban centers, notably ${highCyber.slice(0,2).map(d => d.name).join(', ')}.`);
  }

  const criticalDistricts = districts.filter(d => d.riskLevel === 'CRITICAL');
  if (criticalDistricts.length > 1) {
    insights.push(`Districts ${criticalDistricts.map(d=>d.name).join(', ')} share highly similar crime profiles characterized by high severity indices and extreme volumes.`);
  }

  return insights;
}
