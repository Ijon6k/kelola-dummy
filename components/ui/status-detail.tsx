import * as React from "react"
import { cn } from "@/lib/utils"

export type StatusDetailType = "completed" | "turn-off" | "progress";

interface StatusDetailProps {
  status: StatusDetailType;
  dateStr?: string;
  className?: string;
}

export function StatusDetail({ status, dateStr, className }: StatusDetailProps) {
  let icon = null;
  let title = "";
  let description = "";
  const iconWrapperClass = "";

  switch (status) {
    case "completed":
      icon = <img src="https://placehold.co/120x120/dcfce7/16a34a?text=Icon" alt="Completed" className="w-16 h-16 rounded-full object-cover" />;
      title = "Service Completed";
      description = `Waste management service was completed on ${dateStr || ""}`;
      break;
    case "turn-off":
      icon = <img src="https://placehold.co/120x120/eff6ff/3b82f6?text=Icon" alt="Turn Off" className="w-16 h-16 rounded-full object-cover" />;
      title = "Looks like vendor turn off their location";
      description = "";
      break;
    case "progress":
    default:
      icon = <img src="https://placehold.co/120x120/fef9c3/ca8a04?text=Icon" alt="On Progress" className="w-16 h-16 rounded-full object-cover" />;
      title = "Service on Progress";
      description = `Waste management service is currently ongoing`;
      break;
  }

  return (
    <div className={cn("flex flex-col items-center justify-center text-center p-6 h-full min-h-[350px] md:min-h-[450px]", className)}>
      <div className={cn("mb-4", iconWrapperClass)}>
        {icon}
      </div>
      <h3 className="text-base font-semibold text-black mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-gray-500 max-w-xs mx-auto">{description}</p>
      )}
    </div>
  )
}
