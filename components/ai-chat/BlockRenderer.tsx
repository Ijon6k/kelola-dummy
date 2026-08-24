import React from "react";
import type { ChatBlock } from "../../lib/api/types/chat";
import { MarkdownBlock } from "./blocks/MarkdownBlock";
import { ChartBlock } from "./blocks/ChartBlock";
import { ReportBlock } from "./blocks/ReportBlock";

interface BlockRendererProps {
  block: ChatBlock;
}

export function BlockRenderer({ block }: BlockRendererProps) {
  switch (block.type) {
    case "text":
    case "markdown":
      return <MarkdownBlock block={block as any} />;
    case "chart":
      return <ChartBlock block={block as any} />;
    case "report":
      return <ReportBlock block={block as any} />;
    default:
      return <div className="text-red-500">Unknown block type</div>;
  }
}
