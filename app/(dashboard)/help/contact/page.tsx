"use client";

import { ContentLayout } from "@/components/layout/dashboard/content-layout";

export default function ContactTeamPage() {
    return (
        <ContentLayout title="Contact Team">
            <div className="flex flex-col gap-6 w-full pb-8">
                <section className="bg-white rounded-2xl border border-[var(--neutral-5)] p-6">
                    <h2 className="text-xl font-bold text-black mb-2">Contact Team</h2>
                    <p className="text-gray-500 text-sm">Customer support contact information and inquiry form will be placed here.</p>
                </section>
            </div>
        </ContentLayout>
    );
}
