export type ChatBlock =
  | { type: "text" | "markdown"; content: string }
  | {
      type: "chart";
      chart_type: string;
      title: string;
      data: any[];
    }
  | { type: "report"; title: string; content: string };

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  timestamp: string;
  blocks: ChatBlock[];
}
