"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

export default function SuccessPage() {
  const router = useRouter()

  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-6 text-center pt-24 animate-in fade-in zoom-in duration-300">
      <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
        <i className="fi fi-rr-check-circle text-4xl text-green-500"></i>
      </div>
      <h2 className="text-xl font-bold text-gray-900 mb-2">Berhasil</h2>
      <p className="text-sm text-gray-500 mb-10 max-w-[250px]">
        Data pengelolaan limbah telah berhasil direkam dan disinkronisasi ke sistem pusat.
      </p>
      
      <button type="button" 
        onClick={() => router.push("/vendor/home")}
        className="w-full py-3 border border-[var(--neutral-5)] bg-white text-gray-900 rounded-md font-semibold text-sm active:scale-[0.98] transition-transform max-w-[200px]"
      >
        Kembali ke Beranda
      </button>
    </div>
  )
}
