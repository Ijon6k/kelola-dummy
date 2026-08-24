import type {
  SludgeDistribution,
  SludgeSummary,
  SludgeTrend,
} from "../api/types";

export const sludgeSummary: SludgeSummary = {
  hazardous: 1500,
  nonHazardous: 2500,
  landfillDiversionRate: 2.72,
  complianceRate: 98.5,
};

export const sludgeTrends: SludgeTrend[] = [
  { month: "Jan", hazardous: 120, nonHazardous: 240 },
  { month: "Feb", hazardous: 350, nonHazardous: 470 },
  { month: "Mar", hazardous: 300, nonHazardous: 420 },
  { month: "Apr", hazardous: 400, nonHazardous: 520 },
  { month: "May", hazardous: 450, nonHazardous: 570 },
  { month: "Jun", hazardous: 480, nonHazardous: 600 },
  { month: "Jul", hazardous: 500, nonHazardous: 620 },
  { month: "Aug", hazardous: 520, nonHazardous: 640 },
  { month: "Sep", hazardous: 550, nonHazardous: 670 },
  { month: "Oct", hazardous: 580, nonHazardous: 700 },
  { month: "Nov", hazardous: 600, nonHazardous: 720 },
  { month: "Dec", hazardous: 620, nonHazardous: 740 },
];

export const sludgeDistribution: SludgeDistribution[] = [
  { type: "Hazardous", value: 60 },
  { type: "Non-Hazardous", value: 40 },
];
