"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import CustomLoader from "@/components/ui/custom-loader";

interface MobileHistoryCardProps {
  id: string;
  date: string;
  variant: "dalam-proses" | "selesai";
  actionLabel: string;
  onAction?: () => void;
}

export const MobileHistoryCard = ({
  id,
  date,
  variant,
  actionLabel,
  onAction,
}: MobileHistoryCardProps) => {
  const isProcessing = variant === "dalam-proses";
  const statusLabel = isProcessing ? "Dalam Proses" : "Selesai";

  return (
    <div className="relative flex flex-col p-4 bg-white border border-[var(--neutral-5)] rounded-md w-full">
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
          <div
            className={cn(
              "w-12 h-12 rounded-md flex items-center justify-center shrink-0 border",
              isProcessing
                ? "bg-purple-50 border-purple-100 text-purple-500"
                : "bg-green-50 border-green-200 text-green-700",
            )}
          >
            {isProcessing ? (
              <CustomLoader size={24} />
            ) : (
              <i className="fi fi-rr-checkbox text-2xl flex items-center"></i>
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-gray-900">{id}</span>
            <span className="text-xs text-gray-500">{date}</span>
          </div>
        </div>
        <span
          className={cn(
            "text-[10px] font-medium",
            isProcessing ? "text-purple-600" : "text-green-900",
          )}
        >
          {statusLabel}
        </span>
      </div>
      <div className="flex absolute right-2 bottom-2 justify-end mt-1">
        <button
          type="button"
          onClick={onAction}
          className="px-3 py-1 bg-gray-100 text-gray-800 text-[10px] font-medium rounded-full hover:bg-gray-200 transition-colors"
        >
          {actionLabel}
        </button>
      </div>
    </div>
  );
};
