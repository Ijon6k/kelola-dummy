"use client"

import * as React from "react"
import { ContentLayout } from "@/components/layout/dashboard/content-layout"
import { InboxHeader, InboxList } from "@/components/features/inbox"
import { useInboxData } from "@/lib/api/queries"

export default function InboxPage() {
    const { data: inboxData, isLoading } = useInboxData()

    return (
        <ContentLayout title="Inbox">
            <div className="w-full max-w-[1082px] mx-auto py-6">
                <InboxHeader />
                {isLoading ? (
                    <div className="text-center py-8 text-gray-500">Loading inbox...</div>
                ) : (
                    <InboxList items={inboxData || []} />
                )}
            </div>
        </ContentLayout>
    )
}

