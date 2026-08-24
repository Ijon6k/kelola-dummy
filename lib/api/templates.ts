import type { InboxItem, MobileNotificationItem } from "./types/notifications";

export function getInboxMessage(item: InboxItem) {
  switch (item.type) {
    case 'PROCESSING':
      return {
        title: "Request Penjemputan Diproses!",
        description: `Request penjemputan limbah ${item.wasteType} sedang diproses oleh vendor. Estimasi volume: ${item.volume} ${item.unit}. Jadwal penjemputan akan segera dikonfirmasi.`,
      };
    case 'ON_THE_WAY':
      return {
        title: "Vendor Menuju Lokasi!",
        description: `Vendor telah menerima permintaan penjemputan limbah ${item.wasteType} dan sedang menuju lokasi Anda. Estimasi volume: ${item.volume} ${item.unit}.`,
      };
    case 'ARRIVED':
      return {
        title: "Vendor Telah Tiba!",
        description: `Vendor telah sampai di lokasi penjemputan limbah ${item.wasteType}. Proses pemuatan dan pengangkutan limbah ${item.wasteType} sedang dilakukan oleh vendor. Mohon tunggu hingga proses selesai.`,
      };
    case 'COMPLETED':
      return {
        title: "Proses Pengelolaan Selesai!",
        description: `Seluruh proses pengangkutan dan pengelolaan limbah ${item.wasteType} telah selesai dilakukan sesuai prosedur yang berlaku.`,
      };
    default:
      return {
        title: "Pemberitahuan Baru",
        description: "Ada aktivitas baru terkait pengelolaan limbah Anda.",
      };
  }
}

export function getMobileNotificationMessage(item: MobileNotificationItem) {
  switch (item.type) {
    case 'NEW_PICKUP':
      return {
        title: "Tugas Penjemputan Baru!",
        description: `Halo Tim Operator! Anda ditugaskan untuk menjemput limbah ${item.wasteType || ""} di pabrik ${item.site || ""}. Estimasi volume: ${item.volume || 0} ${item.unit || "Ton"}. Segera menuju lokasi.`,
      };
    case 'SYNC_SUCCESS':
      return {
        title: "Sinkronisasi Berhasil",
        description: `Data penjemputan limbah untuk id ${item.logId || ""} telah berhasil disinkronisasi ke pusat.`,
      };
    case 'REQUEST_SUCCESS':
      return {
        title: "Request Penjemputan Berhasil!",
        description: `Request penjemputan limbah ${item.wasteType || ""} telah berhasil dibuat. Estimasi volume: ${item.volume || 0} ${item.unit || "Ton"}. Vendor akan segera menjemput.`,
      };
    default:
      return {
        title: "Pemberitahuan Baru",
        description: "Ada aktivitas baru terkait pengelolaan limbah Anda.",
      };
  }
}
