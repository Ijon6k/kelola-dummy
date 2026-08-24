"use client";

import React from "react";

export function DemoTypingIndicator() {
  return (
    <div className="w-full flex justify-start mb-8">
      <div className="w-full max-w-3xl bg-white dark:bg-gray-900/50 p-6 md:p-8 rounded-2xl border border-gray-100 dark:border-gray-850 shadow-sm flex items-center gap-3">
        <span className="text-[14px] text-gray-500 font-medium">Generating report</span>
        <div className="flex gap-1.5 items-center mt-1">
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
        </div>
      </div>
    </div>
  );
}
