export interface Site {
  id: string;
  name: string;
}

export interface Vendor {
  id: string;
  name: string;
}

export interface FacilityPic {
  id: number;
  name: string;
  email: string;
}

export interface FacilityTrendItem {
  month: string;
  hazardous: number;
  nonHazardous: number;
}

export interface ApiFacility {
  id: number;
  facility_name: string;
  facility_location: string;
  vendor_name: string;
  assign_sites_pic: string;
  assign_vendor_pic: string;
  site_name: string;
  location: string;
  province: string;
  vendor: string;
  facility_type: string;
  status: boolean;
  contribution: number | null;
  pic_site: FacilityPic | null;
  pic_vendor: FacilityPic | null;
  totalSludgeB3?: number;
  totalSludgeNonB3?: number;
  landfillDiversion?: number;
  trends?: FacilityTrendItem[];
}
