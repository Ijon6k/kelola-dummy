"use client";
import * as React from "react";
import { ContentLayout } from "@/components/layout/dashboard/content-layout";
import { ActivityLogTable } from "@/components/features/activity/activity-log-table";

export default function ActivityLogPage() {
    return (
        <ContentLayout>
            <div className="w-full">
                <ActivityLogTable />
            </div>
        </ContentLayout>
    );
}
