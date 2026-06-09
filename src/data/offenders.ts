// CrimeVision AI — Repeat Offender Profiles

export interface ArrestRecord {
  date: string;
  charge: string;
  policeStation: string;
  district: string;
  outcome: 'convicted' | 'acquitted' | 'pending' | 'bail';
  sentence?: string;
}

export interface Offender {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female';
  photo?: string;
  alias: string[];
  district: string;
  address: string;
  crimeCategories: string[];
  totalArrests: number;
  totalConvictions: number;
  firstOffenseDate: string;
  lastOffenseDate: string;
  riskScore: number; // 0–100
  recidivismScore: number; // 0–100
  riskCategory: 'low' | 'medium' | 'high';
  status: 'active' | 'incarcerated' | 'released' | 'absconding' | 'deceased';
  knownAssociates: string[];
  arrests: ArrestRecord[];
  modusOperandi: string;
  physicalDescription: string;
  notes: string;
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xFFFFFFFF;
    return (s >>> 0) / 0xFFFFFFFF;
  };
}

const firstNames = {
  male: ["Raju", "Suresh", "Ganesh", "Manjunath", "Naveen", "Kiran", "Anil", "Rakesh", "Deepak", "Vijay", "Prasad", "Ramesh", "Santosh", "Manoj", "Harish", "Mahesh", "Kumar", "Venkat", "Srinivas", "Rajesh", "Basavaraj", "Shivaraj", "Prakash", "Mohan", "Jagadish"],
  female: ["Lakshmi", "Meena", "Rekha", "Savitha", "Geetha", "Priya", "Anitha", "Kavitha", "Sunitha", "Pooja", "Swathi", "Deepa", "Shobha", "Nandini", "Asha"]
};
const lastNames = ["Kumar", "Naik", "Reddy", "Gowda", "Shetty", "Patil", "Hegde", "Rao", "Sharma", "Singh", "Babu", "Nair", "Acharya", "Murthy", "Bhat", "Swamy", "Hosamani", "Desai"];
const districts = ["Bengaluru Urban", "Mysuru", "Belagavi", "Kalaburagi", "Ballari", "Dharwad", "Dakshina Kannada", "Tumakuru", "Raichur", "Davangere", "Vijayapura", "Bagalkote", "Bidar", "Kolar", "Hassan", "Shimoga"];
const crimeCategories = ["Theft", "Cybercrime", "Fraud", "Assault", "Burglary", "Robbery", "Drug Offense", "Kidnapping", "Murder", "Domestic Violence", "Forgery", "Extortion"];
const statuses: Offender['status'][] = ['active', 'incarcerated', 'released', 'absconding'];
const policeStations = ["Town PS", "City Market PS", "Koramangala PS", "Whitefield PS", "Jayanagar PS", "Vijayanagar PS", "MG Road PS", "Basavanagudi PS", "Camp PS", "Tilakwadi PS"];

