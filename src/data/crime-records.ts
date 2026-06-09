// CrimeVision AI — Synthetic Crime Records Dataset
// ~5000 realistic crime records for Karnataka State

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

const crimeTypes: { type: CrimeType; subTypes: string[]; weight: number }[] = [
  { type: 'theft', subTypes: ['Vehicle Theft', 'Mobile Theft', 'Chain Snatching', 'Pickpocketing', 'Shoplifting', 'ATM Theft'], weight: 25 },
  { type: 'cybercrime', subTypes: ['Online Fraud', 'Phishing', 'Identity Theft', 'Ransomware', 'Social Media Crime', 'UPI Fraud', 'OTP Fraud', 'Crypto Scam'], weight: 18 },
  { type: 'fraud', subTypes: ['Investment Fraud', 'Insurance Fraud', 'Bank Fraud', 'Real Estate Fraud', 'Cheating', 'Forgery'], weight: 15 },
  { type: 'assault', subTypes: ['Physical Assault', 'Aggravated Assault', 'Road Rage', 'Eve Teasing', 'Communal Violence'], weight: 12 },
  { type: 'burglary', subTypes: ['House Breaking', 'Office Break-in', 'Warehouse Theft', 'Temple Theft'], weight: 10 },
  { type: 'robbery', subTypes: ['Armed Robbery', 'Highway Robbery', 'Bank Robbery', 'Jewelry Store Robbery'], weight: 6 },
  { type: 'murder', subTypes: ['Homicide', 'Contract Killing', 'Honour Killing', 'Dowry Death'], weight: 4 },
  { type: 'kidnapping', subTypes: ['Kidnapping for Ransom', 'Child Abduction', 'Elopement'], weight: 3 },
  { type: 'drug_offense', subTypes: ['Drug Possession', 'Drug Trafficking', 'Ganja Cultivation', 'Synthetic Drug Manufacturing'], weight: 4 },
  { type: 'domestic_violence', subTypes: ['Dowry Harassment', 'Physical Abuse', 'Cruelty by Husband'], weight: 3 },
];

