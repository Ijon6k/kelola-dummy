import { Hourglass, Truck, MapPin, CheckCircle2, Bell, type LucideIcon } from "lucide-react"

export type InboxType = 'PROCESSING' | 'ON_THE_WAY' | 'ARRIVED' | 'COMPLETED' | 'DEFAULT'

// 1. API Contract: Ini adalah bentuk data MURNI yang akan dikembalikan oleh Backend
export interface InboxItem {
    id: number
    title: string
    description: string
    type: InboxType
    createdAt: string
}

// 2. Frontend Config: Mapping tipe notifikasi ke style UI (Warna & Icon)
interface InboxStyle {
    icon: LucideIcon
    iconBg: string
    iconColor: string
}

export const INBOX_STYLES: Record<InboxType, InboxStyle> = {
    PROCESSING: { icon: Hourglass, iconBg: "bg-[#FFEDD5]", iconColor: "text-[#F97316]" },
    ON_THE_WAY: { icon: Truck, iconBg: "bg-[#E0E7FF]", iconColor: "text-[#4F46E5]" },
    ARRIVED: { icon: MapPin, iconBg: "bg-[#E2E8F0]", iconColor: "text-[#475569]" },
    COMPLETED: { icon: CheckCircle2, iconBg: "bg-[#DCFCE7]", iconColor: "text-[#16A34A]" },
    DEFAULT: { icon: Bell, iconBg: "bg-gray-100", iconColor: "text-gray-500" }
}


