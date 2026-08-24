"use client"

import * as React from "react"
import { useParams, useRouter } from "next/navigation"
import { PhotoCaptureField } from "@/components/layout/mobile"

export default function InfoPenimbanganPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  
  const [photoData, setPhotoData] = React.useState<string | null>(null)

  const handleSubmit = () => {
    router.push(`/vendor/form/${id}/info-hasil`)
  }

  return (
    <div className="flex flex-col w-full min-h-full p-4 space-y-6">
      
      {/* Form Fields */}
      <div className="flex flex-col gap-4">
        
        {/* Masukan Hasil */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="masukan-hasil" className="text-sm font-semibold text-gray-900">Masukan Hasil</label>
          <div className="flex w-full border border-[var(--neutral-5)] rounded-md bg-white overflow-hidden focus-within:border-blue-500 transition-colors">
            <div className="relative border-r border-[var(--neutral-5)] bg-white w-24">
              <select id="masukan-hasil" className="w-full h-full py-3 pl-3 pr-8 text-gray-900 text-sm appearance-none outline-none bg-transparent">
                <option value="ton">Ton</option>
                <option value="kg">Kg</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none text-gray-500">
                <i className="fi fi-rr-angle-small-down"></i>
              </div>
            </div>
            <input 
              id="masukan-hasil-value"
              aria-label="Masukan hasil"
              type="number" 
              placeholder="0.00"
              className="flex-1 p-3 outline-none text-gray-900 text-sm bg-transparent"
            />
          </div>
        </div>

        {/* Ambil Bukti Penimbangan */}
        <PhotoCaptureField 
          label="Ambil Bukti Penimbangan"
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