const districtStations: Record<string, string[]> = {
  "Bengaluru Urban": ["Cubbon Park PS", "Indiranagar PS", "Koramangala PS", "Whitefield PS", "Electronic City PS", "Jayanagar PS", "Malleshwaram PS", "Yelahanka PS", "HSR Layout PS", "Marathahalli PS", "JP Nagar PS", "Basavanagudi PS"],
  "Mysuru": ["Devaraja PS", "Jayalakshmipuram PS", "Nazarbad PS", "Udayagiri PS", "Vijayanagar PS", "Kuvempunagar PS"],
  "Belagavi": ["Market PS", "Tilakwadi PS", "Camp PS", "Shahapur PS", "Udyambag PS"],
  "Kalaburagi": ["University PS", "Maktampur PS", "Brahmapur PS", "Jewargi PS"],
  "Ballari": ["Town PS", "Gandhinagar PS", "Cowl Bazaar PS", "Industrial Area PS"],
  "Dharwad": ["Dharwad PS", "Hubli PS", "Keshwapur PS", "Vidyanagar PS"],
  "Dakshina Kannada": ["Mangaluru North PS", "Mangaluru South PS", "Surathkal PS", "Bantwal PS", "Puttur PS"],
  "Tumakuru": ["Town PS", "Kyathasandra PS", "Sira PS", "Tiptur PS"],
  "Raichur": ["Town PS", "Manvi PS", "Sindhanur PS", "Devadurga PS"],
  "Hassan": ["Town PS", "Salagame PS", "Arsikere PS", "Belur PS"],
  "Mandya": ["Town PS", "Maddur PS", "Srirangapatna PS", "Nagamangala PS"],
  "Davangere": ["Town PS", "Vidyanagar PS", "Harihara PS", "Honnali PS"],
  "Chitradurga": ["Town PS", "Holalkere PS", "Challakere PS", "Hiriyur PS"],
  "Shimoga": ["Town PS", "Bhadravati PS", "Sagar PS", "Tirthahalli PS"],
  "Udupi": ["Town PS", "Kundapura PS", "Karkala PS", "Brahmavar PS"],
  "Chikkamagaluru": ["Town PS", "Kadur PS", "Tarikere PS", "Mudigere PS"],
  "Kodagu": ["Madikeri PS", "Virajpet PS", "Somwarpet PS"],
  "Haveri": ["Town PS", "Ranebennur PS", "Byadagi PS", "Savanur PS"],
  "Gadag": ["Town PS", "Nargund PS", "Ron PS", "Mundargi PS"],
  "Vijayapura": ["Town PS", "Indi PS", "Muddebihal PS", "Sindagi PS"],
  "Bagalkote": ["Town PS", "Badami PS", "Jamkhandi PS", "Mudhol PS"],
  "Bidar": ["Town PS", "Basavakalyan PS", "Humnabad PS", "Aurad PS"],
  "Koppal": ["Town PS", "Gangavati PS", "Kushtagi PS", "Yelburga PS"],
  "Chamarajanagara": ["Town PS", "Gundlupet PS", "Kollegal PS", "Yelandur PS"],
  "Kolar": ["Town PS", "KGF PS", "Mulbagal PS", "Bangarpet PS"],
  "Chikballapura": ["Town PS", "Bagepalli PS", "Sidlaghatta PS", "Gowribidanur PS"],
  "Ramanagara": ["Town PS", "Channapatna PS", "Kanakapura PS", "Magadi PS"],
  "Uttara Kannada": ["Karwar PS", "Sirsi PS", "Kumta PS", "Ankola PS"],
  "Yadgir": ["Town PS", "Shorapur PS", "Shahpur PS", "Gurumitkal PS"],
  "Vijayanagara": ["Hosapete PS", "Hagaribommanahalli PS", "Kotturu PS"],
  "Bengaluru Rural": ["Devanahalli PS", "Doddaballapura PS", "Hosakote PS", "Nelamangala PS"],
};

// Seeded random number generator for reproducibility
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xFFFFFFFF;
    return (s >>> 0) / 0xFFFFFFFF;
  };
}

