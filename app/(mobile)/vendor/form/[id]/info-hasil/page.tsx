"use client"

import * as React from "react"
import { useParams, useRouter } from "next/navigation"
import { PhotoCaptureField } from "@/components/layout/mobile"

export default function InfoHasilPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string

  const [photoData, setPhotoData] = React.useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleSubmit = () => {
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      router.push(`/vendor/form/${id}/success`)
    }, 1000)
  }

  return (
    <div className="flex flex-col w-full min-h-full p-4 space-y-6">

      {/* Form Fields */}
      <div className="flex flex-col gap-4">

        {/* Pilih Hasil Pengelolaan */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="pilih-hasil-pengelolaan" className="text-sm font-semibold text-gray-900">Pilih Hasil Pengelolaan</label>
          <div className="relative">
            <select id="pilih-hasil-pengelolaan" className="w-full p-3 border border-[var(--neutral-5)] rounded-md bg-white text-gray-900 text-sm appearance-none outline-none focus:border-blue-500 transition-colors">
              <option value="alternative-fuel">Alternative Fuel</option>
              <option value="landfill">Landfill</option>
              <option value="incineration">Incineration</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
              <i className="fi fi-rr-angle-small-down"></i>
            </div>
          </div>
        </div>

        {/* Jumlah yang Berhasil Dikelola */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="jumlah-yang-berhasil-dikelola" className="text-sm font-semibold text-gray-900">Jumlah yang Berhasil Dikelola</label>
          <div className="flex w-full border border-[var(--neutral-5)] rounded-md bg-white overflow-hidden focus-within:border-blue-500 transition-colors">
            <div className="relative border-r border-[var(--neutral-5)] bg-white w-24">
              <select id="jumlah-yang-berhasil-dikelola" className="w-full h-full py-3 pl-3 pr-8 text-gray-900 text-sm appearance-none outline-none bg-transparent">
                <option value="ton">Ton</option>
                <option value="kg">Kg</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none text-gray-500">
                <i className="fi fi-rr-angle-small-down"></i>
              </div>
            </div>
            <input
              id="jumlah-yang-berhasil-dikelola-value"
              aria-label="Jumlah yang berhasil dikelola"
              type="number"
              placeholder="0.00"
              className="flex-1 p-3 outline-none text-gray-900 text-sm bg-transparent"
            />
          </div>
        </div>

        {/* Ambil Bukti Hasil Pengelolaan */}
        <PhotoCaptureField
          label="Ambil Bukti Hasil Pengelolaan"
          value={photoData}
          onChange={setPhotoData}
        />

      </div>

      <div className="mt-auto pt-8">
        <button type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-full py-3 bg-blue-600 text-white rounded-md font-semibold text-sm active:scale-[0.98] transition-transform flex items-center justify-center disabled:opacity-70 disabled:active:scale-100"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </div>

    </div>
  )
}
