import type {
  DomesticBreakdown,
  DomesticSummary,
  DomesticTrend,
} from "../api/types";

export const domesticSummary: DomesticSummary = {
  organic: 140,
  recyclable: 100,
  residual: 130,
  landfillDiversion: 15.2,
};

export const domesticTrends: DomesticTrend[] = [
  { month: "Jan", value: 120 },
  { month: "Feb", value: 340 },
  { month: "Mar", value: 300 },
  { month: "Apr", value: 400 },
  { month: "May", value: 450 },
  { month: "Jun", value: 480 },
  { month: "Jul", value: 500 },
  { month: "Aug", value: 520 },
  { month: "Sep", value: 550 },
  { month: "Oct", value: 580 },
  { month: "Nov", value: 600 },
  { month: "Dec", value: 620 },
];

export const domesticBreakdown: DomesticBreakdown[] = [
  { type: "Food Waste", value: 80, category: "ORGANIC" },
  { type: "Garden Waste", value: 60, category: "ORGANIC" },
  { type: "Paper Waste", value: 350, category: "RECYCLABLE" },
  { type: "Plastic Waste", value: 150, category: "RECYCLABLE" },
  { type: "Smoking Waste", value: 90, category: "RESIDUAL" },
  { type: "Others", value: 40, category: "RESIDUAL" },
];
