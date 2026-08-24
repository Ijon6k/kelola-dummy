import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import LoginForm from "./login-form";
import { TopologyBackground } from "@/components/ui/topology-background";

export const metadata: Metadata = {
    title: "KelolaLimbah | Login",
    description: "Sign in to your KelolaLimbah account",
};

export default function LoginPage() {
    return (
        <div className="min-h-screen w-full flex bg-white text-zinc-900 font-archivo selection:bg-emerald-500/20">
            {/* Left Container - Clean Forest Illustration (1/3 width) */}
            <div className="relative hidden lg:flex w-1/3 overflow-hidden bg-zinc-100">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('/image/loginbg.png')"
                    }}
                />
                {/* Subtle gradient overlay to blend with the white right side */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10" />
            </div>

            {/* Right Container - Clean White & Detailed Topographic Design (2/3 width) */}
            <div className="relative flex flex-col w-full lg:w-2/3 min-h-screen overflow-hidden bg-white">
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
                                Sign In
                            </h1>
                            <p className="text-sm text-zinc-500 font-light">
                                Enter your credentials to access the Kelola portal.
                            </p>
                        </div>

                        {/* Interactive Login Form */}
                        <LoginForm />
                    </div>

                    {/* Copyright Footer - Matches the PPT cover design */}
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
