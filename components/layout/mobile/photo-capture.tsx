"use client"

import * as React from "react"

interface PhotoCaptureFieldProps {
  value?: string | null
  onChange: (dataUrl: string) => void
  label?: string
}

export const PhotoCaptureField = ({
  value,
  onChange,
  label = "Ambil Bukti Foto"
}: PhotoCaptureFieldProps) => {
  const [previewDataUrl, setPreviewDataUrl] = React.useState<string | null>(null)
  const [mode, setMode] = React.useState<"idle" | "camera" | "preview">("idle")
  
  const videoRef = React.useRef<HTMLVideoElement>(null)
  const streamRef = React.useRef<MediaStream | null>(null)

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      })
      streamRef.current = stream
      setMode("camera")
    } catch (err) {
      console.error("Error accessing camera:", err)
      alert("Tidak dapat mengakses kamera. Pastikan izin kamera telah diberikan di browser Anda.")
    }
  }

  // Attach the stream to the video element once it is rendered
  React.useEffect(() => {
    if (mode === "camera" && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current
      videoRef.current.play().catch(console.error)
    }
  }, [mode])

  const handleCapture = () => {
    if (!videoRef.current) return
    
    const canvas = document.createElement("canvas")
    const video = videoRef.current
    
    // Set canvas dimensions to match video intrinsic size
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    
    // Draw video frame
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    
    // Add minimal timestamp
    const date = new Date()
    const timestamp = date.toLocaleString('id-ID', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    })
    
    // Minimal styling: white text with black outline/shadow in bottom right
    let fontSize = 16
    if (canvas.width > 800) fontSize = 24
    if (canvas.width > 1200) fontSize = 32
    
    ctx.font = `${fontSize}px sans-serif`
    ctx.textAlign = 'right'
    ctx.textBaseline = 'bottom'
    
    // Draw thick outline for readability against any background
    ctx.strokeStyle = 'black'
    ctx.lineWidth = Math.max(3, fontSize / 6)
    ctx.strokeText(timestamp, canvas.width - 16, canvas.height - 16)
    
    // Draw text
    ctx.fillStyle = 'white'
    ctx.fillText(timestamp, canvas.width - 16, canvas.height - 16)
    
    const dataUrl = canvas.toDataURL("image/jpeg", 0.9)
    setPreviewDataUrl(dataUrl)
    setMode("preview")
    stopCamera() // Stop camera while previewing to save resources
  }

  const handleRetake = () => {
    setPreviewDataUrl(null)
    startCamera()
  }

  const handleSave = () => {
    if (previewDataUrl) {
      onChange(previewDataUrl)
      setMode("idle")
    }
  }

  const handleCancel = () => {
    stopCamera()
    setMode("idle")
    setPreviewDataUrl(null)
  }

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  return (
    <div className="flex flex-col space-y-2">
      <span className="text-sm font-semibold text-gray-900">{label}</span>
      
      {/* Trigger / Thumbnail */}
      {mode === "idle" && (
        <div 
          onClick={startCamera}
          className="w-full aspect-[4/3] border border-[var(--neutral-5)] rounded-xl flex items-center justify-center cursor-pointer overflow-hidden bg-white hover:bg-gray-50 transition-colors"
        >
          {value ? (
            <img src={value} alt="Captured" className="w-full h-full object-cover" />
          ) : (
            <div className="flex items-center gap-2 text-gray-900 font-medium">
              <i className="fi fi-rr-camera text-lg flex items-center"></i>
              <span>Buka Kamera</span>
            </div>
          )}
        </div>
      )}

      {/* Fullscreen Camera or Preview Mode */}
      {mode !== "idle" && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col pt-safe px-4 pb-8">
          
          {/* Header */}
          <div className="flex items-center justify-center relative min-h-[56px] border-b border-[var(--neutral-5)] mx-[-16px] px-4">
            <button type="button" 
              aria-label="Cancel photo capture"
              onClick={handleCancel}
              className="absolute left-4 w-8 h-8 flex items-center justify-center active:scale-90 transition-transform text-gray-900"
            >
              <i className="fi fi-rr-angle-left text-lg flex items-center"></i>
            </button>
            <h1 className="text-lg font-bold text-gray-900">
              {mode === "camera" ? "Ambil Foto" : "Preview Foto"}
            </h1>
          </div>
          
          {/* Main camera/preview area */}
          <div className="flex-1 flex flex-col items-center justify-center py-6">
            <div className="relative w-full max-w-[340px] aspect-[3/4] border border-[var(--neutral-5)] rounded-xl p-4 bg-black overflow-hidden flex items-center justify-center">
              
              {/* Corner markers */}
              <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-white z-10"></div>
              <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-white z-10"></div>
              <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-white z-10"></div>
              <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-white z-10"></div>
              
              {mode === "camera" ? (
                <video 
                  ref={videoRef} 
                  aria-label="Camera preview"
                  playsInline 
                  muted 
                  className="w-full h-full object-cover"
                />
              ) : (
                <img 
                  src={previewDataUrl!} 
                  alt="Preview" 
                  className="w-full h-full object-contain"
                />
              )}
            </div>
            
            {/* Shutter button (only in camera mode) */}
            {mode === "camera" && (
              <button type="button" 
                aria-label="Capture photo"
                onClick={handleCapture}
                className="mt-8 w-16 h-16 rounded-full border-[3px] border-gray-900 flex items-center justify-center active:scale-90 transition-transform bg-white"
              >
                <div className="w-12 h-12 rounded-full border-2 border-gray-300"></div>
              </button>
            )}
          </div>
          
          {/* Actions (only in preview mode) */}
          {mode === "preview" && (
            <div className="flex gap-4 w-full mt-auto mb-4">
              <button type="button" 
                onClick={handleRetake}
                className="flex-1 py-3 border border-[var(--neutral-5)] bg-white text-gray-900 rounded-md font-semibold active:scale-95 transition-transform"
              >
                Ulang
              </button>
              <button type="button" 
                onClick={handleSave}
                className="flex-1 py-3 bg-blue-600 text-white rounded-md font-semibold active:scale-95 transition-transform"
              >
                Simpan
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
