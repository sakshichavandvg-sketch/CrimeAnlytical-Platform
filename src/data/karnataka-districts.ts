export interface District {
  id: string;
  name: string;
  lat: number;
  lng: number;
  population: number;
  area: number; // sq km
  literacyRate: number;
  urbanization: number; // percentage
  unemploymentRate: number;
  incomeLevel: number; // avg annual in INR
  policeStations: number;
  riskScore: number;
  crimeCount: number;
}

export const karnatakaCenter: [number, number] = [15.3173, 75.7139];

export const districts: District[] = [
  { id: "bengaluru-urban", name: "Bengaluru Urban", lat: 12.9716, lng: 77.5946, population: 9621551, area: 709, literacyRate: 87.67, urbanization: 90.94, unemploymentRate: 4.2, incomeLevel: 485000, policeStations: 112, riskScore: 78, crimeCount: 4521 },
  { id: "bengaluru-rural", name: "Bengaluru Rural", lat: 13.1400, lng: 77.2300, population: 987257, area: 2259, literacyRate: 77.93, urbanization: 30.12, unemploymentRate: 5.8, incomeLevel: 245000, policeStations: 18, riskScore: 42, crimeCount: 312 },
  { id: "mysuru", name: "Mysuru", lat: 12.2958, lng: 76.6394, population: 3001127, area: 6854, literacyRate: 72.79, urbanization: 41.03, unemploymentRate: 5.1, incomeLevel: 320000, policeStations: 48, riskScore: 55, crimeCount: 1823 },
  { id: "belagavi", name: "Belagavi", lat: 15.8497, lng: 74.4977, population: 4779661, area: 13415, literacyRate: 73.48, urbanization: 27.81, unemploymentRate: 6.3, incomeLevel: 218000, policeStations: 52, riskScore: 61, crimeCount: 2134 },
  { id: "kalaburagi", name: "Kalaburagi", lat: 17.3297, lng: 76.8343, population: 2564892, area: 10951, literacyRate: 64.85, urbanization: 28.54, unemploymentRate: 8.1, incomeLevel: 165000, policeStations: 34, riskScore: 72, crimeCount: 1567 },
  { id: "ballari", name: "Ballari", lat: 15.1394, lng: 76.9214, population: 2532383, area: 8450, literacyRate: 67.43, urbanization: 34.21, unemploymentRate: 7.2, incomeLevel: 195000, policeStations: 28, riskScore: 65, crimeCount: 1234 },
  { id: "dharwad", name: "Dharwad", lat: 15.4589, lng: 75.0078, population: 1846993, area: 4260, literacyRate: 80.23, urbanization: 45.78, unemploymentRate: 5.5, incomeLevel: 298000, policeStations: 26, riskScore: 48, crimeCount: 897 },
  { id: "dakshina-kannada", name: "Dakshina Kannada", lat: 12.8438, lng: 75.0369, population: 2083625, area: 4559, literacyRate: 88.62, urbanization: 47.62, unemploymentRate: 3.8, incomeLevel: 385000, policeStations: 32, riskScore: 38, crimeCount: 678 },
  { id: "tumakuru", name: "Tumakuru", lat: 13.3379, lng: 77.1173, population: 2681449, area: 10597, literacyRate: 75.14, urbanization: 24.98, unemploymentRate: 5.9, incomeLevel: 215000, policeStations: 30, riskScore: 44, crimeCount: 756 },
  { id: "raichur", name: "Raichur", lat: 16.2120, lng: 77.3439, population: 1924773, area: 8440, literacyRate: 59.56, urbanization: 23.85, unemploymentRate: 9.2, incomeLevel: 142000, policeStations: 22, riskScore: 74, crimeCount: 1345 },
  { id: "hassan", name: "Hassan", lat: 13.0068, lng: 76.0996, population: 1776421, area: 6826, literacyRate: 76.07, urbanization: 21.84, unemploymentRate: 5.4, incomeLevel: 235000, policeStations: 24, riskScore: 35, crimeCount: 534 },
  { id: "mandya", name: "Mandya", lat: 12.5242, lng: 76.8958, population: 1808680, area: 4961, literacyRate: 70.40, urbanization: 19.87, unemploymentRate: 6.0, incomeLevel: 205000, policeStations: 20, riskScore: 40, crimeCount: 612 },
  { id: "davangere", name: "Davangere", lat: 14.4644, lng: 75.9218, population: 1946905, area: 5924, literacyRate: 75.74, urbanization: 35.42, unemploymentRate: 6.8, incomeLevel: 225000, policeStations: 22, riskScore: 52, crimeCount: 823 },
  { id: "chitradurga", name: "Chitradurga", lat: 14.2251, lng: 76.3980, population: 1660378, area: 8440, literacyRate: 73.71, urbanization: 22.30, unemploymentRate: 6.5, incomeLevel: 198000, policeStations: 20, riskScore: 46, crimeCount: 567 },
  { id: "shimoga", name: "Shimoga", lat: 13.9299, lng: 75.5681, population: 1752753, area: 8465, literacyRate: 80.47, urbanization: 33.02, unemploymentRate: 4.9, incomeLevel: 265000, policeStations: 24, riskScore: 37, crimeCount: 489 },
  { id: "udupi", name: "Udupi", lat: 13.3389, lng: 74.7451, population: 1177908, area: 3598, literacyRate: 86.24, urbanization: 36.58, unemploymentRate: 3.5, incomeLevel: 365000, policeStations: 16, riskScore: 28, crimeCount: 345 },
  { id: "chikkamagaluru", name: "Chikkamagaluru", lat: 13.3161, lng: 75.7720, population: 1137753, area: 7201, literacyRate: 79.21, urbanization: 26.87, unemploymentRate: 5.0, incomeLevel: 248000, policeStations: 18, riskScore: 32, crimeCount: 398 },
  { id: "kodagu", name: "Kodagu", lat: 12.4244, lng: 75.7382, population: 554519, area: 4102, literacyRate: 82.61, urbanization: 24.72, unemploymentRate: 4.1, incomeLevel: 285000, policeStations: 10, riskScore: 22, crimeCount: 187 },
  { id: "haveri", name: "Haveri", lat: 14.7951, lng: 75.3991, population: 1598506, area: 4823, literacyRate: 77.30, urbanization: 23.61, unemploymentRate: 5.7, incomeLevel: 212000, policeStations: 18, riskScore: 41, crimeCount: 534 },
  { id: "gadag", name: "Gadag", lat: 15.4166, lng: 75.6297, population: 1065235, area: 4656, literacyRate: 75.12, urbanization: 30.58, unemploymentRate: 6.4, incomeLevel: 195000, policeStations: 14, riskScore: 43, crimeCount: 412 },
  { id: "vijayapura", name: "Vijayapura", lat: 16.8302, lng: 75.7100, population: 2175102, area: 10517, literacyRate: 67.15, urbanization: 26.34, unemploymentRate: 7.8, incomeLevel: 175000, policeStations: 26, riskScore: 62, crimeCount: 1123 },
  { id: "bagalkote", name: "Bagalkote", lat: 16.1691, lng: 75.6615, population: 1890826, area: 6575, literacyRate: 68.82, urbanization: 25.12, unemploymentRate: 7.1, incomeLevel: 182000, policeStations: 20, riskScore: 56, crimeCount: 789 },
  { id: "bidar", name: "Bidar", lat: 17.9104, lng: 77.5199, population: 1700018, area: 5448, literacyRate: 70.51, urbanization: 27.89, unemploymentRate: 7.5, incomeLevel: 172000, policeStations: 18, riskScore: 58, crimeCount: 678 },
  { id: "koppal", name: "Koppal", lat: 15.3547, lng: 76.1551, population: 1391292, area: 5565, literacyRate: 66.07, urbanization: 20.43, unemploymentRate: 8.0, incomeLevel: 158000, policeStations: 14, riskScore: 54, crimeCount: 512 },
  { id: "chamarajanagara", name: "Chamarajanagara", lat: 11.9261, lng: 76.9437, population: 1020962, area: 5101, literacyRate: 61.43, urbanization: 18.56, unemploymentRate: 7.3, incomeLevel: 168000, policeStations: 12, riskScore: 50, crimeCount: 423 },
  { id: "kolar", name: "Kolar", lat: 13.1360, lng: 78.1292, population: 1540231, area: 3969, literacyRate: 74.39, urbanization: 27.21, unemploymentRate: 6.1, incomeLevel: 228000, policeStations: 18, riskScore: 47, crimeCount: 589 },
  { id: "chikballapura", name: "Chikballapura", lat: 13.4355, lng: 77.7315, population: 1255104, area: 4210, literacyRate: 69.76, urbanization: 22.14, unemploymentRate: 6.7, incomeLevel: 195000, policeStations: 14, riskScore: 39, crimeCount: 378 },
  { id: "ramanagara", name: "Ramanagara", lat: 12.7159, lng: 77.2813, population: 1082739, area: 3556, literacyRate: 69.22, urbanization: 20.35, unemploymentRate: 5.5, incomeLevel: 225000, policeStations: 12, riskScore: 33, crimeCount: 298 },
  { id: "uttara-kannada", name: "Uttara Kannada", lat: 14.6553, lng: 74.8357, population: 1436847, area: 10291, literacyRate: 84.06, urbanization: 28.37, unemploymentRate: 4.5, incomeLevel: 275000, policeStations: 20, riskScore: 30, crimeCount: 356 },
  { id: "yadgir", name: "Yadgir", lat: 16.7700, lng: 77.1380, population: 1174271, area: 5234, literacyRate: 51.83, urbanization: 16.89, unemploymentRate: 9.8, incomeLevel: 128000, policeStations: 12, riskScore: 68, crimeCount: 645 },
  { id: "vijayanagara", name: "Vijayanagara", lat: 15.3350, lng: 76.4620, population: 1068818, area: 4653, literacyRate: 69.45, urbanization: 25.67, unemploymentRate: 7.0, incomeLevel: 185000, policeStations: 14, riskScore: 51, crimeCount: 478 },
];

export const districtBoundaryStyle = {
  color: '#3b82f6',
  weight: 1.5,
  opacity: 0.6,
  fillColor: '#3b82f6',
  fillOpacity: 0.08,
};

export const riskColors = {
  low: '#22c55e',
  medium: '#f59e0b',
  high: '#ef4444',
};

export function getRiskLevel(score: number): 'low' | 'medium' | 'high' {
  if (score <= 30) return 'low';
  if (score <= 70) return 'medium';
  return 'high';
}

export function getRiskColor(score: number): string {
  const level = getRiskLevel(score);
  return riskColors[level];
}
