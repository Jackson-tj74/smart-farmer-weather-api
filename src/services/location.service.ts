// A simplified map of key Rwandan districts
const DISTRICT_COORDS: Record<string, { lat: number; lon: number }> = {
  // Kigali City
  'gasabo': { lat: -1.9545, lon: 30.0606 },
  'kicukiro': { lat: -1.9892, lon: 30.0794 },
  'nyarugenge': { lat: -2.0026, lon: 30.0428 },

  // Eastern Province
  'bugesera': { lat: -2.1779, lon: 30.2598 },
  'gatsibo': { lat: -1.4617, lon: 30.4358 },
  'ngoma': { lat: -2.1331, lon: 30.5000 },
  
  // Northern Province
  'musanze': { lat: -1.5189, lon: 29.6378 },
  'gakenke': { lat: -1.6650, lon: 29.7817 },
  
  // Southern Province
  'huye': { lat: -2.5879, lon: 29.7392 },
  'gisagara': { lat: -2.6061, lon: 29.7573 },
  
  // Western Province
  'rubavu': { lat: -1.6904, lon: 29.2529 },
  'karongi': { lat: -2.0404, lon: 29.4114 },
};

export class LocationService {
  static getCoordinates(district: string) {
    if (!district) return null;

    // Normalize input (remove spaces, convert to lowercase)
    const normalized = district.toLowerCase().replace(/\s+/g, '');
    const coords = DISTRICT_COORDS[normalized];

    if (!coords) {
      throw new Error(`District "${district}" coordinates not found in system.`);
    }

    return coords;
  }

  static isValidDistrict(district: string): boolean {
    if (!district) return false;
    const normalized = district.toLowerCase().replace(/\s+/g, '');
    return !!DISTRICT_COORDS[normalized];
  }
}