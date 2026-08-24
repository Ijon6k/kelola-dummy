import React from "react";
import ReactMarkdown from "react-markdown";
import type { ChatBlock } from "../../../lib/api/types/chat";

interface MarkdownBlockProps {
  block: ChatBlock & { type: "text" | "markdown" };
}

export function MarkdownBlock({ block }: MarkdownBlockProps) {
  return (
    <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none">
      <ReactMarkdown>{block.content}</ReactMarkdown>
    </div>
  );
}
