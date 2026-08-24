"use client"

import * as React from "react"
import { useParams, useRouter } from "next/navigation"
import { PhotoCaptureField } from "@/components/layout/mobile"

export default function InfoPengelolaanPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  
  const [photoData, setPhotoData] = React.useState<string | null>(null)

  const handleSubmit = () => {
    router.push(`/vendor/form/${id}/info-penimbangan`)
  }

  return (
    <div className="flex flex-col w-full min-h-full p-4 space-y-6">
      
      {/* Form Fields */}
      <div className="flex flex-col gap-4">
        
        {/* Identitas Vendor */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="identitas-vendor" className="text-sm font-semibold text-gray-900">Identitas Vendor</label>
          <div className="w-full p-3 border border-[var(--neutral-5)] rounded-md bg-white text-gray-900 text-sm">
            PT Pituku
          </div>
        </div>

        {/* Lokasi Pickup */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="lokasi-pickup" className="text-sm font-semibold text-gray-900">Lokasi Pickup</label>
          <div className="w-full p-3 border border-[var(--neutral-5)] rounded-md bg-white text-gray-900 text-sm">
            Jl. Bekasi Raya Jatibening
          </div>
        </div>

        {/* Pilih Kategori Sludge */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="pilih-kategori-sludge" className="text-sm font-semibold text-gray-900">Pilih Kategori Sludge</label>
          <div className="relative">
            <select id="lokasi-pickup" className="w-full p-3 border border-[var(--neutral-5)] rounded-md bg-white text-gray-900 text-sm appearance-none outline-none focus:border-blue-500 transition-colors">
              <option value="sludge-b3">Sludge B3</option>
              <option value="sludge-non-b3">Sludge Non-B3</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
              <i className="fi fi-rr-angle-small-down"></i>
            </div>
          </div>
        </div>

        {/* Ambil Bukti Foto */}
        <PhotoCaptureField 
          label="Ambil Bukti Foto"
          value={photoData}
          onChange={setPhotoData}
        />
        
      </div>

      <div className="mt-auto pt-8">
        <button type="button" 
          onClick={handleSubmit}
          className="w-full py-3 bg-blue-600 text-white rounded-md font-semibold text-sm active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
        >
          <span>Selanjutnya</span>
          <i className="fi fi-rr-angle-small-right flex items-center mt-0.5"></i>
        </button>
      </div>

    </div>
  )
}
