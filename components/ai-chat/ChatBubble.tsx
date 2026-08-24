import React from "react";
import type { ChatMessage } from "../../lib/api/types/chat";
import { BlockRenderer } from "./BlockRenderer";

interface ChatBubbleProps {
  message: ChatMessage;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`w-full flex ${isUser ? "justify-end" : "justify-start"} mb-8`}>
      {/* Message Content Area */}
      <div
        className={`flex flex-col gap-2 max-w-[85%] md:max-w-[75%] ${
          isUser ? "items-end" : "items-start"
        }`}
      >
        <div
          className={`${
            isUser
              ? "px-5 py-3.5 bg-[#E8F0FE] text-gray-800 rounded-3xl rounded-tr-sm text-[15px]" // Gaya balon chat User mirip screenshot
              : "w-full text-gray-800 text-[15px] leading-relaxed" // AI tanpa kotak background
          }`}
        >
          {message.blocks.map((block, idx) => (
            <div key={idx} className={`${idx !== 0 ? "mt-4" : ""} w-full`}>
              <BlockRenderer block={block} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
