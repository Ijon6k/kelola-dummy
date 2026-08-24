"use client"

import * as React from "react"

export default function PabrikProfilePage() {
  return (
    <div className="flex flex-col w-full min-h-full p-4 space-y-6 text-gray-900 pb-12">
      <div className="flex flex-col items-center gap-4 py-6">
        <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-400">
          <i className="fi fi-rr-user text-5xl flex items-center"></i>
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-900">Tim Pabrik Limbah</h2>
          <p className="text-sm text-gray-500 font-medium">PT Langit Nusantara</p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <button type="button" className="flex items-center justify-between p-4 bg-white border border-[var(--neutral-5)] rounded-md">
          <div className="flex items-center gap-3">
            <i className="fi fi-rr-settings text-lg text-gray-500 flex items-center"></i>
            <span className="text-sm font-semibold">Pengaturan Akun</span>
          </div>
          <i className="fi fi-rr-angle-small-right text-lg text-gray-400 flex items-center"></i>
        </button>

        <button type="button" className="flex items-center justify-between p-4 bg-white border border-[var(--neutral-5)] rounded-md">
          <div className="flex items-center gap-3">
            <i className="fi fi-rr-info text-lg text-gray-500 flex items-center"></i>
            <span className="text-sm font-semibold">Pusat Bantuan</span>
          </div>
          <i className="fi fi-rr-angle-small-right text-lg text-gray-400 flex items-center"></i>
        </button>

        <button type="button" className="flex items-center justify-between p-4 bg-white border border-red-100 rounded-md text-red-600">
          <div className="flex items-center gap-3">
            <i className="fi fi-rr-exit text-lg flex items-center"></i>
            <span className="text-sm font-semibold">Keluar</span>
          </div>
        </button>
      </div>
    </div>
  )
}
