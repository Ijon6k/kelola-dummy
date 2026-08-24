import type { HistoryPieChartData } from "./history-pie-chart"

export interface HistoryPhoto {
  label: string;
  url: string;
}

export interface HistoryDetailData {
  id: string;
  vendorName: string;
  location: string;
  sludgeType: string;
  volumeBefore: number;
  resultType: string;
  chartData: HistoryPieChartData[];
  photos: HistoryPhoto[];
}
