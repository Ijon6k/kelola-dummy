"use client";

import React, { useRef } from "react";
import { Download } from "lucide-react";
import type { ChatBlock } from "../../../lib/api/types/chat";

interface ReportBlockProps {
  block: ChatBlock & { type: "report" };
}

export function ReportBlock({ block }: ReportBlockProps) {
  const reportRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (typeof window === "undefined" || !reportRef.current) return;
    
    // Dynamic import to avoid SSR issues with window object
    const html2pdf = (await import("html2pdf.js")).default;
    
    const element = reportRef.current;
    const opt = {
      margin:       1,
      filename:     `${block.title.replace(/\s+/g, "_").toLowerCase()}.pdf`,
      image:        { type: 'jpeg' as const, quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in' as const, format: 'letter' as const, orientation: 'portrait' as const }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="w-full my-4 relative group">
      {/* Download Button */}
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
        >
          <span>Download</span>
          <Download className="w-4 h-4" />
        </button>
      </div>

      {/* Report Content to be PDF'd */}
      <div 
        ref={reportRef}
        className="p-8 bg-white border border-gray-200 rounded-xl shadow-sm text-gray-800"
      >
        <h1 className="text-2xl font-bold mb-6 text-gray-900">{block.title}</h1>
        <div className="prose max-w-none text-gray-600">
          <p>{block.content}</p>
        </div>
      </div>
    </div>
  );
}
