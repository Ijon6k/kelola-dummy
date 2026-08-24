export interface BlockchainStage {
  stage: number;
  action: string;
  timestamp: string;
  tx_hash: string;
}

export interface ActivityLogVerification {
  id: string;
  activityLogId: string;
  stages: BlockchainStage[];
}

export interface ActivityLog {
  id: string;
  site: string;
  vendor: string;
  category: "SLUDGE" | "DOMESTIC";
  wasteType: string;
  volume: number;
  unit: string;
  status: "ON_PROGRESS" | "COMPLETED" | "CANCELLED";
  date: string;
  gps: string | null;
  location?: { lat: number; lng: number };
  outcomes?: { name: string; value: number }[];
  photos?: string[];
}
