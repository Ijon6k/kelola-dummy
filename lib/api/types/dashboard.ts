export interface Overview {
  totalWaste: number;
  industrialWaste: number;
  domesticWaste: number;
  sites: number;
  activeVendors: number;
}

export interface SludgeSummary {
  hazardous: number;
  nonHazardous: number;
  landfillDiversionRate: number;
  complianceRate: number;
}

export interface SludgeTrend {
  month: string;
  hazardous: number;
  nonHazardous: number;
}

export interface SludgeDistribution {
  type: string;
  value: number;
}

export interface DomesticSummary {
  organic: number;
  recyclable: number;
  residual: number;
  landfillDiversion: number;
}

export interface DomesticTrend {
  month: string;
  value: number;
}

export interface DomesticBreakdown {
  type: string;
  value: number;
  category: "ORGANIC" | "RECYCLABLE" | "RESIDUAL";
}

export interface MonthlyWasteGeneration {
  month: string;
  domestic: number;
  industrial: number;
}

export interface FacilityContributor {
  rank?: number;
  id?: number;
  facility_name?: string;
  vendor_name?: string;
  site_name: string;
  region?: string;
  vendor?: string;
  facility_type: string;
  status?: boolean;
  contribution?: number;
  total_volume: number;
}
