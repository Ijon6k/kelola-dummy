"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface MobileNotificationCardProps {
  title: string
  description: string
  onAction?: () => void
}

type NotificationVariant = {
  icon: string
  iconBg: string
  iconBorder: string
  iconColor: string
  actionLabel?: string
}

// Konfigurasi visual UI berdasarkan judul (title) notifikasi
const NOTIFICATION_STYLES: Record<string, NotificationVariant> = {
  "Tugas Penjemputan Baru!": {
    icon: "fi-rr-envelope",
    iconBg: "bg-blue-50",
    iconBorder: "border-blue-100",
    iconColor: "text-blue-600",
    actionLabel: "Mulai Proses"
  },
  "Sinkronisasi Berhasil": {
    icon: "fi-rr-cloud-check",
    iconBg: "bg-green-50",
    iconBorder: "border-green-100",
    iconColor: "text-green-600",
    actionLabel: "Lihat Detail"
  },
  "Request Penjemputan Berhasil!": {
    icon: "fi-rr-check",
    iconBg: "bg-green-50",
    iconBorder: "border-green-100",
    iconColor: "text-green-600",
    actionLabel: undefined
  },
  "DEFAULT": {
    icon: "fi-rr-bell",
    iconBg: "bg-gray-50",
    iconBorder: "border-gray-200",
    iconColor: "text-gray-600",
    actionLabel: undefined
  }
}

export const MobileNotificationCard = ({
  title,
  description,
  onAction,
}: MobileNotificationCardProps) => {
  // Ambil gaya visual dari title, fallback ke DEFAULT jika tidak ditemukan
  const style = NOTIFICATION_STYLES[title] || NOTIFICATION_STYLES.DEFAULT

  return (
    <div className="bg-white border border-[var(--neutral-5)] rounded-md overflow-hidden w-full text-left">
      <div className="flex items-center gap-2 p-2 border-b border-[var(--neutral-5)] bg-gray-50/50">
        <div className={cn("w-6 h-6 rounded-sm flex items-center justify-center border", style.iconBg, style.iconBorder, style.iconColor)}>
          <i className={cn("fi", style.icon, "text-[10px] flex items-center")}></i>
        </div>
        <span className="text-xs font-bold text-gray-900">{title}</span>
      </div>
      <div className="p-4 flex flex-col gap-2">
        <p className="text-[10px] font-regular text-gray-900 leading-relaxed">
          {description}
        </p>
        {style.actionLabel && onAction && (
          <div className="flex justify-end mt-1">
            <button type="button"
              onClick={onAction}
              className="px-3 py-1 bg-gray-100 text-gray-800 text-[10px] font-medium rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
            >
              {style.actionLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

