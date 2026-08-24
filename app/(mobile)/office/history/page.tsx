"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { MobileHistoryCard } from "@/components/layout/mobile"
import { EmptyState } from "@/components/ui/empty-state"
import { ClipboardList } from "lucide-react"
import { useMobileHistories } from "@/lib/api/queries"

export default function OfficeHistoryPage() {
  const router = useRouter()
  const { data: historyData, isLoading } = useMobileHistories("office")
  const items = historyData || []

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center w-full min-h-[50vh] p-4 bg-white text-gray-500">
        Memuat riwayat...
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col w-full min-h-full p-4 bg-white pb-12">
        <EmptyState
          icon={<ClipboardList className="w-12 h-12 text-gray-400" />}
          title="Belum Ada Riwayat"
          description="Anda belum memiliki riwayat tugas penjemputan limbah."
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col w-full min-h-full p-4 space-y-4 text-gray-900 pb-12">
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <MobileHistoryCard
            key={item.id}
            id={item.id}
            date={item.date}
            variant={item.variant}
            actionLabel={item.variant === "dalam-proses" ? "Buka Detail" : "Lihat Hasil"}
            onAction={() => router.push(`/office/history/${item.id}`)}
          />
        ))}
      </div>
    </div>
  )
}

