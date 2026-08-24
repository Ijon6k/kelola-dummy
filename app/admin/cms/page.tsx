import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CmsForm from "./cms-form";
import { TopologyBackground } from "@/components/ui/topology-background";

export const metadata: Metadata = {
    title: "KelolaLimbah | CMS Admin",
    description: "Create and manage users",
};

export default function CmsPage() {
    return (
        <div className="min-h-screen w-full flex bg-white text-zinc-900 font-archivo selection:bg-emerald-500/20">
            {/* Full Width Container - Clean White & Detailed Topographic Design */}
            <div className="relative flex flex-col w-full min-h-screen overflow-hidden bg-white">
                {/* Detailed Topographic Contour SVG Overlay */}
                <TopologyBackground />

                {/* Main Content Area - Responsive Flex Flow */}
                <div className="relative flex-1 flex flex-col z-10 w-full min-h-screen px-6 py-12 sm:px-12 md:px-20 lg:px-24 justify-between">
                    {/* Header / Logo */}
                    <div className="flex justify-start">
                        <Link href="/">
                            <Image
                                src="/logo/LogoKelola.svg"
                                alt="Kelola Logo"
                                width={256}
                                height={256}
                                className="object-contain w-36 h-auto"
                                priority
                            />
                        </Link>
                    </div>

                    {/* Form Container - Perfectly Centered Vertically */}
                    <div className="max-w-md w-full mx-auto my-auto py-12">
                        <div className="space-y-3 mb-8">
                            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
                                CMS Portal
                            </h1>
                            <p className="text-sm text-zinc-500 font-light">
                                Create and manage system accounts.
                            </p>
                        </div>

                        {/* Interactive CMS Form */}
                        <CmsForm />
                    </div>

                    {/* Copyright Footer */}
                    <div className="w-full border-t border-zinc-900 pt-4 mt-auto">
                        <p className="text-sm font-normal text-zinc-900">
                            Copyright Kelola 2026
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
