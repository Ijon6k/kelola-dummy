import * as React from "react"
import { InboxCard } from "./inbox-card"
import type { InboxItem } from "@/lib/api/types"
import { EmptyState } from "@/components/ui/empty-state"
import { Inbox } from "lucide-react"

interface InboxListProps {
    items: InboxItem[]
}

export function InboxList({ items }: InboxListProps) {
    if (items.length === 0) {
        return (
            <EmptyState
                icon={<Inbox className="w-12 h-12 text-gray-400" />}
                title="Kotak Masuk Kosong"
                description="Anda belum memiliki pesan atau notifikasi baru saat ini."
            />
        )
    }

    return (
        <div className="flex flex-col gap-5">
            {items.map((item) => (
                <InboxCard key={item.id} item={item} />
            ))}
        </div>
    )
}
