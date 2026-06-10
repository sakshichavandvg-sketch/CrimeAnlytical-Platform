import { calculateDistrictIntelligence, EnrichedDistrict } from './intelligence-engine';

export interface PatrolRecommendation {
  area: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  recommendedAction: string;
  reasoning: string;
}

export function generatePatrolRecommendations(): PatrolRecommendation[] {
  const districts = calculateDistrictIntelligence();
  const recommendations: PatrolRecommendation[] = [];

  districts.forEach(d => {
    let action = '';
    
    if (d.riskLevel === 'CRITICAL') {
      action = 'Deploy heavy armed presence, establish checkpoints, and initiate intelligence-led sweeps in known hotspots.';
    } else if (d.riskLevel === 'HIGH') {
      action = 'Increase visible night patrols, deploy specialized cyber/women safety units depending on anomalies.';
    } else if (d.riskLevel === 'MEDIUM') {
      action = 'Maintain standard beat patrols, focus on community policing and intelligence gathering.';
    } else {
      action = 'Standard surveillance and routine beat activities.';
    }

    let primaryReason = d.explanations.find(e => e.impact === 'negative')?.description || `District shows a general ${d.riskLevel} risk profile.`;

    if (d.riskLevel === 'CRITICAL' || d.riskLevel === 'HIGH') {
      recommendations.push({
        area: d.name,
        priority: d.riskLevel,
        recommendedAction: action,
        reasoning: primaryReason
      });
    }
  });

  return recommendations;
}
