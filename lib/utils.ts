import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string | undefined): string {
  if (!dateString) return "...";
  
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;

  const day = String(date.getDate()).padStart(2, "0");
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();

  return `${day} ${month} ${year}`;
}

export const OUTCOME_COLORS: Record<string, string> = {
  "compost": "#7cc67c",
  "alternative fuel": "#8ec5f9",
  "biogas": "#f6d581",
  "landfill": "#e3938b",
  "rdf cement kiln": "#8ec5f9",
};

export function getOutcomeColor(name: string, index: number): string {
  const key = name.toLowerCase().trim();
  if (OUTCOME_COLORS[key]) {
    return OUTCOME_COLORS[key];
  }
  const fallbacks = ["#7cc67c", "#8ec5f9", "#f6d581", "#e3938b", "#a855f7", "#6366f1"];
  return fallbacks[index % fallbacks.length];
}

export async function downloadFile(url: string, filename: string): Promise<void> {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  } catch (error) {
    console.error("Download failed:", error);
    window.open(url, '_blank');
  }
}

export function getTitle(path: string): string {
  const segments = path.split("/").filter(Boolean);
  const lastSegment = segments[segments.length - 1];

  if (!lastSegment || lastSegment === "dashboard") return "Dashboard";

  return lastSegment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());
}

