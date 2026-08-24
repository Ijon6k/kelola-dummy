import type { MonthlyWasteGeneration, Overview } from "../api/types";

export const wasteOverview: Overview = {
  totalWaste: 33465,
  industrialWaste: 20465,
  domesticWaste: 13000,
  sites: 12,
  activeVendors: 3,
};

export const monthlyWasteGeneration: MonthlyWasteGeneration[] = [
  { month: "Jan", domestic: 420, industrial: 280 },
  { month: "Feb", domestic: 360, industrial: 180 },
  { month: "Mar", domestic: 470, industrial: 310 },
  { month: "Apr", domestic: 390, industrial: 300 },
  { month: "May", domestic: 430, industrial: 280 },
  { month: "Jun", domestic: 450, industrial: 190 },
  { month: "Jul", domestic: 390, industrial: 230 },
  { month: "Aug", domestic: 460, industrial: 320 },
  { month: "Sep", domestic: 430, industrial: 260 },
  { month: "Oct", domestic: 440, industrial: 220 },
  { month: "Nov", domestic: 400, industrial: 250 },
  { month: "Dec", domestic: 430, industrial: 290 },
];
