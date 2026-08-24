"use client"

import * as React from "react"
import { useParams } from "next/navigation"
import { HistoryPieChart } from "./history-pie-chart"
import { useMobileHistoryDetail } from "@/lib/api/queries"

export function HistoryDetailView() {
  const params = useParams()
  const id = params.id as string

  const { data, isLoading } = useMobileHistoryDetail(id)

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center w-full min-h-[50vh] bg-white text-gray-500">
        Memuat detail riwayat...
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center w-full min-h-[50vh] bg-white text-gray-500">
        Data tidak ditemukan
      </div>
    )
  }

  return (
    <div className="flex flex-col w-full min-h-full p-4 space-y-8 bg-white">
      
      {/* Information Details */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-900">ID Pesanan</span>
          <span className="text-sm font-normal text-gray-700">{data.id}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-900">Vendor</span>
          <span className="text-sm font-normal text-gray-700">{data.vendorName}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-900">Lokasi</span>
          <span className="text-sm font-normal text-gray-700">{data.location}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-900">Tipe Sludge</span>
          <span className="text-sm font-normal text-gray-700">{data.sludgeType}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-900">Sebelum Dikelola</span>
          <span className="text-sm font-normal text-gray-700">{data.volumeBefore} Ton</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-900">Hasil Pengelolaan</span>
          <span className="text-sm font-normal text-gray-700">{data.resultType}</span>
        </div>
      </div>

      <div className="w-full h-px bg-gray-200"></div>

      {/* Chart Section */}
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-bold text-gray-900">Hasil Pengelolaan Limbah</h3>
        <HistoryPieChart data={data.chartData} />
      </div>

      {/* Bukti Foto Section */}
      <div className="flex flex-col gap-4 pb-12">
        <h3 className="text-sm font-bold text-gray-900">Bukti Foto</h3>
        <div className="grid grid-cols-3 gap-2">
          {data.photos.map((photo, index) => (
            <div key={index} className="relative aspect-[3/4] rounded-lg overflow-hidden border border-[var(--neutral-5)]">
              <img 
                src={photo.url} 
                alt={photo.label} 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                <span className="text-[10px] text-white font-medium">{photo.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
