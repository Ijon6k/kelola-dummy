"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"

const categories = ["Sludge B3", "Sludge Non B3", "Domestic Waste"]
const units = ["Ton", "Kg"]

export default function OfficePickupFormPage() {
  const router = useRouter()
  const [isCategoryOpen, setIsCategoryOpen] = React.useState(false)
  const [category, setCategory] = React.useState("")
  
  const [isUnitOpen, setIsUnitOpen] = React.useState(false)
  const [unit, setUnit] = React.useState("Ton")

  return (
    <div className="flex flex-col w-full h-full p-6 space-y-6 text-gray-900 pb-40 bg-white">
      
      {/* Identitas Vendor */}
      <div className="flex flex-col gap-2">
        <label htmlFor="identitas-vendor" className="text-base font-medium text-gray-900">Identitas Vendor</label>
        <div className="w-full h-12 px-4 bg-white border border-gray-200 rounded-md flex items-center">
          <input id="identitas-vendor" 
            type="text" 
            defaultValue="PT Pituku"
            className="w-full bg-transparent focus:outline-none text-sm font-normal text-gray-900"
          />
        </div>
      </div>

      {/* Lokasi Fasilitas Limbah */}
      <div className="flex flex-col gap-2">
        <label htmlFor="lokasi-fasilitas-limbah" className="text-base font-medium text-gray-900">Lokasi Fasilitas Limbah</label>
        <div className="w-full h-12 px-4 bg-white border border-gray-200 rounded-md flex items-center">
          <input id="lokasi-fasilitas-limbah" 
            type="text" 
            defaultValue="Jl. Jakarta Pusat SCBD"
            className="w-full bg-transparent focus:outline-none text-sm font-normal text-gray-900"
          />
        </div>
      </div>

      {/* Pilih Kategori Sludge - CUSTOM DROPDOWN STYLE */}
      <div className="flex flex-col gap-2">
        <label htmlFor="pilih-kategori-sludge" className="text-base font-medium text-gray-900">Pilih Kategori Sludge</label>
        <div className="relative">
          <button id="pilih-kategori-sludge" type="button"
            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
            className="w-full h-12 flex items-center justify-between px-4 bg-white border border-gray-200 rounded-md text-sm font-normal transition-all hover:bg-gray-50 text-left"
          >
            <span className={category ? "text-gray-900" : "text-gray-400"}>
              {category || "Pilih Kategori"}
            </span>
            <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform duration-200", isCategoryOpen && "rotate-180")} />
          </button>

          {isCategoryOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setIsCategoryOpen(false)} />
              <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white border border-gray-100 rounded-md shadow-lg z-20 py-1 animate-in fade-in zoom-in-95 duration-200">
                {categories.map((item) => (
                  <button type="button"
                    key={item}
                    onClick={() => {
                      setCategory(item)
                      setIsCategoryOpen(false)
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-gray-900 hover:bg-gray-50 transition-colors font-normal"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Volume Limbah - CUSTOM DROPDOWN STYLE */}
      <div className="flex flex-col gap-2">
        <label htmlFor="volume-limbah" className="text-base font-medium text-gray-900">Volume Limbah</label>
        <div className="flex w-full h-12 bg-white border border-gray-200 rounded-md overflow-visible">
          {/* Unit Selector */}
          <div className="relative flex items-center border-r border-gray-200">
            <button id="volume-limbah" type="button"
              onClick={() => setIsUnitOpen(!isUnitOpen)}
              className="h-full px-4 flex items-center gap-2 bg-gray-50/30 hover:bg-gray-50 transition-colors"
            >
              <span className="text-sm font-normal text-gray-900">{unit}</span>
              <ChevronDown className={cn("w-3 h-3 text-gray-400 transition-transform duration-200", isUnitOpen && "rotate-180")} />
            </button>

            {isUnitOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsUnitOpen(false)} />
                <div className="absolute top-[calc(100%+4px)] left-0 min-w-[80px] bg-white border border-gray-100 rounded-md shadow-lg z-20 py-1 animate-in fade-in zoom-in-95 duration-200">
                  {units.map((u) => (
                    <button type="button"
                      key={u}
                      onClick={() => {
                        setUnit(u)
                        setIsUnitOpen(false)
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-gray-900 hover:bg-gray-50 transition-colors font-normal"
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          {/* Number Input */}
          <input 
            aria-label="Jumlah pickup"
            type="number" 
            className="flex-1 px-4 text-sm font-normal focus:outline-none"
            placeholder=""
          />
        </div>
      </div>

      {/* Action Button - Submit Biru dekat navbar */}
      <div className="fixed bottom-[84px] left-0 right-0 px-6 z-40 max-w-2xl mx-auto">
        <button type="button" 
          onClick={() => router.push("/office/generate-qr")}
          className="w-full h-12 bg-blue-600 text-white font-bold rounded-md active:scale-[0.98] transition-transform text-sm"
        >
          Submit
        </button>
      </div>
    </div>
  )
}
