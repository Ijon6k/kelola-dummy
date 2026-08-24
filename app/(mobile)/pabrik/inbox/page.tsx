"use client"

import * as React from "react"
import { MobileNotificationCard } from "@/components/layout/mobile"
import { EmptyState } from "@/components/ui/empty-state"
import { Inbox } from "lucide-react"
import { useMobileNotifications } from "@/lib/api/queries"
import { getMobileNotificationMessage } from "@/lib/api/templates"

export default function PabrikInboxPage() {
  const { data: notificationsData, isLoading } = useMobileNotifications("pabrik", true)
  const notifications = notificationsData || []

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center w-full min-h-[50vh] p-4 bg-white text-gray-500">
        Memuat kotak masuk...
      </div>
    )
  }

  if (notifications.length === 0) {
    return (
      <div className="flex flex-col w-full min-h-full p-4 bg-white pb-12">
        <EmptyState
          icon={<Inbox className="w-12 h-12 text-gray-400" />}
          title="Kotak Masuk Kosong"
          description="Anda belum memiliki pesan atau notifikasi baru saat ini."
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col w-full min-h-full p-4 space-y-4 bg-white pb-12">
      {notifications.map((notif) => {
        const message = getMobileNotificationMessage(notif);
        return (
          <MobileNotificationCard
            key={notif.id}
            title={message.title}
            description={message.description}
          />
        );
      })}
    </div>
  )
}
