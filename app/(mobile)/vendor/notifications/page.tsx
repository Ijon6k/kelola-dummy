"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { MobileNotificationCard } from "@/components/layout/mobile"
import { EmptyState } from "@/components/ui/empty-state"
import { Bell } from "lucide-react"
import { useMobileNotifications } from "@/lib/api/queries"
import { getMobileNotificationMessage } from "@/lib/api/templates"

export default function VendorNotificationsPage() {
  const router = useRouter()
  const { data: notificationsData, isLoading } = useMobileNotifications("vendor", false)
  const notifications = notificationsData || []

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center w-full min-h-[50vh] p-4 bg-white text-gray-500">
        Memuat notifikasi...
      </div>
    )
  }

  if (notifications.length === 0) {
    return (
      <div className="flex flex-col w-full min-h-full p-4 bg-white pb-12">
        <EmptyState
          icon={<Bell className="w-12 h-12 text-gray-400" />}
          title="Tidak Ada Notifikasi"
          description="Anda belum memiliki notifikasi baru saat ini."
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col w-full min-h-full p-4 space-y-4 text-gray-900 pb-28">
      <div className="flex flex-col gap-3">
        {notifications.map((notif) => {
          const message = getMobileNotificationMessage(notif);
          return (
            <MobileNotificationCard
              key={notif.id}
              title={message.title}
              description={message.description}
              onAction={notif.hasAction ? () => router.push("/vendor/scan-qr") : undefined}
            />
          );
        })}
      </div>
      <div className="w-full h-24"></div>
    </div>
  )
}

