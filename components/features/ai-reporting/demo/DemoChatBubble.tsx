"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import { Download } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { ChatBlock } from "./DemoScenario";

interface DemoChatBubbleProps {
  role: "user" | "assistant";
  prompt?: string;
  blocks?: ChatBlock[];
  isReport?: boolean;
  onDownload?: () => void;
}

function DemoChartBlock({ block }: { block: ChatBlock }) {
  if (!block.data) return null;
  return (
    <div className="my-6">
      {block.title && (
        <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-1">
          {block.title}
        </h3>
      )}
      {block.subtitle && (
        <p className="text-sm text-gray-500 mb-4">{block.subtitle}</p>
      )}
      <div className="p-4 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-xl">
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={block.data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} />
              <Tooltip cursor={{ fill: "#F9FAFB" }} />
              <Bar dataKey="value" fill="#2563EB" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export function DemoChatBubble({
  role,
  prompt,
  blocks,
  isReport,
  onDownload,
}: DemoChatBubbleProps) {
  const isUser = role === "user";

  return (
    <div className={`w-full flex ${isUser ? "justify-end" : "justify-start"} mb-8`}>
      <div className="w-full max-w-3xl">
        {isUser ? (
          /* User Bubble: bg-secondary-50 color, no border */
          <div className="flex justify-end">
            <div className="px-5 py-3.5 bg-secondary-50 dark:bg-secondary-950/20 text-gray-800 dark:text-gray-200 rounded-[20px] rounded-tr-sm text-[15px] font-medium max-w-[85%] md:max-w-[70%]">
              {prompt}
            </div>
          </div>
        ) : (
          /* Assistant Bubble: Framed report canvas if isReport is true, otherwise plain text */
          <div className={
            isReport 
              ? "w-full text-gray-800 dark:text-gray-200 text-[15px] leading-relaxed relative border border-[#D9D9D9] dark:border-gray-800 rounded-2xl p-6 md:p-8"
              : "w-full text-gray-800 dark:text-gray-200 text-[15px] leading-relaxed relative"
          }>
            {/* Download Button: Positioned cleanly inside the frame */}
            {onDownload && isReport && (
              <div className="flex justify-end mb-6">
                <button
                  onClick={onDownload}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md border border-[#D9D9D9] transition-all cursor-pointer shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
              </div>
            )}

            {/* Render JSON blocks dynamically */}
            <div className="space-y-4 w-full">
              {blocks &&
                blocks.map((block, idx) => {
                  if (block.type === "markdown" && block.content) {
                    return (
                      <div key={idx} className="w-full text-gray-800 dark:text-gray-200">
                        <ReactMarkdown
                          components={{
                            h1: ({ ...props }) => <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-6 mb-4" {...props} />,
                            h2: ({ ...props }) => <h2 className="text-xl font-medium text-gray-900 dark:text-white mt-5 mb-3" {...props} />,
                            h3: ({ ...props }) => <h3 className="text-lg font-medium text-gray-850 dark:text-gray-200 mt-4 mb-2" {...props} />,
                            p: ({ ...props }) => <p className="text-[15px] leading-relaxed text-gray-700 dark:text-gray-300 mb-4" {...props} />,
                            ul: ({ ...props }) => <ul className="list-disc pl-5 mb-4 space-y-2 text-gray-600 dark:text-gray-400" {...props} />,
                            ol: ({ ...props }) => <ol className="list-decimal pl-5 mb-4 space-y-2 text-gray-600 dark:text-gray-400" {...props} />,
                            li: ({ ...props }) => <li className="text-[14px] leading-relaxed" {...props} />,
                            strong: ({ ...props }) => <strong className="font-semibold text-gray-900 dark:text-white" {...props} />,
                          }}
                        >
                          {block.content}
                        </ReactMarkdown>
                      </div>
                    );
                  }
                  if (block.type === "chart") {
                    return <DemoChartBlock key={idx} block={block} />;
                  }
                  return null;
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
