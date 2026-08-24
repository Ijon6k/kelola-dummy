"use client"

export default function OfficeGenerateQRPage() {
  return (
    <div className="flex flex-col w-full h-full p-6 items-center justify-center min-h-[60vh]">
      <div className="w-full max-w-[280px] aspect-square bg-white border border-[var(--neutral-5)] p-4 flex items-center justify-center">
        {/* Placeholder for QR Code */}
        <div 
          className="w-full h-full bg-contain bg-no-repeat bg-center"
          style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg')" }}
        />
      </div>
      
      <p className="mt-8 text-sm text-gray-500 text-center max-w-[250px]">
        Tunjukkan QR Code ini kepada vendor untuk memulai proses serah terima limbah.
      </p>
    </div>
  )
}
