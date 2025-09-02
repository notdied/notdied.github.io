export interface CensusData {
  id: string;
  fullName: string;
  dni: string;
  phone: string;
  district: string;
  observations: string;
  latitude: number | null;
  longitude: number | null;
  timestamp: string;
}
