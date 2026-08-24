"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  MobileSectionHeader,
  MobileHistoryCard,
  MobileNotificationCard,
  MobileQuickAction
} from "@/components/layout/mobile"
import { useMobileHistories, useMobileNotifications } from "@/lib/api/queries"
import { getMobileNotificationMessage } from "@/lib/api/templates"

export default function VendorHomePage() {
  const router = useRouter()
  const { data: historyData, isLoading: loadingHistory } = useMobileHistories("vendor")
  const { data: notificationsData, isLoading: loadingNotifications } = useMobileNotifications("vendor", false)

  const items = historyData || []
  const notifications = notificationsData || []

  return (
    <div className="flex flex-col w-full min-h-full p-4 space-y-6 text-gray-900">

      {/* Quick Actions */}
      <div className="flex flex-col gap-3">
        <MobileQuickAction
          icon="fi-rr-add"
          title="Mulai Aktivitas Pengelolaan limbah"
          description="Mulai rekam aktivitas penjemputan guna memastikan kepatuhan data antara pabrik dan vendor"
          onClick={() => router.push("/vendor/scan-qr")}
        />

        <MobileQuickAction
          icon="fi-rr-list-check"
          title="Daftar Aktivitas Selesai"
          description="Lihat daftar lengkap hasil penjemputan limbah yang sudah berhasil tersinkronisasi ke pusat"
        />
      </div>

      {/* Pusat Notifikasi */}
      <div className="flex flex-col gap-3">
        <MobileSectionHeader
          icon="fi-rr-bell-ring"
          title="Pusat Notifikasi"
          actionLabel="Lihat Semua"
          actionHref="/vendor/notifications"
        />

        {loadingNotifications ? (
          <div className="text-sm text-gray-500 py-2 text-center">Memuat notifikasi...</div>
        ) : notifications.length === 0 ? (
          <div className="text-sm text-gray-500 py-2 text-center">Tidak ada notifikasi</div>
        ) : (
          notifications.slice(0, 1).map((notif) => {
            const message = getMobileNotificationMessage(notif);
            return (
              <MobileNotificationCard 
                key={notif.id}
                title={message.title}
                description={message.description}
                onAction={notif.hasAction ? () => router.push("/vendor/scan-qr") : undefined}
              />
            );
          })
        )}
      </div>

      {/* History Pengelolaan Limbah */}
      <div className="flex flex-col gap-3">
        <MobileSectionHeader
          icon="fi-rr-truck-side"
          title="History Pengelolaan Limbah"
          actionLabel="Lihat Semua"
          actionHref="/vendor/history"
        />

        <div className="flex flex-col gap-3">
          {loadingHistory ? (
            <div className="text-sm text-gray-500 py-4 text-center">Memuat riwayat...</div>
          ) : items.length === 0 ? (
            <div className="text-sm text-gray-500 py-4 text-center">Belum ada riwayat</div>
          ) : (
            items.slice(0, 3).map((item) => (
              <MobileHistoryCard
                key={item.id}
                id={item.id}
                date={item.date}
                variant={item.variant}
                actionLabel={item.variant === "dalam-proses" ? "Buka Formulir" : "Lihat Hasil"}
                onAction={() => {
                  if (item.variant === "dalam-proses") {
                    const stage = (item as any).current_stage || 1;
                    if (stage === 1) router.push(`/vendor/form/${item.id}/info-pengelolaan`);
                    else if (stage === 2) router.push(`/vendor/form/${item.id}/info-penimbangan`);
                    else if (stage >= 3) router.push(`/vendor/form/${item.id}/info-hasil`);
                  } else {
                    router.push(`/vendor/history/${item.id}`);
                  }
                }}
              />
            ))
          )}
        </div>
        <div className="w-full pb-48"></div>
      </div>

    </div>
  )
}