function generateOffenders(): Offender[] {
  const rng = seededRandom(123);
  const offenders: Offender[] = [];

  for (let i = 0; i < 200; i++) {
    const gender: 'male' | 'female' = rng() > 0.15 ? 'male' : 'female';
    const names = firstNames[gender];
    const firstName = names[Math.floor(rng() * names.length)];
    const lastName = lastNames[Math.floor(rng() * lastNames.length)];
    const district = districts[Math.floor(rng() * districts.length)];
    const age = Math.floor(rng() * 40) + 18;

    const numCategories = Math.floor(rng() * 3) + 1;
    const cats: string[] = [];
    for (let j = 0; j < numCategories; j++) {
      const cat = crimeCategories[Math.floor(rng() * crimeCategories.length)];
      if (!cats.includes(cat)) cats.push(cat);
    }

    const totalArrests = Math.floor(rng() * 8) + 1;
    const totalConvictions = Math.floor(rng() * totalArrests);
    const riskScore = Math.min(100, Math.floor(totalArrests * 12 + totalConvictions * 8 + rng() * 20));
    const recidivismScore = Math.min(100, Math.floor(totalArrests * 10 + rng() * 30));
    const riskCategory: Offender['riskCategory'] = riskScore > 70 ? 'high' : riskScore > 40 ? 'medium' : 'low';

    const firstYear = 2018 + Math.floor(rng() * 5);
    const lastYear = Math.min(2026, firstYear + Math.floor(rng() * 5) + 1);

    // Generate arrest records
    const arrests: ArrestRecord[] = [];
    for (let a = 0; a < totalArrests; a++) {
      const year = firstYear + Math.floor(rng() * (lastYear - firstYear + 1));
      const month = Math.floor(rng() * 12) + 1;
      const day = Math.floor(rng() * 28) + 1;
      const outcomes: ArrestRecord['outcome'][] = ['convicted', 'acquitted', 'pending', 'bail'];
      const outcomeWeights = [35, 15, 30, 20];
      let outcomeIdx = 0;
      let r = rng() * 100;
      for (let oi = 0; oi < outcomeWeights.length; oi++) {
        r -= outcomeWeights[oi];
        if (r <= 0) { outcomeIdx = oi; break; }
      }

      arrests.push({
        date: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
        charge: cats[Math.floor(rng() * cats.length)],
        policeStation: policeStations[Math.floor(rng() * policeStations.length)],
        district,
        outcome: outcomes[outcomeIdx],
        sentence: outcomes[outcomeIdx] === 'convicted' ? `${Math.floor(rng() * 5) + 1} years` : undefined,
      });
    }
    arrests.sort((a, b) => a.date.localeCompare(b.date));

    const numAssociates = Math.floor(rng() * 5);
    const associates: string[] = [];
    for (let k = 0; k < numAssociates; k++) {
      const aName = `${firstNames.male[Math.floor(rng() * firstNames.male.length)]} ${lastNames[Math.floor(rng() * lastNames.length)]}`;
      if (!associates.includes(aName)) associates.push(aName);
    }

    const modusList = [
      "Uses stolen SIM cards to conduct OTP fraud",
      "Breaks into houses during daytime when residents are at work",
      "Targets elderly victims for chain snatching near temples",
      "Operates through WhatsApp groups to recruit victims for investment scams",
      "Uses duplicate keys to steal parked two-wheelers",
      "Forges government documents for land fraud",
      "Uses social media to identify and stalk victims",
      "Armed robbery at ATM kiosks during late night hours",
      "Drug distribution through college campus networks",
      "Extortion through threats via anonymous phone calls",
    ];

    offenders.push({
      id: `OFF-${String(i + 1).padStart(4, '0')}`,
      name: `${firstName} ${lastName}`,
      age,
      gender,
      alias: rng() > 0.4 ? [`${firstName.substring(0, 4)}`, `${firstName} ${district.split(' ')[0]}`] : [],
      district,
      address: `${Math.floor(rng() * 500) + 1}, Ward ${Math.floor(rng() * 30) + 1}, ${district}`,
      crimeCategories: cats,
      totalArrests,
      totalConvictions,
      firstOffenseDate: arrests[0]?.date || `${firstYear}-01-01`,
      lastOffenseDate: arrests[arrests.length - 1]?.date || `${lastYear}-06-01`,
      riskScore,
      recidivismScore,
      riskCategory,
      status: statuses[Math.floor(rng() * statuses.length)],
      knownAssociates: associates,
      arrests,
      modusOperandi: modusList[Math.floor(rng() * modusList.length)],
      physicalDescription: `Height: ${150 + Math.floor(rng() * 35)}cm, Build: ${['Slim', 'Medium', 'Heavy'][Math.floor(rng() * 3)]}, Marks: ${rng() > 0.5 ? 'Scar on left cheek' : 'Tattoo on right arm'}`,
      notes: riskScore > 70 ? 'High-priority surveillance target. Known to be armed and dangerous.' : riskScore > 40 ? 'Regular monitoring required. Frequently changes locations.' : 'Low-risk individual. Petty crime history.',
    });
  }

  return offenders;
}

export const offenders = generateOffenders();

export function getHighRiskOffenders(): Offender[] {
  return offenders.filter(o => o.riskCategory === 'high');
}

export function getOffendersByDistrict(district: string): Offender[] {
  return offenders.filter(o => o.district === district);
}

export function getAbscondingOffenders(): Offender[] {
  return offenders.filter(o => o.status === 'absconding');
}
