"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  MobileSectionHeader,
  MobileHistoryCard,
  MobileQuickAction
} from "@/components/layout/mobile"
import { useMobileHistories } from "@/lib/api/queries"

export default function PabrikHomePage() {
  const router = useRouter()
  const { data: historyData, isLoading } = useMobileHistories("pabrik")
  const items = historyData || []

  return (
    <div className="flex flex-col w-full min-h-full p-4 space-y-6 text-gray-900">

      {/* Quick Actions */}
      <div className="flex flex-col gap-3">
        <MobileQuickAction
          icon="fi-rr-add"
          title="Mulai permintaan penjemputan limbah"
          description="Buat permohonan penjemputan limbah baru untuk diproses oleh tim vendor"
          onClick={() => router.push("/pabrik/pickup-form")}
        />
      </div>

      {/* History Permohonan */}
      <div className="flex flex-col gap-3">
        <MobileSectionHeader
          icon="fi-rr-truck-side"
          title="History Permohonan Limbah"
          actionLabel="Lihat Semua"
          actionHref="/pabrik/history"
        />

        <div className="flex flex-col gap-3">
          {isLoading ? (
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
                actionLabel={item.variant === "dalam-proses" ? "Buka Detail" : "Lihat Hasil"}
                onAction={() => router.push(`/pabrik/history/${item.id}`)}
              />
            ))
          )}
        </div>
        <div className="w-full pb-48"></div>
      </div>

    </div>
  )
}
