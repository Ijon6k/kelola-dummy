export type HistoryVariant = "dalam-proses" | "selesai";

export interface MobileHistoryItem {
  id: string;
  date: string;
  variant: HistoryVariant;
  role: string;
  current_stage?: number;
}

export interface HistoryPieChartData {
  name: string;
  value: number;
  color: string;
}

export interface HistoryPhoto {
  label: string;
  url: string;
}

export interface MobileHistoryDetail {
  id: string;
  vendorName: string;
  location: string;
  sludgeType: string;
  volumeBefore: number;
  resultType: string;
  chartData: HistoryPieChartData[];
  photos: HistoryPhoto[];
}