function generateCrimeRecords(): CrimeRecord[] {
  const rng = seededRandom(42);
  const records: CrimeRecord[] = [];
  const districtNames = Object.keys(districtStations);

  // Build weighted type selection
  const weightedTypes: typeof crimeTypes = [];
  for (const ct of crimeTypes) {
    for (let i = 0; i < ct.weight; i++) {
      weightedTypes.push(ct);
    }
  }

  // District center coords for generating nearby crime locations
  const districtCoords: Record<string, [number, number]> = {
    "Bengaluru Urban": [12.9716, 77.5946],
    "Bengaluru Rural": [13.14, 77.23],
    "Mysuru": [12.2958, 76.6394],
    "Belagavi": [15.8497, 74.4977],
    "Kalaburagi": [17.3297, 76.8343],
    "Ballari": [15.1394, 76.9214],
    "Dharwad": [15.4589, 75.0078],
    "Dakshina Kannada": [12.8438, 75.0369],
    "Tumakuru": [13.3379, 77.1173],
    "Raichur": [16.212, 77.3439],
    "Hassan": [13.0068, 76.0996],
    "Mandya": [12.5242, 76.8958],
    "Davangere": [14.4644, 75.9218],
    "Chitradurga": [14.2251, 76.398],
    "Shimoga": [13.9299, 75.5681],
    "Udupi": [13.3389, 74.7451],
    "Chikkamagaluru": [13.3161, 75.772],
    "Kodagu": [12.4244, 75.7382],
    "Haveri": [14.7951, 75.3991],
    "Gadag": [15.4166, 75.6297],
    "Vijayapura": [16.8302, 75.71],
    "Bagalkote": [16.1691, 75.6615],
    "Bidar": [17.9104, 77.5199],
    "Koppal": [15.3547, 76.1551],
    "Chamarajanagara": [11.9261, 76.9437],
    "Kolar": [13.136, 78.1292],
    "Chikballapura": [13.4355, 77.7315],
    "Ramanagara": [12.7159, 77.2813],
    "Uttara Kannada": [14.6553, 74.8357],
    "Yadgir": [16.77, 77.138],
    "Vijayanagara": [15.335, 76.462],
  };

  // District weights (more crimes in urban areas)
  const districtWeights: Record<string, number> = {
    "Bengaluru Urban": 30, "Mysuru": 10, "Belagavi": 8, "Kalaburagi": 7,
    "Ballari": 5, "Dharwad": 5, "Dakshina Kannada": 4, "Davangere": 4,
    "Tumakuru": 3, "Raichur": 3, "Vijayapura": 3, "Bagalkote": 2,
    "Bidar": 2, "Mandya": 2, "Hassan": 2, "Chitradurga": 2,
    "Shimoga": 2, "Kolar": 2, "Haveri": 2, "Gadag": 1,
    "Koppal": 1, "Chamarajanagara": 1, "Udupi": 1, "Chikkamagaluru": 1,
    "Kodagu": 1, "Chikballapura": 1, "Ramanagara": 1, "Uttara Kannada": 1,
    "Yadgir": 1, "Vijayanagara": 1, "Bengaluru Rural": 1,
  };

  const weightedDistricts: string[] = [];
  for (const [d, w] of Object.entries(districtWeights)) {
    for (let i = 0; i < w; i++) weightedDistricts.push(d);
  }

  const severities: Severity[] = ['low', 'medium', 'high', 'critical'];
  const severityWeights = [30, 40, 20, 10];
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

  for (let i = 0; i < 5000; i++) {
    const ct = weightedTypes[Math.floor(rng() * weightedTypes.length)];
    const district = weightedDistricts[Math.floor(rng() * weightedDistricts.length)];
    const stations = districtStations[district] || ["Town PS"];
    const station = stations[Math.floor(rng() * stations.length)];
    const coords = districtCoords[district] || [13.0, 76.0];

    // Generate date in last 24 months
    const monthsAgo = Math.floor(rng() * 24);
    const day = Math.floor(rng() * 28) + 1;
    const date = new Date(2026, 5 - monthsAgo, day);
    const dateStr = date.toISOString().split('T')[0];
    const hour = Math.floor(rng() * 24);
    const minute = Math.floor(rng() * 60);
    const timeStr = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

    // Offset location randomly within district
    const latOffset = (rng() - 0.5) * 0.3;
    const lngOffset = (rng() - 0.5) * 0.3;

    const subType = ct.subTypes[Math.floor(rng() * ct.subTypes.length)];
    const severity = weightedPick(severities, severityWeights);
    const status = weightedPick(statuses, statusWeights);

    records.push({
      id: `CR-${String(2026).slice(2)}${String(i + 1).padStart(5, '0')}`,
      type: ct.type,
      subType,
      title: `${subType} in ${district}`,
      description: `${subType} reported at ${station}, ${district}. Case under ${status}.`,
      date: dateStr,
      time: timeStr,
      lat: coords[0] + latOffset,
      lng: coords[1] + lngOffset,
      district,
      policeStation: station,
      severity,
      status,
      suspectCount: Math.floor(rng() * 4) + (status === 'arrested' ? 1 : 0),
      victimCount: Math.floor(rng() * 3) + 1,
      fir_number: `FIR/${date.getFullYear()}/${String(Math.floor(rng() * 9999) + 1).padStart(4, '0')}`,
      value_involved: ct.type === 'fraud' || ct.type === 'cybercrime' || ct.type === 'robbery' ? Math.floor(rng() * 5000000) + 10000 : undefined,
    });
  }

  return records;
}

export const crimeRecords = generateCrimeRecords();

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
