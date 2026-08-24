import { fetcher } from "../client";
import type { ChatMessage } from "../types/chat";

export const chatService = {
  // TODO: [AI API INTEGRATION] - Hapus fungsi mock ini nanti
  // Ini hanya untuk mengambil skenario demo lengkap dari db.json
  getMockScenario: () => fetcher<ChatMessage[]>("/chatHistory"),

  // TODO: [AI API INTEGRATION] - Gunakan fungsi ini untuk memanggil backend asli
  // sendMessage: (message: string) => 
  //   fetcher<ChatMessage>("/api/chat", {
  //     method: "POST",
  //     body: JSON.stringify({ message }),
  //   }),
};
