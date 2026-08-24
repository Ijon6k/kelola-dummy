"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

export default function ScanQRPage() {
  const router = useRouter()
  const [isScanning, setIsScanning] = React.useState(false)
  const [isSuccess, setIsSuccess] = React.useState(false)
  
  const videoRef = React.useRef<HTMLVideoElement>(null)
  const streamRef = React.useRef<MediaStream | null>(null)

  // Start the camera automatically when the page loads
  React.useEffect(() => {
    let mounted = true
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }
        })
        if (mounted) {
          streamRef.current = stream
          if (videoRef.current) {
            videoRef.current.srcObject = stream
            videoRef.current.play()
          }
        } else {
          // If unmounted before stream resolves, stop it
          stream.getTracks().forEach(t => t.stop())
        }
      } catch (err) {
        console.error("Error accessing camera:", err)
      }
    }
    
    startCamera()

    return () => {
      mounted = false
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  const handleScan = () => {
    if (isScanning || isSuccess) return
    setIsScanning(true)
    
    // Simulate scan delay
    setTimeout(() => {
      setIsScanning(false)
      setIsSuccess(true)
      
      // Stop camera since we are done scanning
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
      
      // Generate dummy UUID and route to next step
      setTimeout(() => {
        const dummyUuid = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15)
        router.push(`/vendor/form/${dummyUuid}/info-pengelolaan`)
      }, 1500)
    }, 1500)
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full p-6 text-center animate-in fade-in zoom-in duration-300">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
          <i className="fi fi-rr-check-circle text-4xl text-green-500"></i>
        </div>
        <h2 className="text-xl font-bold text-gray-900">Berhasil memindai<br />QR Code</h2>
      </div>
    )
  }

  return (
    <div className="flex flex-col w-full h-full p-6 items-center">
      <div className="text-center mt-4 mb-10">
        <h2 className="text-lg font-bold text-gray-900 max-w-[250px] mx-auto">
          Verifikasi & Mulai Aktivitas Pengelolaan Limbah
        </h2>
      </div>

      {/* Mock Scanner Viewfinder */}
      <div 
        onClick={handleScan}
        className="relative w-72 h-72 rounded-xl bg-black border border-[var(--neutral-5)] overflow-hidden cursor-pointer flex items-center justify-center p-4 group"
      >
        {/* Camera Feed */}
        <video 
          ref={videoRef}
          autoPlay 
          playsInline 
          muted 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />

        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white m-4 rounded-tl-sm z-10"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white m-4 rounded-tr-sm z-10"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white m-4 rounded-bl-sm z-10"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white m-4 rounded-br-sm z-10"></div>

        {/* Scan Line Animation */}
        <div className={`absolute left-0 w-full h-0.5 bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)] z-20 ${isScanning ? 'animate-[scan_1.5s_ease-in-out_infinite]' : 'top-1/2 -translate-y-1/2'}`}></div>

        {!isScanning && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-30">
            <span className="bg-white/90 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">Tap to Scan</span>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { top: 10%; }
          50% { top: 90%; }
          100% { top: 10%; }
        }
      `}</style>
    </div>
  )
}
