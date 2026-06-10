import { districts } from './karnataka-districts';
import districtCrimesData from './processed/district-crimes.json';

export type CrimeType = 'theft' | 'cybercrime' | 'fraud' | 'assault' | 'burglary' | 'robbery' | 'murder' | 'kidnapping' | 'drug_offense' | 'domestic_violence';
export type Severity = 'low' | 'medium' | 'high' | 'critical';
export type CrimeStatus = 'reported' | 'investigating' | 'arrested' | 'chargesheeted' | 'closed' | 'acquitted';

export interface CrimeRecord {
  id: string;
  type: CrimeType;
  subType: string;
  title: string;
  description: string;
  date: string;
  time: string;
  lat: number;
  lng: number;
  district: string;
  policeStation: string;
  severity: Severity;
  status: CrimeStatus;
  suspectCount: number;
  victimCount: number;
  fir_number: string;
  value_involved?: number;
}

// Seeded random number generator for reproducibility
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xFFFFFFFF;
    return (s >>> 0) / 0xFFFFFFFF;
  };
}

// Clustering strategy: Define 3-5 "hotspot" centers within each district
// and generate points around those centers using Gaussian distribution.
function randomGaussian(rng: () => number, mean: number, stdev: number): number {
  let u = 1 - rng(); 
  let v = rng();
  let z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  return z * stdev + mean;
}

function generateClusteredRecords(): CrimeRecord[] {
  const rng = seededRandom(101);
  const records: CrimeRecord[] = [];

  const districtStations: Record<string, string[]> = {
    "Bengaluru City": ["Cubbon Park PS", "Indiranagar PS", "Koramangala PS", "Whitefield PS", "Electronic City PS"],
    "Bengaluru Dist": ["Devanahalli PS", "Hosakote PS", "Nelamangala PS"],
    "Mysuru City": ["Devaraja PS", "Jayalakshmipuram PS", "Nazarbad PS"],
    "Hubballi Dharwad City": ["Hubli PS", "Dharwad PS"],
    "Mangaluru City": ["Mangaluru North PS", "Surathkal PS"]
  };

  const statuses: CrimeStatus[] = ['reported', 'investigating', 'arrested', 'chargesheeted', 'closed', 'acquitted'];
  const statusWeights = [15, 25, 20, 15, 20, 5];

  function weightedPick<T>(items: T[], weights: number[]): T {
    const total = weights.reduce((a, b) => a + b, 0);
    let r = rng() * total;
    for (let i = 0; i < items.length; i++) {
      r -= weights[i];
      if (r <= 0) return items[i];
    }
    return items[items.length - 1];
  }

  // To keep UI performant, we scale down the exact points by a factor, e.g., 1 point = 5 crimes
  const scaleFactor = 5; 

  districtCrimesData.forEach((dData: any) => {
    const matchedDistrict = districts.find(d => d.name === dData.name);
    if (!matchedDistrict) return;

    const numPoints = Math.ceil(dData.totalCrimes / scaleFactor);
    if (numPoints === 0) return;

    // Create 3 hotspots per district
    const hotspots = Array.from({ length: 3 }).map(() => ({
      lat: matchedDistrict.lat + (rng() - 0.5) * 0.2,
      lng: matchedDistrict.lng + (rng() - 0.5) * 0.2,
      weight: rng()
    }));

    for (let i = 0; i < numPoints; i++) {
      // Pick a hotspot
      const hotspot = weightedPick(hotspots, hotspots.map(h => h.weight));
      
      // Cluster tightly around hotspot (stddev ~ 0.02 degrees ~ 2km)
      const lat = randomGaussian(rng, hotspot.lat, 0.02);
      const lng = randomGaussian(rng, hotspot.lng, 0.02);

      const stations = districtStations[dData.name] || ["Town PS", "Rural PS"];
      const station = stations[Math.floor(rng() * stations.length)];

      const date = new Date(2024, Math.floor(rng() * 12), Math.floor(rng() * 28) + 1);
      const severity = rng() > 0.8 ? 'critical' : rng() > 0.5 ? 'high' : 'medium';
      
      let type: CrimeType = 'theft';
      if (rng() > 0.9) type = 'murder';
      else if (rng() > 0.8) type = 'cybercrime';
      else if (rng() > 0.7) type = 'assault';

      records.push({
        id: `CR-24-${String(records.length + 1).padStart(5, '0')}`,
        type,
        subType: type === 'murder' ? 'Homicide' : type === 'cybercrime' ? 'Online Fraud' : 'General Theft',
        title: `${type} reported in ${dData.name}`,
        description: `Case reported at ${station}. Intelligence derived from 2024 CSV data.`,
        date: date.toISOString().split('T')[0],
        time: `${String(Math.floor(rng()*24)).padStart(2,'0')}:00`,
        lat,
        lng,
        district: dData.name,
        policeStation: station,
        severity,
        status: weightedPick(statuses, statusWeights),
        suspectCount: Math.floor(rng() * 3),
        victimCount: 1,
        fir_number: `FIR/2024/${String(Math.floor(rng() * 9999) + 1).padStart(4, '0')}`
      });
    }
  });

  return records;
}

export const crimeRecords = generateClusteredRecords();

// Aggregation helpers
export function getCrimesByType(records: CrimeRecord[]): Record<CrimeType, number> {
  const counts = {} as Record<CrimeType, number>;
  for (const r of records) {
    counts[r.type] = (counts[r.type] || 0) + 1;
  }
  return counts;
}

export function getCrimesByDistrict(records: CrimeRecord[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const r of records) {
    counts[r.district] = (counts[r.district] || 0) + 1;
  }
  return counts;
}

export function getCrimesByMonth(records: CrimeRecord[]): { month: string; count: number; type?: CrimeType }[] {
  const monthlyCounts: Record<string, number> = {};
  for (const r of records) {
    const month = r.date.substring(0, 7); // YYYY-MM
    monthlyCounts[month] = (monthlyCounts[month] || 0) + 1;
  }
  return Object.entries(monthlyCounts)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, count]) => ({ month, count }));
}

export function getCrimesBySeverity(records: CrimeRecord[]): Record<Severity, number> {
  const counts = {} as Record<Severity, number>;
  for (const r of records) {
    counts[r.severity] = (counts[r.severity] || 0) + 1;
  }
  return counts;
}

export const crimeTypeColors: Record<CrimeType, string> = {
  theft: '#f59e0b',
  cybercrime: '#8b5cf6',
  fraud: '#ec4899',
  assault: '#ef4444',
  burglary: '#f97316',
  robbery: '#dc2626',
  murder: '#991b1b',
  kidnapping: '#7c3aed',
  drug_offense: '#059669',
  domestic_violence: '#db2777',
};

export const crimeTypeLabels: Record<CrimeType, string> = {
  theft: 'Theft',
  cybercrime: 'Cyber Crime',
  fraud: 'Fraud',
  assault: 'Assault',
  burglary: 'Burglary',
  robbery: 'Robbery',
  murder: 'Murder',
  kidnapping: 'Kidnapping',
  drug_offense: 'Drug Offense',
  domestic_violence: 'Domestic Violence',
};
