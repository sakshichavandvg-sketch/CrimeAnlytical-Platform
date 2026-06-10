import districtCrimesData from '../data/processed/district-crimes.json';

export interface IntelligenceExplanation {
  factor: string;
  impact: 'positive' | 'negative' | 'neutral';
  description: string;
}

export interface EnrichedDistrict {
  name: string;
  totalCrimes: number;
  severityIndex: number;
  riskScore: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  womenSafetyIndex: number;
  childSafetyIndex: number;
  explanations: IntelligenceExplanation[];
}

// Configurable weights for Crime Severity Engine
const crimeWeights: Record<string, number> = {
  murder: 10,
  attemptToMurder: 8,
  rape: 10,
  dacoity: 8,
  robbery: 7,
  burglaryDay: 5,
  burglaryNight: 6,
  theft: 3,
  riots: 6,
  casesOfHurt: 4,
  crueltyByHusband: 7,
  dowryDeaths: 9,
  molestation: 7,
  scSt: 7,
  cyberCrime: 5,
  pocso: 9,
  pocsoRape: 10
};

export function calculateDistrictIntelligence(): EnrichedDistrict[] {
  let maxSeverity = 0;
  let maxVolume = 0;

  const rawDistricts = districtCrimesData.map((d: any) => {
    let severityScore = 0;
    
    // Calculate raw severity score
    Object.keys(crimeWeights).forEach(crime => {
      if (d[crime]) {
        severityScore += (d[crime] * crimeWeights[crime]);
      }
    });

    if (severityScore > maxSeverity) maxSeverity = severityScore;
    if (d.totalCrimes > maxVolume) maxVolume = d.totalCrimes;

    return { ...d, rawSeverity: severityScore };
  });

  return rawDistricts.map(d => {
    // Normalize Severity Index (0-100)
    const severityIndex = Math.min(100, Math.round((d.rawSeverity / maxSeverity) * 100));
    
    // Normalize Volume (0-100)
    const volumeScore = Math.min(100, Math.round((d.totalCrimes / maxVolume) * 100));

    // Women Safety Index (Higher is safer)
    const womenCrimes = d.rape + d.crueltyByHusband + d.dowryDeaths + d.molestation;
    const womenCrimeRate = womenCrimes / (d.totalCrimes || 1);
    const womenSafetyIndex = Math.max(0, 100 - Math.round(womenCrimeRate * 300)); // Example scaling

    // Child Safety Index
    const childCrimes = d.pocso + d.pocsoRape;
    const childCrimeRate = childCrimes / (d.totalCrimes || 1);
    const childSafetyIndex = Math.max(0, 100 - Math.round(childCrimeRate * 500)); // Example scaling

    // Risk Scoring Engine (Volume 40%, Severity 40%, Women/Child Vulnerability 20%)
    let riskScore = Math.round((volumeScore * 0.4) + (severityIndex * 0.4) + ((100 - womenSafetyIndex) * 0.1) + ((100 - childSafetyIndex) * 0.1));
    if (riskScore > 100) riskScore = 100;

    let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
    if (riskScore > 80) riskLevel = 'CRITICAL';
    else if (riskScore > 60) riskLevel = 'HIGH';
    else if (riskScore > 35) riskLevel = 'MEDIUM';

    // Explainability Engine
    const explanations: IntelligenceExplanation[] = [];
    if (severityIndex > 75) {
      explanations.push({ factor: 'High Severity', impact: 'negative', description: `High concentration of violent crimes (Murder, Rape) drives the severity index up to ${severityIndex}.` });
    }
    if (volumeScore > 80) {
      explanations.push({ factor: 'Crime Volume', impact: 'negative', description: `This district accounts for a massive proportion of state-wide crime volume.` });
    } else if (volumeScore < 20) {
      explanations.push({ factor: 'Low Crime Volume', impact: 'positive', description: `Total reported cases are relatively low compared to state averages.` });
    }
    if (womenSafetyIndex < 50) {
      explanations.push({ factor: 'Women Safety', impact: 'negative', description: `Elevated rates of crimes against women (${womenCrimes} cases) significantly lower safety metrics.` });
    }
    if (cyberCrimeRatio(d) > 0.2) {
      explanations.push({ factor: 'Cyber Crime', impact: 'negative', description: `Cybercrime accounts for over 20% of the district's crime profile.` });
    }

    if (explanations.length === 0) {
      explanations.push({ factor: 'Standard Profile', impact: 'neutral', description: `Crime metrics fall within expected state averages.` });
    }

    return {
      name: d.name,
      totalCrimes: d.totalCrimes,
      severityIndex,
      riskScore,
      riskLevel,
      womenSafetyIndex,
      childSafetyIndex,
      explanations
    };
  }).sort((a, b) => b.riskScore - a.riskScore);
}

function cyberCrimeRatio(d: any) {
  return d.cyberCrime / (d.totalCrimes || 1);
}
