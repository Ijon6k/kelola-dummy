export interface ChatBlock {
  type: "markdown" | "chart";
  content?: string;
  chart_type?: string;
  title?: string;
  subtitle?: string;
  data?: { label: string; value: number }[];
}

export interface ScenarioItem {
  prompt: string;
  blocks: ChatBlock[];
  delay: number;
  isReport?: boolean;
}

export const DemoScenario: ScenarioItem[] = [
  {
    prompt: "tolong cek data tren pengelolaan limbah perusahaan saya, kenapa penjualan minggu ini turun ya?",
    delay: 1500,
    blocks: [
      {
        type: "markdown",
        content: "Halo, saya telah menganalisis data pengelolaan limbah Anda. Terdapat peningkatan volume limbah sebesar 15% dibandingkan periode sebelumnya. Faktor utama yang berkontribusi adalah meningkatnya aktivitas operasional serta penurunan tingkat daur ulang pada beberapa kategori limbah. Berikut rincian analisis dan rekomendasinya:"
      },
      {
        type: "chart",
        chart_type: "bar",
        title: "Tren Pengelolaan Limbah",
        subtitle: "Grafik ini sudah merangkum seluruh data pengelolaan perusahaan Anda.",
        data: [
          { label: "Mon", value: 9000 },
          { label: "Tue", value: 8300 },
          { label: "Wed", value: 6000 },
          { label: "Thu", value: 6300 },
          { label: "Fri", value: 4100 },
          { label: "Sat", value: 3400 },
          { label: "Sun", value: 2900 }
        ]
      },
      {
        type: "markdown",
        content: "**Volume Limbah Meningkat:** Total limbah yang dihasilkan meningkat 15% dibanding periode sebelumnya, dengan kontribusi terbesar berasal dari aktivitas produksi dan operasional harian."
      }
    ]
  },
  {
    prompt: "Bisa tolong buatkan laporan pelaporan limbah selama 3 bulan terakhir untuk seluruh pabrik yang terdaftar beserta benchmarknya?",
    delay: 1500,
    isReport: true,
    blocks: [
      {
        type: "markdown",
        content: `# Laporan Analisis Pengelolaan Limbah Triwulan (Q2 2026)

Laporan ini merangkum data pembuangan, pengolahan, dan daur ulang limbah selama 3 bulan terakhir (April, Mei, Juni 2026) dari pabrik manufaktur yang terdaftar di sistem KelolaLimbah. Dokumen ini dirancang untuk memberikan gambaran kinerja kepatuhan lingkungan serta perbandingan efisiensi antarsite (benchmarking).

## 1. Ringkasan Eksekutif

Selama triwulan kedua tahun 2026, total limbah yang dihasilkan oleh seluruh pabrik terdaftar mencapai **142.5 Ton**, dengan rincian **85.2 Ton limbah non-B3** dan **57.3 Ton limbah B3 (Hazardous)**. Tingkat pengalihan limbah dari TPA (Landfill Diversion Rate) rata-rata berada pada angka **94.8%**, yang berarti sebagian besar limbah berhasil didaur ulang, dikomposkan, atau dijadikan bahan bakar alternatif (co-processing).

Meskipun volume produksi meningkat sebesar 8% di seluruh site manufaktur, total limbah kumulatif hanya naik sebesar 2.1%. Hal ini mengindikasikan peningkatan efisiensi material yang signifikan berkat penerapan sistem pemilahan otomatis di Cikarang dan Cilegon.

## 2. Kinerja per Pabrik & Benchmarking

Berikut adalah analisis komparatif kinerja pengelolaan limbah antar pabrik utama:

*   **Cikarang Manufacturing (Site Terbesar):** Menghasilkan volume limbah tertinggi sebesar 42.0 Ton, namun memiliki tingkat daur ulang terbaik mencapai 96.2%. Pabrik ini menjadi benchmark utama untuk pengelolaan limbah domestik organik.
*   **Cilegon Factory:** Menghasilkan 38.0 Ton limbah dengan rasio limbah B3 tertinggi (60% dari total pembuangan). Mengalami masalah kebocoran penampungan sementara pada bulan Mei yang telah dimitigasi dengan baik.
*   **Pabrik Bekasi & Tangerang:** Menunjukkan tren penurunan limbah domestik yang stabil rata-rata 12% per bulan setelah kampanye zero-plastic di area perkantoran pabrik.`
      },
      {
        type: "chart",
        chart_type: "bar",
        title: "Perbandingan Volume Limbah antar Pabrik (Q2 2026)",
        subtitle: "Total akumulasi limbah dalam satuan Ton dari April s.d Juni 2026.",
        data: [
          { label: "Cikarang", value: 42 },
          { label: "Cilegon", value: 38 },
          { label: "Bekasi", value: 24 },
          { label: "Tangerang", value: 21 },
          { label: "Others", value: 17 }
        ]
      },
      {
        type: "markdown",
        content: `### Data Benchmarking Efisiensi (Volume Limbah per Unit Produksi)

1.  **Cikarang Site:** 0.12 kg/unit (Kategori: Sangat Efisien)
2.  **Bekasi Site:** 0.15 kg/unit (Kategori: Efisien)
3.  **Cilegon Site:** 0.28 kg/unit (Kategori: Perlu Evaluasi - Overhead Tinggi akibat limbah Sludge B3)

## 3. Analisis Kepatuhan & Regulasi

Seluruh manifes pengiriman limbah B3 telah terintegrasi 100% dengan sistem KLHK Festronik. Pengangkutan oleh pihak ketiga berlisensi (PT. Eco Lestari & PT. Pituku) berjalan tepat waktu dengan tingkat deviasi jadwal kurang dari 3%. 

Indeks kepatuhan lingkungan triwulan ini mencapai **98.5%**, melampaui target korporat sebesar 95%. Tidak ditemukan adanya insiden tumpahan bahan kimia atau pembuangan limbah ilegal selama periode laporan ini.

## 4. Rekomendasi Manajemen

Berdasarkan data benchmarking di atas, tim manajemen menyarankan langkah strategis berikut:

*   **Standardisasi Proses Cilegon:** Menerapkan sistem penyaringan sludge kering seperti yang digunakan di Cikarang untuk mengurangi kandungan air pada limbah lumpur B3 sebelum ditimbang.
*   **Peningkatan Kapasitas TPS:** Meningkatkan kapasitas TPS Limbah B3 di Cilegon sebesar 20% untuk mengantisipasi kenaikan produksi di kuartal berikutnya.
*   **Pelatihan Operator:** Mengadakan kembali sertifikasi penanganan material berbahaya bagi operator baru di seluruh site produksi.`
      }
    ]
  }
];
