import type { ChatMessage } from "../api/types/chat";

export const chatHistory: ChatMessage[] = [
  {
    id: "msg-1",
    role: "user",
    timestamp: "2026-07-04T10:00:00Z",
    blocks: [
      {
        type: "text",
        content:
          "tolong cek data tren pengelolaan limbah perusahaan saya, kenapa penjualan minggu ini turun ya?",
      },
    ],
  },
  {
    id: "msg-2",
    role: "assistant",
    timestamp: "2026-07-04T10:00:15Z",
    blocks: [
      {
        type: "markdown",
        content:
          "Halo, saya telah menganalisis data pengelolaan limbah Anda. Terdapat peningkatan volume limbah sebesar 15% dibandingkan periode sebelumnya. Faktor utama yang berkontribusi adalah meningkatnya aktivitas operasional serta penurunan tingkat daur ulang pada beberapa kategori limbah. Berikut rincian analisis dan rekomendasinya:\n\n### Tren Pengelolaan Limbah\n\nGrafik ini sudah merangkum seluruh data pengelolaan perusahaan Anda:",
      },
      {
        type: "chart",
        chart_type: "bar",
        title: "",
        data: [
          { label: "Mon", value: 9000 },
          { label: "Tue", value: 8300 },
          { label: "Wed", value: 6000 },
          { label: "Thu", value: 6300 },
          { label: "Fri", value: 4100 },
          { label: "Sat", value: 3400 },
          { label: "Sun", value: 2900 },
        ],
      },
      {
        type: "markdown",
        content:
          "**Volume Limbah Meningkat:** Total limbah yang dihasilkan meningkat 15% dibanding periode sebelumnya, dengan kontribusi terbesar berasal dari aktivitas produksi dan operasional harian.",
      },
    ],
  },
];
