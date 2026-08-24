import * as React from "react"
import { cn } from "@/lib/utils"
import { type InboxItem } from "@/lib/api/types"
import { INBOX_STYLES } from "@/lib/mocks/inbox"
import { Bell } from "lucide-react"
import { getInboxMessage } from "@/lib/api/templates"

interface InboxCardProps {
    item: InboxItem
}

export function InboxCard({ item }: InboxCardProps) {
    // Ambil style (icon dan warna) berdasarkan tipe notifikasi
    // Gunakan fallback ke DEFAULT jika tipe tidak dikenali
    const style = INBOX_STYLES[item.type as keyof typeof INBOX_STYLES] || INBOX_STYLES.DEFAULT;
    const IconComponent = style.icon || Bell;
    const message = getInboxMessage(item);

    return (
        <div className="w-full bg-white border border-[#D9D9D9] rounded-lg overflow-hidden flex flex-col">
            {/* Card Header */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-[#D9D9D9]">
                <div className={cn("p-1.5 rounded-lg flex items-center justify-center", style.iconBg, style.iconColor)}>
                    <IconComponent className="w-5 h-5" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col">
                    <h3 className="font-bold text-black text-base">{message.title}</h3>
                </div>
            </div>
            {/* Card Body */}
            <div className="px-6 py-5">
                <p className="text-sm text-gray-700 leading-relaxed">
                    {message.description}
                </p>
                {/* Opsional: Jika ingin menampilkan waktu createdAt, bisa tambahkan di sini */}
            </div>
        </div>
    )
}

